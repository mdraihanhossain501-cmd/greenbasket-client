import { Suspense } from 'react';
import ShopClient from '@/components/shop/ShopClient';
import PageLoader from '@/components/shared/PageLoader';

export const metadata = { title: 'Shop', description: 'Browse fresh groceries from local stores.' };

export default function ShopPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ShopClient />
    </Suspense>
  );
}
