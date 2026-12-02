import { BadRequestException, Body, Controller, Get, HttpCode, Patch, Post, Req, Res, UseGuards } from '@nestjs/common';
import { IsBoolean, IsEmail, IsIn, IsOptional, IsInt, Min, Max, IsString, Length, Matches, MaxLength } from 'class-validator';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { PrismaService } from '../../integrations/prisma/prisma.service';
import { AccountFlows, requireAccountFlows, accountFlowsEnabled, type Purpose } from './account-flows.service';
import { AuthService } from './auth.service';
import { clearAuthCookie, setAuthCookie } from './auth-cookie';
import { Roles, RolesGuard } from './roles.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import type { JwtPayload } from './jwt.strategy';

class EmailBody {
 @IsEmail() @MaxLength(254) email!: string;
}
export class SignupBody extends EmailBody {
 @IsString() @Length(2,100) name!: string;
 @IsString() @Length(10,72) password!: string;
 @IsBoolean() terms!: boolean;
}
class ChallengeBody extends EmailBody {
 @IsIn(['VERIFY','SIGN_IN','RESET']) purpose!: Purpose;
}
class ConsumeBody extends ChallengeBody {
 @Matches(/^\d{6}$/) code!: string;
 @IsOptional() @IsString() @Length(10,72) password?: string;
}
class PreferencesBody {
 @IsOptional() @IsString() @MaxLength(100) name?: string;
 @IsOptional() @IsString() @MaxLength(80) country?: string;
 @IsOptional() @IsString() @MaxLength(10) currency?: string;
 @IsOptional() @IsString() @MaxLength(60) timezone?: string;
 @IsOptional() @IsString() @MaxLength(60) experience?: string;
 @IsOptional() @IsString() @MaxLength(160) interests?: string;
 @IsOptional() @IsString() @MaxLength(160) market?: string;
 @IsOptional() @IsString() @MaxLength(60) risk?: string;
 @IsOptional() @IsString() @MaxLength(30) theme?: string;
 @IsOptional() @IsBoolean() notifications?: boolean;
 @IsOptional() @IsBoolean() complete?: boolean;
 @IsOptional() @IsInt() @Min(0) @Max(7) step?: number;
}
class InquiryBody {
 @IsString() @Length(2,100) name!: string;
 @IsEmail() @MaxLength(254) email!: string;
 @IsOptional() @IsString() @MaxLength(120) organization?: string;
 @IsIn(['General','Enterprise','Investor','Professional']) type!: string;
 @IsString() @Length(10,2000) message!: string;
 @IsBoolean() consent!: boolean;
 @IsOptional() @IsString() @MaxLength(200) website?: string;
}
type AuthRequest = Request & { user: JwtPayload };

@Controller()
export class AccountController {
 constructor(private readonly accounts:AccountFlows,private readonly auth:AuthService,private readonly prisma:PrismaService) {}

 @Post('auth/challenge/request')
 @HttpCode(202)
 @UseGuards(ThrottlerGuard)
 @Throttle({default:{limit:6,ttl:60_000}})
 request(@Body() body:ChallengeBody) { return this.accounts.request(body.email,body.purpose); }

 @Post('auth/challenge/verify')
 @HttpCode(200)
 @UseGuards(ThrottlerGuard)
 @Throttle({default:{limit:12,ttl:60_000}})
 async verify(@Body() body:ConsumeBody,@Res({passthrough:true}) response:Response) {
  const user=await this.accounts.consume(body.email,body.purpose,body.code,body.password);
  if (!user) return {reset:true};
  const session=this.auth.issueSession(user,true);
  setAuthCookie(response,session.access_token);
  return {user:session.user};
 }

 @Get('auth/session')
 @UseGuards(JwtAuthGuard)
 async session(@Req() request:AuthRequest) {
  const user=await this.prisma.user.findUniqueOrThrow({where:{id:request.user.sub},select:{id:true,email:true,name:true,role:true,tier:true}});
  const profile=accountFlowsEnabled()?await this.prisma.authProfile.findUnique({
   where:{userId:user.id},select:{emailVerifiedAt:true,onboardingCompletedAt:true,preferences:true,googleSubject:true},
  }):null;
  return {user:{...user,onboardingRequired:Boolean(profile?.emailVerifiedAt&&!profile.onboardingCompletedAt)},profile:profile?{
   emailVerifiedAt:profile.emailVerifiedAt,onboardingCompletedAt:profile.onboardingCompletedAt,preferences:profile.preferences,
   googleConnected:Boolean(profile.googleSubject),
  }:null};
 }

 @Post('auth/logout')
 @HttpCode(204)
 logout(@Res({passthrough:true}) response:Response) { clearAuthCookie(response); }

 @Post('auth/logout-all')
 @HttpCode(204)
 @UseGuards(JwtAuthGuard)
 async logoutAll(@Req() request:AuthRequest,@Res({passthrough:true}) response:Response) {
  await this.prisma.user.update({where:{id:request.user.sub},data:{updatedAt:new Date()}});
  clearAuthCookie(response);
 }

 @Get('admin/inquiries')
 @UseGuards(JwtAuthGuard,RolesGuard)
 @Roles(['ADMIN','SUPERADMIN'])
 async inquiries() {
  requireAccountFlows();
  return this.prisma.contactInquiry.findMany({orderBy:{createdAt:'desc'},take:100});
 }

 @Get('admin/accounts')
 @UseGuards(JwtAuthGuard,RolesGuard)
 @Roles(['ADMIN','SUPERADMIN'])
 async accountsForReview() {
  requireAccountFlows();
  return this.prisma.user.findMany({take:100,orderBy:{createdAt:'desc'},select:{
   id:true,name:true,email:true,role:true,tier:true,createdAt:true,authProfile:{select:{emailVerifiedAt:true,googleSubject:true}},
  }}).then(rows=>rows.map(({authProfile,...user})=>({...user,emailVerifiedAt:authProfile?.emailVerifiedAt??null,googleConnected:Boolean(authProfile?.googleSubject)})));
 }

 @Patch('auth/preferences')
 @UseGuards(JwtAuthGuard)
 async preferences(@Req() request:AuthRequest,@Body() body:PreferencesBody) {
  requireAccountFlows();
  const {complete,...values}=body;
  const id=request.user.sub;
  return this.prisma.$transaction(async tx=>{
   const existing=await tx.authProfile.findUnique({where:{userId:id}});
   const prior=existing?.preferences;
   const preferences={...(prior && typeof prior==='object' && !Array.isArray(prior)?prior:{}),...values};
   const done=existing?.onboardingCompletedAt ?? (complete?new Date():null);
   await tx.authProfile.upsert({where:{userId:id},create:{userId:id,preferences,onboardingCompletedAt:done},update:{preferences,onboardingCompletedAt:done}});
   return {preferences,onboardingCompletedAt:done};
  });
 }

 @Post('public/inquiries')
 @UseGuards(ThrottlerGuard)
 @Throttle({default:{limit:4,ttl:60_000}})
 async inquire(@Body() body:InquiryBody) {
  if (!accountFlowsEnabled()) throw new BadRequestException('Inquiry storage is not configured');
  const {name,email,organization,type,message,consent,website}=body;
  if (!consent || website || name.trim().length<2 || message.trim().length<10) throw new BadRequestException('Invalid inquiry');
  await this.prisma.contactInquiry.create({data:{ name:name.trim(),email:email.trim().toLowerCase(),organization:organization?.trim()||null,type,message:message.trim(),consentAt:new Date() }});
  return {received:true};
 }
}
