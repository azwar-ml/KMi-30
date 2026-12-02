import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../integrations/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import type { User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { accountFlowsEnabled } from './account-flows.service';

@Injectable()
export class AuthService {
 constructor(private readonly prisma:PrismaService,private readonly jwtService:JwtService) {}

 issueSession(user:User, onboardingRequired=false) {
  const {id,email,name,role,tier,updatedAt}=user;
  return {
   access_token:this.jwtService.sign({sub:id,email,role,tier,accountVersion:updatedAt?.getTime()},{expiresIn:1800}),
   user:{id,email,name,role,tier,onboardingRequired},
  };
 }

 async login(email:string,password:string) {
  const normalized=email.trim().toLowerCase();
  const user=await this.prisma.user.findUnique({where:{email:normalized}}) ??
    (normalized!==email ? await this.prisma.user.findUnique({where:{email}}) : null);
  if (!user || Buffer.byteLength(password,'utf8')>72 || !await bcrypt.compare(password,user.password).catch(()=>false)) {
   throw new UnauthorizedException('Invalid credentials');
  }
  const profile=accountFlowsEnabled()?await this.prisma.authProfile.findUnique({where:{userId:user.id}}):null;
  return this.issueSession(user,Boolean(profile?.emailVerifiedAt&&!profile.onboardingCompletedAt));
 }
}
