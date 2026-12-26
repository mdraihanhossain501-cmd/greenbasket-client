import PageHeader from '@/components/dashboard/PageHeader';
import AdminTransactions from '@/components/dashboard/AdminTransactions';

export default function AdminTransactionsPage() {
  return (
    <>
      <PageHeader title="Transactions" description="Online payments and cash collected on delivery." />
      <AdminTransactions />
    </>
  );
}
