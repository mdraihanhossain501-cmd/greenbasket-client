import PageHeader from '@/components/dashboard/PageHeader';
import StoreGate from '@/components/dashboard/StoreGate';
import AddProductSection from '@/components/dashboard/AddProductSection';

export default function AddProductPage() {
  return (
    <>
      <PageHeader title="Add Product" description="Create a new product for your store." />
      <StoreGate>
        <AddProductSection />
      </StoreGate>
    </>
  );
}
