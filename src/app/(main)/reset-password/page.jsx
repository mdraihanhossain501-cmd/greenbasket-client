import { Suspense } from 'react';
import PageLoader from '@/components/shared/PageLoader';
import ResetPasswordForm from '@/components/auth/ResetPasswordForm';

export const metadata = { title: 'Reset password' };

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
