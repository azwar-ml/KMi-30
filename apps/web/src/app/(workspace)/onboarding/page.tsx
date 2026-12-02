import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Onboarding } from '@/components/public-site/onboarding';
import '@/styles/public-site.css';
import '@/styles/account.css';
export default function Page(){return <ProtectedRoute><div className="public-site"><div className="site-width"><Onboarding/></div></div></ProtectedRoute>;}
