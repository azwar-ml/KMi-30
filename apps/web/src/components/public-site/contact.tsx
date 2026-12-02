'use client';
import { useState, type FormEvent } from 'react';
import { isAxiosError } from 'axios';
import api from '@/lib/api';

export function Contact({ initialType }: { initialType?: string }) {
 const [busy,setBusy]=useState(false), [status,setStatus]=useState(''), [error,setError]=useState('');
 const options=['General','Enterprise','Investor','Professional'];
 async function onSubmit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault(); setBusy(true); setError(''); setStatus('');
  const form=event.currentTarget, data=new FormData(form);
  try {
   await api.post('/public/inquiries', { name:data.get('name'), email:data.get('email'), organization:data.get('organization'), type:data.get('type'), message:data.get('message'), consent:data.get('consent')==='on', website:data.get('website') });
   setStatus('Your inquiry was received.'); form.reset();
  } catch(e) { setError(isAxiosError(e) && e.response?.status===429?'Too many requests. Try again later.':'Your inquiry could not be sent. Please try again.'); }
  finally {setBusy(false);}
 }
 return <form className="public-form" onSubmit={onSubmit}>
  <label>Name<input name="name" required minLength={2} maxLength={100} autoComplete="name"/></label>
  <label>Email<input name="email" required type="email" maxLength={254} autoComplete="email"/></label>
  <label>Organization<input name="organization" maxLength={120} autoComplete="organization"/></label>
  <label>Inquiry type<select name="type" defaultValue={options.includes(initialType??'')?initialType:'General'}>{options.map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Message<textarea name="message" required rows={5} minLength={10} maxLength={2000}/></label>
  <label hidden className="sr-only">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
  <label className="inline-field"><input type="checkbox" name="consent" required/> I agree to be contacted about this inquiry.</label>
  {error&&<p role="alert">{error}</p>}{status&&<p role="status">{status}</p>}
  <button className="site-button" type="submit" disabled={busy}>{busy?'Sending…':'Send inquiry'}</button>
 </form>;
}
