import PageHeader from '@/components/dashboard/PageHeader';
import CustomerOrders from '@/components/orders/CustomerOrders';

export default function CustomerOrdersPage() {
  return (
    <>
      <PageHeader title="My Orders" description="Track your orders and see their history." />
      <CustomerOrders />
    </>
  );
}
