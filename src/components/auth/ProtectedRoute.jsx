'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import PageLoader from '@/components/shared/PageLoader';

// roles is optional: without it any logged-in user may enter
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const allowed = !!user && (!roles || roles.includes(user.role));

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (!allowed) router.replace(`/dashboard/${user.role}`);
  }, [loading, user, allowed, router, pathname]);

  if (loading || !allowed) return <PageLoader />;
  return children;
}
