import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardShell from '@/components/layout/DashboardShell';

export const metadata = { title: 'Customer dashboard' };

export default function CustomerLayout({ children }) {
  return (
    <ProtectedRoute roles={['customer']}>
      <DashboardShell role="customer">{children}</DashboardShell>
    </ProtectedRoute>
  );
}
