import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardShell from '@/components/layout/DashboardShell';

export default function AdminDashboardLayout({ children }) {
  return (
    <ProtectedRoute roles={['admin']}>
      <DashboardShell role="admin">{children}</DashboardShell>
    </ProtectedRoute>
  );
}
