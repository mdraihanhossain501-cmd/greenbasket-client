import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardShell from '@/components/layout/DashboardShell';

export default function ManagerDashboardLayout({ children }) {
  return (
    <ProtectedRoute roles={['manager']}>
      <DashboardShell role="manager">{children}</DashboardShell>
    </ProtectedRoute>
  );
}
