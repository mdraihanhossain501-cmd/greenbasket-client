import { Suspense } from 'react';
import ShopClient from '@/components/shop/ShopClient';
import PageLoader from '@/components/shared/PageLoader';

export const metadata = { title: 'Shop', description: 'Browse fresh groceries from local stores.' };

export default function ShopPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-emerald-50 via-background to-lime-50">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
        <div className="container relative mx-auto px-4 py-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">GreenBasket Shop</p>
          <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">Fresh groceries, from stores near you</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Search, filter by category, store or price, and add to your cart in one tap.
          </p>
        </div>
      </section>
      <Suspense fallback={<PageLoader />}>
        <ShopClient />
      </Suspense>
    </>
  );
}
