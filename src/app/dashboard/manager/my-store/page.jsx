import PageHeader from '@/components/dashboard/PageHeader';
import StoreGate from '@/components/dashboard/StoreGate';
import StoreSettings from '@/components/dashboard/StoreSettings';
import ManagerProducts from '@/components/dashboard/ManagerProducts';

export default function MyStorePage() {
  return (
    <>
      <PageHeader title="My Store" description="Manage your store profile and products." />
      <StoreGate>
        <div className="space-y-6">
          <StoreSettings />
          <ManagerProducts />
        </div>
      </StoreGate>
    </>
  );
}
