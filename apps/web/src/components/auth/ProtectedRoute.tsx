'use client';

import { authDestination, useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * ProtectedRoute Guard - Redirects unauthenticated users to login
 */
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const needsOnboarding = Boolean(user?.onboardingRequired && pathname !== '/onboarding');

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    } else if (!isLoading && needsOnboarding && user) {
      router.replace(authDestination(pathname, user));
    }
  }, [isLoading, isAuthenticated, needsOnboarding, pathname, router, user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-bloomberg flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin mb-4">
            <div className="w-12 h-12 border-4 border-slate-700 border-t-trust rounded-full" />
          </div>
          <p className="text-slate-400">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || needsOnboarding) {
    return null;
  }

  return <>{children}</>;
}
