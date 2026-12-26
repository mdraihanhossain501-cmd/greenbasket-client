'use client';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import { useAddToCart } from '@/hooks/useAddToCart';
import { getErrorMessage } from '@/lib/api';
import ProductCard, { ProductCardSkeleton } from '@/components/shared/ProductCard';
import EmptyState from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';

export default function WishlistView() {
  const { query } = useWishlist();
  const addToCart = useAddToCart();
  const { data, isLoading, isError, error, refetch } = query;

  if (isLoading) return <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div>;
  if (isError) return <EmptyState title="Could not load your wishlist" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />;
  if (!data.items.length) {
    return (
      <EmptyState icon={Heart} title="Your wishlist is empty" description="Tap the heart on any product to save it here for later."
        action={<Button asChild><Link href="/shop">Browse the shop</Link></Button>} />
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {data.items.map((p) => <ProductCard key={p._id} product={p} onAddToCart={addToCart} />)}
    </div>
  );
}
