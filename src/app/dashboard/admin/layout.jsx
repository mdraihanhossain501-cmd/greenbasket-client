import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardShell from '@/components/layout/DashboardShell';

export const metadata = { title: 'Admin dashboard' };

export default function AdminLayout({ children }) {
  return (
    <ProtectedRoute roles={['admin']}>
      <DashboardShell role="admin">{children}</DashboardShell>
    </ProtectedRoute>
  );
}
