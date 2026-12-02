import type { Request, Response } from 'express';

export const AUTH_COOKIE = 'nsafia_session';
export const ACCESS_TOKEN_SECONDS = 1800;
const cookieOptions = () => ({ path:'/', httpOnly:true, sameSite:'lax' as const, secure:process.env.NODE_ENV==='production' });

export function setAuthCookie(response:Response, token:string) {
 response.cookie(AUTH_COOKIE,token,{...cookieOptions(),maxAge:ACCESS_TOKEN_SECONDS*1000});
}
export function clearAuthCookie(response:Response) {
 response.clearCookie(AUTH_COOKIE,cookieOptions());
}
export function getCookie(request:Request,name:string) {
 const pair=request.headers.cookie?.split(';').map(part=>part.trim()).find(part=>part.startsWith(name+'='));
 if (!pair) return null;
 try { return decodeURIComponent(pair.slice(name.length+1)); } catch { return null; }
}
