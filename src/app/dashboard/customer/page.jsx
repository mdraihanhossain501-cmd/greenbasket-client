import PageHeader from '@/components/dashboard/PageHeader';
import WelcomeCard from '@/components/dashboard/WelcomeCard';

export default function CustomerOverview() {
  return (
    <>
      <PageHeader title="Overview" description="A summary of your GreenBasket activity." />
      <WelcomeCard />
    </>
  );
}
