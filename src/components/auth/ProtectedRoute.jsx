'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getDashboardPath } from '@/lib/roles';
import PageLoader from '@/components/shared/PageLoader';

export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const allowed = user && (!roles || roles.includes(user.role));

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (!allowed) router.replace(getDashboardPath(user.role));
  }, [loading, user, allowed, pathname, router]);

  if (loading || !allowed) return <PageLoader />;
  return children;
}
