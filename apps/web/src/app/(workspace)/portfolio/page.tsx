'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { authDestination, useAuth } from '@/context/AuthContext';

function PortfolioDestination() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(authDestination('/portfolio', user));
  }, [router, user]);

  return <p className="p-6" role="status">Opening your workspace…</p>;
}

export default function PortfolioPage() {
  return <ProtectedRoute><PortfolioDestination /></ProtectedRoute>;
}
