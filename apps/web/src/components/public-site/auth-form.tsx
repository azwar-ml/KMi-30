'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { isAxiosError } from 'axios';
import api,{BASE_API_URL} from '@/lib/api';
import { authDestination,useAuth,type User } from '@/context/AuthContext';

type Mode='login'|'register'|'verify-email'|'forgot-password'|'reset-password'|'passwordless';
const titles:Record<Mode,[string,string]>={
 login:['Welcome back.','Sign in to your research workspace.'],
 register:['Start your research.','Create an account and verify your email address.'],
 'verify-email':['Verify your email.','Enter the six-digit code from NS-AFIA.'],
 'forgot-password':['Reset your password.','If your email is eligible, we’ll send a one-time recovery code.'],
 'reset-password':['Set a new password.','Enter your recovery code and choose a new password.'],
 passwordless:['Sign in with a code.','Request a one-time code for your verified email address.'],
};
function getMessage(error:unknown) {
 if (!isAxiosError(error)) return error instanceof Error?error.message:'The request could not be completed.';
 const message=error.response?.data?.message;
 return Array.isArray(message)?message.join(' '):typeof message==='string'?message:error.response?.status===429?'Too many requests. Try again shortly.':'The service is unavailable. Try again.';
}
function PasswordField({name,label,newPassword,onValue}:{name:string;label:string;newPassword:boolean;onValue?:(value:string)=>void}) {
 const [show,setShow]=useState(false);
 return <label>{label}<span className="password-row"><input name={name} type={show?'text':'password'} required minLength={newPassword?10:1} maxLength={72} onChange={e=>onValue?.(e.target.value)} autoComplete={newPassword?'new-password':'current-password'}/>
 <button type="button" className="icon-action" aria-label={show?'Hide password':'Show password'} onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></span></label>;
}
function Otp({value,onChange}:{value:string;onChange:(value:string)=>void}) {
 const refs=useRef<(HTMLInputElement|null)[]>([]);
 const digits=Array.from({length:6},(_,i)=>value[i]??'');
 function set(i:number,text:string) {
  const clean=text.replace(/\D/g,'');
  if(clean.length>1){const next=clean.slice(0,6);onChange(next);refs.current[Math.min(next.length,5)]?.focus();return;}
  const next=digits.slice();next[i]=clean;onChange(next.map((char,idx)=>char|| (idx<next.map(x=>x!=='').lastIndexOf(true)?' ':'')).join(''));
  if(clean&&i<5)refs.current[i+1]?.focus();
 }
 return <fieldset><legend>Six-digit code</legend><div className="otp-row">
 {digits.map((digit,i)=><input key={i} ref={el=>{refs.current[i]=el;}} maxLength={6} inputMode="numeric" autoComplete={i===0?'one-time-code':'off'}
  aria-label={'Code digit '+(i+1)} value={digit.trim()} onChange={event=>set(i,event.target.value)}
  onPaste={event=>{event.preventDefault();set(i,event.clipboardData.getData('text'));}}
  onKeyDown={event=>{if(event.key==='Backspace'&&!digit.trim()&&i>0)refs.current[i-1]?.focus();if(event.key==='ArrowLeft'&&i>0)refs.current[i-1]?.focus();if(event.key==='ArrowRight'&&i<5)refs.current[i+1]?.focus();}}/>)}
 </div></fieldset>;
}

