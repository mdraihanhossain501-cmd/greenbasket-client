import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardShell from '@/components/layout/DashboardShell';

export default function CustomerDashboardLayout({ children }) {
  return (
    <ProtectedRoute roles={['customer']}>
      <DashboardShell role="customer">{children}</DashboardShell>
    </ProtectedRoute>
  );
}
