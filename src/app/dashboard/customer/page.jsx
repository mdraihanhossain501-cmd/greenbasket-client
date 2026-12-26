import PageHeader from '@/components/dashboard/PageHeader';
import CustomerOverview from '@/components/dashboard/CustomerOverview';

export default function CustomerDashboardPage() {
  return (
    <>
      <PageHeader title="Overview" description="A summary of your GreenBasket activity." />
      <CustomerOverview />
    </>
  );
}
