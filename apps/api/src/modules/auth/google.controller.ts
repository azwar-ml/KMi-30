import { BadRequestException, Controller, Get, Req, Res, ServiceUnavailableException, UseGuards } from '@nestjs/common';
import { createHash, createPublicKey, randomBytes, verify, type JsonWebKey } from 'node:crypto';
import { JwtService } from '@nestjs/jwt';
import type { Request, Response } from 'express';
import { PrismaService } from '../../integrations/prisma/prisma.service';
import { externalProvidersDisabled } from '../../config/external-providers';
import { accountFlowsEnabled } from './account-flows.service';
import { AUTH_COOKIE, getCookie, setAuthCookie } from './auth-cookie';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import type { JwtPayload } from './jwt.strategy';

const OAUTH_COOKIE='nsafia_oauth';
type State={state:string;nonce:string;verifier:string;signup:boolean;userId?:string};
type GoogleIdentity={sub:string;email:string;name?:string;email_verified:boolean;iss:string;aud:string;exp:number;nonce:string};

@Controller('auth/google')
export class GoogleController {
 constructor(private readonly jwt:JwtService,private readonly prisma:PrismaService,private readonly auth:AuthService) {}

 private config() {
  const {GOOGLE_CLIENT_ID:id,GOOGLE_CLIENT_SECRET:secret,GOOGLE_REDIRECT_URI:redirect,WEB_URL:web}=process.env;
  if (!accountFlowsEnabled() || externalProvidersDisabled() || !id || !secret || !redirect || !web) {
   throw new ServiceUnavailableException('Google Sign-In has not been configured');
  }
  return {id,secret,redirect,web};
 }

 @Get('status')
 status() { try {this.config();return {available:true};} catch {return {available:false};} }

 @Get('start')
 start(@Req() request:Request,@Res() response:Response) {
  this.redirectToProvider(response,request.query.terms==='accepted');
 }

 @Get('link')
 @UseGuards(JwtAuthGuard)
 link(@Req() request:Request & {user:JwtPayload},@Res() response:Response) {
  this.redirectToProvider(response,false,request.user.sub);
 }

 private cookieOptions() { return {path:'/',httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const}; }

 private redirectToProvider(response:Response,signup:boolean,userId?:string) {
  const cfg=this.config();
  const state:State={state:randomBytes(32).toString('base64url'),nonce:randomBytes(32).toString('base64url'),verifier:randomBytes(48).toString('base64url'),signup,userId};
  response.cookie(OAUTH_COOKIE,this.jwt.sign({...state,kind:'google-oauth'},{expiresIn:600}),{...this.cookieOptions(),maxAge:600000});
  const url=new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.search=new URLSearchParams({client_id:cfg.id,redirect_uri:cfg.redirect,response_type:'code',scope:'openid email profile',state:state.state,nonce:state.nonce,code_challenge_method:'S256',code_challenge:createHash('sha256').update(state.verifier).digest('base64url')}).toString();
  response.redirect(url.toString());
 }

