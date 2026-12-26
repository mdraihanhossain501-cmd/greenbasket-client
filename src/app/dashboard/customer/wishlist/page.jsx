import PageHeader from '@/components/dashboard/PageHeader';
import WishlistView from '@/components/dashboard/WishlistView';

export default function WishlistPage() {
  return (
    <>
      <PageHeader title="Wishlist" description="Products you saved for later." />
      <WishlistView />
    </>
  );
}
