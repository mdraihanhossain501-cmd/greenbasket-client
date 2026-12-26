import PageHeader from '@/components/dashboard/PageHeader';
import AdminUsers from '@/components/dashboard/AdminUsers';

export default function AdminUsersPage() {
  return (
    <>
      <PageHeader title="Users" description="Search customers and managers, and deactivate accounts." />
      <AdminUsers />
    </>
  );
}
