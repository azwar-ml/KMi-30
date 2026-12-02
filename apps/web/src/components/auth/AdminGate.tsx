'use client';
import { useAuth } from '@/context/AuthContext';
export function AdminGate({children}:{children:React.ReactNode}) {
 const {isAdmin}=useAuth();
 return isAdmin?children:<p className="p-6" role="alert">Administrator access is required.</p>;
}
