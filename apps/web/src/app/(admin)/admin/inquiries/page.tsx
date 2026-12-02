'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
type Inquiry={id:string;type:string;name:string;email:string;organization?:string;message:string};
type Account={id:string;name:string|null;email:string;role:string;emailVerifiedAt:string|null;googleConnected:boolean};
export default function Inquiries() {
 const inquiries=useQuery({queryKey:['admin','inquiries'],queryFn:async()=>(await api.get<Inquiry[]>('/admin/inquiries')).data});
 const users=useQuery({queryKey:['admin','accounts'],queryFn:async()=>(await api.get<Account[]>('/admin/accounts')).data});
 return <section className="p-8 space-y-6"><h1 className="text-2xl font-bold">Account and inquiry review</h1>
 <h2 className="text-xl">Contact inquiries</h2>
 {inquiries.isPending&&<p role="status">Loading inquiries…</p>}{inquiries.isError&&<p role="alert">Inquiries unavailable.</p>}
 {inquiries.data?.length===0&&<p>No inquiries in the latest records.</p>}
 {inquiries.data?.map(row=><article className="glass-card p-4 my-3" key={row.id}><h3>{row.type} · {row.name}</h3><p>{row.email}{row.organization?' · '+row.organization:''}</p><p className="whitespace-pre-wrap break-words">{row.message}</p></article>)}
 <h2 className="text-xl">Accounts</h2>
 {users.isPending&&<p role="status">Loading accounts…</p>}{users.isError&&<p role="alert">Accounts unavailable.</p>}
 <div className="overflow-x-auto"><table className="min-w-full text-left"><thead><tr><th>Account</th><th>Role</th><th>Verification</th><th>Provider</th></tr></thead><tbody>{users.data?.map(row=><tr key={row.id}><td>{row.name??row.email} · {row.email}</td><td>{row.role}</td><td>{row.emailVerifiedAt?'Verified':'Unverified'}</td><td>{row.googleConnected?'Google linked':'Email'}</td></tr>)}</tbody></table></div>
 </section>;
}
