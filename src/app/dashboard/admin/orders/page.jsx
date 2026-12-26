import PageHeader from '@/components/dashboard/PageHeader';
import AdminOrders from '@/components/dashboard/AdminOrders';

export default function AdminOrdersPage() {
  return (
    <>
      <PageHeader title="Orders" description="All orders across every store." />
      <AdminOrders />
    </>
  );
}
