'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { authDestination, useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

const steps=[
 {title:'Welcome to NS-AFIA',description:'Personalize your Pakistan equity research workspace. You can skip optional questions.'},
 {title:'Your profile',fields:[['name','Display name'],['country','Country'],['currency','Currency'],['timezone','Time zone']]},
 {title:'Experience',select:['experience','Your experience',['Beginner','Intermediate','Experienced','Professional analyst','Institutional user']]},
 {title:'Investment interests',fields:[['interests','Interests such as dividends, value, or Shariah investing']]},
 {title:'Market preferences',fields:[['market','Preferred markets, sectors, or benchmarks']]},
 {title:'Risk preferences',description:'This preference is not a professional suitability assessment.',select:['risk','Your preference',['Conservative','Moderate','Aggressive','Not sure yet']]},
 {title:'Personalize your workspace',select:['theme','Preferred appearance',['System','Dark','Light']]},
 {title:'Ready to explore',description:'Open the dashboard to explore company data and screening evidence.'},
] as const;
type Preferences=Record<string,string|boolean|number>;
export function Onboarding() {
 const {profile,refreshSession,user}=useAuth(),router=useRouter();
 const [values,setValues]=useState<Preferences>({}),[step,setStep]=useState(0),[busy,setBusy]=useState(false),[error,setError]=useState('');
 useEffect(()=>{void refreshSession();},[refreshSession]);
 useEffect(()=>{if(profile?.preferences){setValues(profile.preferences);const saved=Number(profile.preferences.step);if(Number.isInteger(saved)&&saved>=0&&saved<steps.length)setStep(saved);}},[profile]);
 const page=steps[step],done=step===steps.length-1;
 async function save(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();setBusy(true);setError('');
  try{
   await api.patch('/auth/preferences',{...values,step:Math.min(step+1,steps.length-1),complete:done});
   if(done && user){await refreshSession();router.replace(authDestination(new URLSearchParams(window.location.search).get('next'), {...user,onboardingRequired:false}));}
   else setStep(step+1);
  }catch{setError('Could not save progress. Try again.');}finally{setBusy(false);}
 }
 return <section className="account-wizard"><p>Step {step+1} of {steps.length}</p><progress className="wizard-progress" value={step+1} max={steps.length} aria-label="Onboarding progress"/><h1>{page.title}</h1>{'description' in page&&<p>{page.description}</p>}
  <form className="public-form" onSubmit={save}>
   {'fields' in page&&page.fields.map(([key,label])=><label key={key}>{label}<input value={String(values[key]??'')} maxLength={key==='currency'?10:key==='timezone'?60:key==='country'?80:key==='name'?100:160} onChange={event=>setValues({...values,[key]:event.target.value})}/></label>)}
   {'select' in page&&<label>{page.select[1]}<select value={String(values[page.select[0]]??'')} onChange={event=>setValues({...values,[page.select[0]]:event.target.value})}><option value="">Skip for now</option>{page.select[2].map(x=><option key={x}>{x}</option>)}</select></label>}
   {step===6&&<label className="inline-field"><input type="checkbox" checked={Boolean(values.notifications)} onChange={event=>setValues({...values,notifications:event.target.checked})}/> Save a preference for future notifications</label>}
   {error&&<p role="alert">{error}</p>}
   <div className="wizard-controls">{step>0&&<button className="site-button secondary" type="button" disabled={busy} onClick={()=>setStep(step-1)}>Back</button>}<button className="site-button" disabled={busy}>{busy?'Saving…':done?'Go to dashboard':'Save and continue'}</button></div>
  </form>
 </section>;
}
