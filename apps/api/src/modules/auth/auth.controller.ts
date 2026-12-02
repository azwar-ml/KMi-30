import { Controller, Post, Body, HttpCode, HttpStatus, Res, UseGuards } from '@nestjs/common';
import { IsEmail, IsString, Length, MaxLength } from 'class-validator';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { AccountFlows } from './account-flows.service';
import { SignupBody } from './account.controller';
import { setAuthCookie } from './auth-cookie';

class LoginBody {
 @IsEmail() @MaxLength(254) email!: string;
 @IsString() @Length(1,72) password!: string;
}

@Controller('auth')
@UseGuards(ThrottlerGuard)
export class AuthController {
 constructor(private readonly authService: AuthService, private readonly accounts: AccountFlows) {}

 @Post('register')
 @HttpCode(HttpStatus.CREATED)
 @Throttle({default:{limit:5,ttl:60_000}})
 register(@Body() body:SignupBody) {
  return this.accounts.register(body.email,body.password,body.name,body.terms);
 }

 @Post('login')
 @HttpCode(HttpStatus.OK)
 @Throttle({default:{limit:10,ttl:60_000}})
 async login(@Body() body:LoginBody,@Res({passthrough:true}) response:Response) {
  const auth=await this.authService.login(body.email,body.password);
  setAuthCookie(response,auth.access_token);
  return {user:auth.user};
 }
}
