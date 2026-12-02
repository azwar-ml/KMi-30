import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AUTH_COOKIE, getCookie } from './auth-cookie';
import { PrismaService } from '../../integrations/prisma/prisma.service';
import { accountFlowsEnabled } from './account-flows.service';

export interface JwtPayload {
 sub:string;
 email:string;
 role:string;
 tier:string;
 accountVersion?:number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
 constructor(config:ConfigService,private readonly prisma:PrismaService) {
  super({
   jwtFromRequest:ExtractJwt.fromExtractors([ExtractJwt.fromAuthHeaderAsBearerToken(),request=>getCookie(request,AUTH_COOKIE)]),
   ignoreExpiration:false,secretOrKey:config.getOrThrow<string>('JWT_SECRET'),algorithms:['HS256'],
  });
 }

 async validate(payload:JwtPayload):Promise<JwtPayload> {
  if (!payload.sub) throw new UnauthorizedException('Invalid session');
  if (payload.accountVersion!==undefined || accountFlowsEnabled()) {
   const account=await this.prisma.user.findUnique({where:{id:payload.sub},select:{updatedAt:true,role:true,email:true,tier:true}});
   if (!account || account.updatedAt.getTime()!==payload.accountVersion) throw new UnauthorizedException('Session has expired');
   return {...payload,role:account.role,tier:account.tier,email:account.email};
  }
  return payload;
 }
}
