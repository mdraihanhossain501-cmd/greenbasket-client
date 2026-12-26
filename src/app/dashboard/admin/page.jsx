import PageHeader from '@/components/dashboard/PageHeader';
import AdminOverview from '@/components/dashboard/AdminOverview';

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader title="Overview" description="Everything happening across GreenBasket." />
      <AdminOverview />
    </>
  );
}
