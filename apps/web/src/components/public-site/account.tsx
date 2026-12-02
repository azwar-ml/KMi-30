'use client';
import Link from 'next/link';
import { useEffect,useState,type FormEvent } from 'react';
import { useAuth } from '@/context/AuthContext';
import api,{BASE_API_URL} from '@/lib/api';

export function Account() {
 const {user,profile,refreshSession,logout}=useAuth();
 const [message,setMessage]=useState(''),[busy,setBusy]=useState(false),[google,setGoogle]=useState(false);
 useEffect(()=>{void refreshSession();void api.get<{available:boolean}>('/auth/google/status').then(({data})=>setGoogle(data.available)).catch(()=>undefined);},[refreshSession]);
 if(!user)return null;
 async function logoutAll(){
  if (!window.confirm('Sign out of all devices?')) return;
  try {await api.post('/auth/logout-all');await logout();} catch {setMessage('Could not sign out all devices.');}
 }
 async function save(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();setBusy(true);setMessage('');
  const data=new FormData(event.currentTarget);
  try {await api.patch('/auth/preferences',{theme:data.get('theme'),market:data.get('market'),notifications:data.get('notifications')==='on'});await refreshSession();setMessage('Preferences saved.');}
  catch{setMessage('Preferences could not be updated.');}finally{setBusy(false);}
 }
 return <section className="account-wizard"><h1>Your account</h1><p>{user.name} · {user.email}</p><p>Plan: {user.tier==='FREE'?'Free':user.tier}. Paid plan changes are unavailable.</p><p>{profile?.emailVerifiedAt?'Email verified':'No verified email record for this existing account'}</p>
 <p>{profile?.googleConnected?'Google account connected':google?<a href={BASE_API_URL+'/auth/google/link'}>Link a Google account</a>:'Google connection unavailable'}</p>
 <form className="public-form" onSubmit={save} key={JSON.stringify(profile?.preferences??{})}>
  <label>Theme preference<select name="theme" defaultValue={String(profile?.preferences?.theme??'System')}>{['System','Dark','Light'].map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Market preference<input name="market" maxLength={160} defaultValue={String(profile?.preferences?.market??'')}/></label>
  <label className="inline-field"><input type="checkbox" name="notifications" defaultChecked={Boolean(profile?.preferences?.notifications)}/> Save a preference for future notifications</label>
  <button className="site-button" disabled={busy}>{busy?'Saving…':'Save preferences'}</button>{message&&<p role="status">{message}</p>}
 </form>
 <div className="auth-links"><Link href="/forgot-password">Password recovery</Link><Link href="/pricing">Explore plans</Link><Link href="/contact">Request account deletion</Link><button onClick={logout}>Sign out of this browser</button><button onClick={logoutAll}>Sign out all devices</button></div>
 </section>;
}
