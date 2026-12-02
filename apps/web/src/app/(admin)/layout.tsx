import type { ReactNode } from 'react';
import TerminalLayout from '../(terminal)/layout';
import { AdminGate } from '@/components/auth/AdminGate';

export const metadata = { robots:{index:false,follow:false} };
export default function AdminLayout({ children }: { children: ReactNode }) {
 return <TerminalLayout><AdminGate>{children}</AdminGate></TerminalLayout>;
}
