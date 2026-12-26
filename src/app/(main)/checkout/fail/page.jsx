import { Suspense } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import PageLoader from '@/components/shared/PageLoader';
import CheckoutResult from '@/components/checkout/CheckoutResult';

export const metadata = { title: 'Payment fail' };

export default function CheckoutFailPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <CheckoutResult kind="fail" />
      </Suspense>
    </ProtectedRoute>
  );
}
