import { Suspense } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import PageLoader from '@/components/shared/PageLoader';
import CheckoutResult from '@/components/checkout/CheckoutResult';

export const metadata = { title: 'Payment cancel' };

export default function CheckoutCancelPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <CheckoutResult kind="cancel" />
      </Suspense>
    </ProtectedRoute>
  );
}
