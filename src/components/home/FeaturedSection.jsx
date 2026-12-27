'use client';
import { useQuery } from '@tanstack/react-query';
import { PackageSearch } from 'lucide-react';
import api from '@/lib/api';
import { toList } from '@/lib/list';
import { useCartAdder } from '@/hooks/useCartAdder';
import Reveal from '@/components/shared/Reveal';
import ProductCard from '@/components/shared/ProductCard';
import EmptyState from '@/components/shared/EmptyState';
import SectionHeading from '@/components/home/SectionHeading';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedSection() {
  const addToCart = useCartAdder();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['featured-products'],
    staleTime: 60_000,
    queryFn: async () => toList((await api.get('/products/featured')).data, 'products'),
  });
  const products = data ?? [];

  return (
    <section className="container mx-auto px-4 py-12">
      <SectionHeading eyebrow="Fresh picks" title="Featured products" description="Popular items from our stores, ready to add to your basket." href="/shop" />
      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3 rounded-2xl border bg-card p-3">
              <Skeleton className="aspect-[4/3] w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <EmptyState title="Could not load products" description="Please check your connection and try again." action={<Button onClick={() => refetch()}>Retry</Button>} />
      ) : products.length === 0 ? (
        <EmptyState icon={PackageSearch} title="No featured products yet" description="Check back soon, new items are added every day." />
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.slice(0, 8).map((p, i) => (
            <Reveal key={p._id} delay={(i % 4) * 0.06} y={20}>
              <ProductCard product={p} onAddToCart={() => addToCart(p)} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