 @Get('callback')
 async callback(@Req() request:Request,@Res() response:Response) {
  const cfg=this.config();
  const proof=getCookie(request,OAUTH_COOKIE);
  response.clearCookie(OAUTH_COOKIE,this.cookieOptions());
  try {
   const signed=proof ? this.jwt.verify<State & {kind:string}>(proof,{algorithms:['HS256']}) : null;
   if (!signed || signed.kind!=='google-oauth' || signed.state!==request.query.state || typeof request.query.code!=='string') throw new BadRequestException();
   const exchange=await fetch('https://oauth2.googleapis.com/token',{
    method:'POST',signal:AbortSignal.timeout(8000),headers:{'Content-Type':'application/x-www-form-urlencoded'},
    body:new URLSearchParams({client_id:cfg.id,client_secret:cfg.secret,redirect_uri:cfg.redirect,grant_type:'authorization_code',code:request.query.code,code_verifier:signed.verifier}),
   });
   if(!exchange.ok) throw new Error('Google exchange failed');
   const tokens=await exchange.json() as {id_token?:string};
   const identity=await this.readIdentity(tokens.id_token ?? '',cfg.id,signed.nonce);
   const email=identity.email.toLowerCase();
   const linked=await this.prisma.authProfile.findUnique({where:{googleSubject:identity.sub},include:{user:true}});
   let user=linked?.user;
   if(signed.userId) {
    const browserSession=getCookie(request,AUTH_COOKIE);
    if(!browserSession) throw new Error('Account proof required');
    const claims=this.jwt.verify<JwtPayload>(browserSession,{algorithms:['HS256']});
    const current=await this.prisma.user.findUniqueOrThrow({where:{id:signed.userId},include:{authProfile:true}});
    if(claims.sub!==current.id || claims.accountVersion!==current.updatedAt.getTime() || current.email.toLowerCase()!==email ||
       (linked && linked.userId!==current.id) || (current.authProfile?.googleSubject && current.authProfile.googleSubject!==identity.sub)) throw new Error('Account proof mismatch');
    await this.prisma.authProfile.upsert({where:{userId:current.id},update:{googleSubject:identity.sub,emailVerifiedAt:current.authProfile?.emailVerifiedAt??new Date()},create:{userId:current.id,googleSubject:identity.sub,emailVerifiedAt:new Date(),onboardingCompletedAt:new Date()}});
    response.redirect(new URL('/account',cfg.web).href);
    return;
   }
   if(!user) {
    if(!signed.signup || await this.prisma.user.findFirst({where:{email:{equals:email,mode:'insensitive'}},select:{id:true}})) throw new Error('Existing accounts must link Google while signed in');
    user=await this.prisma.user.create({data:{email,name:(identity.name??'').slice(0,100),password:'GOOGLE_IDENTITY_ONLY',
     authProfile:{create:{googleSubject:identity.sub,emailVerifiedAt:new Date(),termsAcceptedAt:new Date()}}}});
   }
   const profile=await this.prisma.authProfile.findUniqueOrThrow({where:{userId:user.id}});
   const session=this.auth.issueSession(user,!profile.onboardingCompletedAt);
   setAuthCookie(response,session.access_token);
   response.redirect(new URL(profile.onboardingCompletedAt?'/dashboard':'/onboarding',cfg.web).href);
  } catch {
   response.redirect(new URL('/login?oauth=failed',cfg.web).href);
  }
 }

 private async readIdentity(token:string,audience:string,nonce:string):Promise<GoogleIdentity> {
  const [header,payload,signature,...rest]=token.split('.');
  if(!header||!payload||!signature||rest.length) throw new Error('Malformed identity');
  const meta=JSON.parse(Buffer.from(header,'base64url').toString()) as {alg:string;kid:string};
  if(meta.alg!=='RS256'||!meta.kid) throw new Error('Unsupported signature');
  const response=await fetch('https://www.googleapis.com/oauth2/v3/certs',{signal:AbortSignal.timeout(8000)});
  if(!response.ok) throw new Error('Google keys unavailable');
  const {keys}=await response.json() as {keys:(JsonWebKey & {kid:string})[]};
  const jwk=keys.find(key=>key.kid===meta.kid && key.kty==='RSA');
  if(!jwk||!verify('RSA-SHA256',Buffer.from(header+'.'+payload),createPublicKey({key:jwk,format:'jwk'}),Buffer.from(signature,'base64url'))) throw new Error('Identity signature rejected');
  const data=JSON.parse(Buffer.from(payload,'base64url').toString()) as GoogleIdentity;
  if(!['accounts.google.com','https://accounts.google.com'].includes(data.iss)||data.aud!==audience||data.nonce!==nonce||
      !Number.isFinite(data.exp)||data.exp<=Date.now()/1000||data.email_verified!==true||
      typeof data.sub!=='string'||typeof data.email!=='string'||data.email.length>254||!data.sub) throw new Error('Identity claims rejected');
  return data;
 }
}
