import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardShell from '@/components/layout/DashboardShell';

export const metadata = { title: 'Manager dashboard' };

export default function ManagerLayout({ children }) {
  return (
    <ProtectedRoute roles={['manager']}>
      <DashboardShell role="manager">{children}</DashboardShell>
    </ProtectedRoute>
  );
}