export function AuthForm({mode}:{mode:Mode}) {
 const {login,register,acceptSession}=useAuth(),router=useRouter();
 const [email,setEmail]=useState(''),[code,setCode]=useState(''),[password,setPassword]=useState(''),[busy,setBusy]=useState(false);
 const [sent,setSent]=useState(mode==='verify-email'||mode==='reset-password'),[terms,setTerms]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
 const [cooldown,setCooldown]=useState(0),[google,setGoogle]=useState(false);
 useEffect(()=>{
  if(!['login','register'].includes(mode))setEmail(sessionStorage.getItem('nsafia-challenge-email')??'');
  if(['login','register'].includes(mode))void api.get<{available:boolean}>('/auth/google/status').then(({data})=>setGoogle(data.available)).catch(()=>undefined);
  if(mode==='login'&&new URLSearchParams(window.location.search).get('oauth')==='failed')setError('Google sign-in could not complete. Sign in with your existing account and link Google from Account.');
 },[mode]);
 useEffect(()=>{if(!cooldown)return;const id=setTimeout(()=>setCooldown(cooldown-1),1000);return()=>clearTimeout(id);},[cooldown]);
 const isNew=mode==='register'||mode==='reset-password';
 const purpose=mode==='verify-email'?'VERIFY':mode==='passwordless'?'SIGN_IN':'RESET';
 const hasOtp=mode==='verify-email'||mode==='reset-password'||(mode==='passwordless'&&sent);
 async function sendCode(){
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError('Enter a valid email address first.');return;}
  setBusy(true);setError('');setMessage('');
  try {
   await api.post('/auth/challenge/request',{email,purpose});
   sessionStorage.setItem('nsafia-challenge-email',email);
   setMessage('If your email is eligible, a code was sent.');setCooldown(60);setSent(true);
  } catch(error){setError(getMessage(error));} finally{setBusy(false);}
 }
 function go(user:User){router.replace(authDestination(new URLSearchParams(window.location.search).get('next'),user));}
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if(mode==='forgot-password'||(mode==='passwordless'&&!sent)){await sendCode();return;}
  setBusy(true);setError('');setMessage('');
  const data=new FormData(event.currentTarget);
  try {
   if(mode==='login') {go(await login(email,String(data.get('password'))));return;}
   if(isNew&&data.get('password')!==data.get('confirmation'))throw new Error('Passwords must match.');
   if(mode==='register') {
    await register(email,String(data.get('password')),String(data.get('name')),terms);
    sessionStorage.setItem('nsafia-challenge-email',email);
    router.push('/verify-email');return;
   }
   if(!/^\d{6}$/.test(code))throw new Error('Enter all six digits.');
   const result=await api.post<{user?:User}>('/auth/challenge/verify',{email,purpose,code,...(mode==='reset-password'?{password:data.get('password')}: {})});
   sessionStorage.removeItem('nsafia-challenge-email');
   if(result.data.user){acceptSession(result.data.user);go(result.data.user);}
   else {router.push('/login?reset=done');}
  } catch(error){setError(getMessage(error));} finally{setBusy(false);}
 }
 return <>
  <h1>{titles[mode][0]}</h1><p className="account-lead">{titles[mode][1]}</p>
  {google&&mode==='login'&&<a className="site-button secondary oauth-button" href={BASE_API_URL+'/auth/google/start'}>Continue with Google</a>}
  <form className="public-form" onSubmit={submit}>
   {mode==='register'&&<label>Full name<input name="name" minLength={2} maxLength={100} required autoComplete="name"/></label>}
   <label>Email address<input name="email" type="email" value={email} onChange={e=>{setEmail(e.target.value);setCode('');}} maxLength={254} required autoComplete="email"/></label>
   {hasOtp&&<><Otp value={code} onChange={setCode}/><button className="auth-inline" type="button" onClick={sendCode} disabled={busy||cooldown>0}>{cooldown?'Resend in '+cooldown+'s':'Send another code'}</button></>}
   {(mode==='login'||isNew)&&<PasswordField name="password" label={isNew?'New password':'Password'} newPassword={isNew} onValue={isNew?setPassword:undefined}/>}
   {isNew&&<><p aria-live="polite">{password.length>=10&&/[a-z]/i.test(password)&&/\d/.test(password)?'Password meets the length and character requirements.':'Use at least 10 characters with letters and numbers.'}</p><PasswordField name="confirmation" label="Confirm password" newPassword/></>}
   {mode==='register'&&<label className="inline-field"><input name="terms" type="checkbox" checked={terms} onChange={event=>setTerms(event.target.checked)} required/><span>I accept the <Link href="/terms">terms</Link> and acknowledge the <Link href="/privacy">privacy notice</Link>.</span></label>}
   {error&&<p className="form-error" role="alert">{error}</p>}{message&&<p className="form-status" role="status">{message}</p>}
   <button className="site-button" disabled={busy} type="submit">{busy?'Please wait…':mode==='login'?'Sign in':mode==='register'?'Create account':mode==='forgot-password'||!sent?'Send code':mode==='reset-password'?'Update password':'Verify code'}</button>
  </form>
  <div className="auth-links">
   {mode==='login'&&<><Link href="/forgot-password">Forgot password?</Link><Link href="/passwordless">Sign in with a code</Link><Link href="/register">Create an account</Link></>}
   {mode==='register'&&<>{google&&<a aria-disabled={!terms} href={terms?BASE_API_URL+'/auth/google/start?terms=accepted':undefined}>Continue with Google</a>}<Link href="/verify-email">Already have a code?</Link><Link href="/login">Sign in</Link></>}
   {mode==='forgot-password'&&sent&&<Link href="/reset-password">I have a recovery code →</Link>}
   {!['login','register'].includes(mode)&&<Link href="/login">Back to sign in</Link>}
  </div>
 </>;
}
