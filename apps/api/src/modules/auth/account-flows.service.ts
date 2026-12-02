import { BadRequestException, ConflictException, HttpException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../integrations/prisma/prisma.service';
import { MailService } from './mail.service';

export type Purpose = 'VERIFY' | 'SIGN_IN' | 'RESET';

export function accountFlowsEnabled() {
  return process.env.AUTH_V2_ENABLED === 'true';
}

export function requireAccountFlows() {
  if (!accountFlowsEnabled() || !process.env.AUTH_CHALLENGE_SECRET || process.env.AUTH_CHALLENGE_SECRET.length < 32) {
    throw new ServiceUnavailableException('Account verification is not configured');
  }
}

@Injectable()
export class AccountFlows {
  constructor(private readonly prisma: PrismaService, private readonly mail: MailService) {}

  private digest(userId: string, purpose: Purpose, code: string) {
    return createHmac('sha256', process.env.AUTH_CHALLENGE_SECRET!).update([userId,purpose,code].join(':')).digest('hex');
  }

  private async issue(userId: string, email: string, purpose: Purpose, allowCooldown = false) {
    let code = String(randomInt(0,1_000_000)).padStart(6,'0');
    const now = new Date();
    const expiry = new Date(now.getTime()+8*60_000);
    let digest = this.digest(userId,purpose,code);
    const key = {userId,purpose};
    let issued: boolean;
    try {
      issued = await this.prisma.$transaction(async tx => {
        const old = await tx.verificationChallenge.findUnique({where:{userId_purpose:key}});
        if (old && now.getTime()-old.sentAt.getTime()<60_000) return false;
        while (old?.digest === digest) {
          code = String(randomInt(0,1_000_000)).padStart(6,'0');
          digest = this.digest(userId,purpose,code);
        }
        await tx.verificationChallenge.upsert({
          where:{userId_purpose:key},
          update:{digest,sentAt:now,expiresAt:expiry,consumedAt:null,attempts:0},
          create:{...key,digest,sentAt:now,expiresAt:expiry},
        });
        return true;
      }, {isolationLevel:'Serializable'});
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && ['P2002','P2034'].includes(error.code)) issued=false;
      else throw error;
    }
    if (!issued) {
      if (allowCooldown) throw new HttpException('Wait before requesting another code',429);
      return;
    }
    const reason = {VERIFY:'verify your email',SIGN_IN:'sign in',RESET:'reset your password'}[purpose];
    try {
      await this.mail.send(email, 'NS-AFIA account code', 'Use '+code+' to '+reason+'. It expires in 8 minutes. Ignore this message if you did not request it.');
    } catch (error) {
      await this.prisma.verificationChallenge.deleteMany({where:{...key,digest}});
      throw error;
    }
  }

  async register(email: string, password: string, name: string, terms: boolean) {
    requireAccountFlows();
    this.mail.assertConfigured();
    if (terms !== true) throw new BadRequestException('Accept the terms to continue');
    this.validatePassword(password);
    email=email.trim().toLowerCase();
    const hash=await bcrypt.hash(password,10);
    let user;
    try {
      user=await this.prisma.user.create({data:{
        email,password:'EMAIL_VERIFICATION_REQUIRED',name:name.trim(),
        authProfile:{create:{pendingPassword:hash,termsAcceptedAt:new Date()}},
      }});
    } catch(error) {
      if(error instanceof Prisma.PrismaClientKnownRequestError && error.code==='P2002') {
        throw new ConflictException('An account already uses that email. Sign in or request another verification code.');
      }
      throw error;
    }
    await this.issue(user.id,user.email,'VERIFY');
    return {verificationRequired:true};
  }

  async request(email: string,purpose: Purpose) {
    requireAccountFlows();
    this.mail.assertConfigured();
    const user = await this.prisma.user.findUnique({where:{email:email.trim().toLowerCase()},include:{authProfile:true}});
    if (user && (purpose==='VERIFY' ? Boolean(user.authProfile?.pendingPassword) : Boolean(user.authProfile?.emailVerifiedAt))) {
      await this.issue(user.id,user.email,purpose).catch(error=>{
        if (!(error instanceof ServiceUnavailableException)) throw error;
      });
    }
    return {accepted:true};
  }

  validatePassword(password:string) {
    if (password.length<10 || Buffer.byteLength(password,'utf8')>72 || !/[a-z]/i.test(password) || !/[0-9]/.test(password)) {
      throw new BadRequestException('Use at least 10 characters with letters and numbers, within 72 UTF-8 bytes');
    }
  }

  async consume(email: string, purpose: Purpose, code: string, password?: string) {
    requireAccountFlows();
    if (purpose==='RESET' && typeof password!=='string') throw new BadRequestException('A new password is required');
    if (purpose==='RESET') this.validatePassword(password!);
    const resetHash=purpose==='RESET' ? await bcrypt.hash(password!,10) : null;
    const user=await this.prisma.user.findUnique({where:{email:email.trim().toLowerCase()},include:{authProfile:true}});
    if (!user || (purpose==='VERIFY' ? !user.authProfile?.pendingPassword : !user.authProfile?.emailVerifiedAt)) {
      throw new BadRequestException('Code invalid or expired');
    }
    const key={userId:user.id,purpose};
    const challenge=await this.prisma.verificationChallenge.findUnique({where:{userId_purpose:key}});
    const now=new Date();
    if (!challenge || challenge.consumedAt || challenge.expiresAt<=now || challenge.attempts>=5) {
      throw new BadRequestException('Code invalid or expired');
    }
    const correct=timingSafeEqual(Buffer.from(challenge.digest,'hex'),Buffer.from(this.digest(user.id,purpose,code),'hex'));
    const accepted=await this.prisma.$transaction(async tx=>{
      const result=await tx.verificationChallenge.updateMany({
        where:{...key,digest:challenge.digest,consumedAt:null,expiresAt:{gt:now},attempts:{lt:5}},
        data:{attempts:{increment:1},...(correct?{consumedAt:now}:{})},
      });
      if (!result.count || !correct) return false;
      if (purpose==='VERIFY') {
        await tx.user.update({where:{id:user.id},data:{password:user.authProfile!.pendingPassword!,
          authProfile:{update:{pendingPassword:null,emailVerifiedAt:now}}}});
      } else if (purpose==='RESET') {
        await tx.user.update({where:{id:user.id},data:{password:resetHash!}});
        await tx.verificationChallenge.deleteMany({where:{userId:user.id,purpose:{not:'RESET'}}});
      }
      return true;
    });
    if (!accepted) throw new BadRequestException('Code invalid or expired');
    if (purpose==='RESET') {
      await this.mail.send(user.email,'NS-AFIA password changed','Your password was changed. If this was unexpected, contact support.').catch(()=>undefined);
      return null;
    }
    if (purpose==='VERIFY') await this.mail.send(user.email,'Welcome to NS-AFIA','Your email address has been verified. Complete onboarding to personalize your research workspace.').catch(()=>undefined);
    return this.prisma.user.findUniqueOrThrow({where:{id:user.id}});
  }
}
