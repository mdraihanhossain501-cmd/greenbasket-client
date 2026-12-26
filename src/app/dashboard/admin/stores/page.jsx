import PageHeader from '@/components/dashboard/PageHeader';
import AdminStores from '@/components/dashboard/AdminStores';

export default function AdminStoresPage() {
  return (
    <>
      <PageHeader title="Stores" description="Every store on the platform and its manager." />
      <AdminStores />
    </>
  );
}
