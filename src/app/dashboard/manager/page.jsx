import PageHeader from '@/components/dashboard/PageHeader';
import StoreGate from '@/components/dashboard/StoreGate';
import ManagerOverview from '@/components/dashboard/ManagerOverview';

export default function ManagerDashboardPage() {
  return (
    <>
      <PageHeader title="Overview" description="How your store is performing." />
      <StoreGate>
        <ManagerOverview />
      </StoreGate>
    </>
  );
}
