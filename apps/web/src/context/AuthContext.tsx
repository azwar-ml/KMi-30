'use client';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import api, { SESSION_EXPIRED_EVENT } from '@/lib/api';

export type UserRole = 'USER'|'ADMIN'|'SUPERADMIN';
export interface User {
 id:string; email:string; name?:string|null; role:UserRole; tier:'FREE'|'PRO'|'INSTITUTIONAL'; onboardingRequired?:boolean;
}
export type AccountProfile = {emailVerifiedAt?:string|null;onboardingCompletedAt?:string|null;preferences?:Record<string,string|boolean|number>|null;googleConnected?:boolean};
type Session = {user:User;profile?:AccountProfile|null};
interface AuthContextType {
 user:User|null; profile:AccountProfile|null; isAuthenticated:boolean; isLoading:boolean;
 login:(email:string,password:string)=>Promise<User>;
 register:(email:string,password:string,name:string,terms:boolean)=>Promise<void>;
 acceptSession:(user:User)=>void; refreshSession:()=>Promise<void>; logout:()=>Promise<void>;
 isAdmin:boolean;hasRole:(role:UserRole)=>boolean;
}
const AuthContext = createContext<AuthContextType|undefined>(undefined);

export function authDestination(next:string|null|undefined,user:User) {
 const allowed=new Set(['/dashboard','/portfolio','/terminal','/market-overview','/news','/shariah','/health','/support','/ai-committee','/account','/settings','/admin','/admin/inquiries']);
 const fallback = user.role === 'USER' ? '/dashboard' : '/admin';
 const destination = next && allowed.has(next) && !(next.startsWith('/admin') && user.role === 'USER') ? next : fallback;
 if(user.onboardingRequired) return `/onboarding?next=${encodeURIComponent(destination)}`;
 return destination === '/portfolio' ? fallback : destination;
}

export function AuthProvider({children}:{children:React.ReactNode}) {
 const [user,setUser]=useState<User|null>(null),[profile,setProfile]=useState<AccountProfile|null>(null),[isLoading,setLoading]=useState(true);
 const router=useRouter(),queries=useQueryClient();
 const clear=useCallback(()=>{queries.clear();setUser(null);setProfile(null);},[queries]);
 const refreshSession=useCallback(async()=>{
  try {const {data}=await api.get<Session>('/auth/session');setUser(data.user);setProfile(data.profile??null);}
  catch {clear();}
 },[clear]);
 useEffect(()=>{
  localStorage.removeItem('jwt_token');localStorage.removeItem('user');
  void refreshSession().finally(()=>setLoading(false));
 },[refreshSession]);
 useEffect(()=>{
  const expired=()=>{clear();router.replace('/login');};
  window.addEventListener(SESSION_EXPIRED_EVENT,expired);
  return()=>window.removeEventListener(SESSION_EXPIRED_EVENT,expired);
 },[clear,router]);
 const acceptSession=(next:User)=>{queries.clear();setUser(next);setProfile(null);};
 const login=async(email:string,password:string)=>{
  const {data}=await api.post<Session>('/auth/login',{email,password});
  acceptSession(data.user);
  return data.user;
 };
 const register=async(email:string,password:string,name:string,terms:boolean)=>{
  await api.post('/auth/register',{email,password,name,terms});
 };
 const logout=async()=>{
  try {await api.post('/auth/logout');clear();router.replace('/login');}
  catch {router.replace('/account?logout=failed');}
 };
 const isAdmin=user?.role==='ADMIN'||user?.role==='SUPERADMIN';
 const hasRole=(role:UserRole)=>role==='SUPERADMIN'?user?.role==='SUPERADMIN':role==='ADMIN'?isAdmin:!!user;
 return <AuthContext.Provider value={{user,profile,isAuthenticated:!!user,isLoading,login,register,acceptSession,refreshSession,logout,isAdmin,hasRole}}>{children}</AuthContext.Provider>;
}
export function useAuth() {
 const auth=useContext(AuthContext);
 if(!auth) throw new Error('Authentication provider is missing');
 return auth;
}
