import PageHeader from '@/components/dashboard/PageHeader';
import StoreGate from '@/components/dashboard/StoreGate';
import ManagerOrders from '@/components/dashboard/ManagerOrders';

export default function ManagerOrdersPage() {
  return (
    <>
      <PageHeader title="Orders" description="Confirm, prepare and deliver your customers' orders." />
      <StoreGate>
        <ManagerOrders />
      </StoreGate>
    </>
  );
}
