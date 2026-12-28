'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Minus, Plus, ShieldCheck, ShoppingCart, Store, Truck } from 'lucide-react';
import api, { getErrorMessage } from '@/lib/api';
import { useAddToCart } from '@/hooks/useAddToCart';
import { discountPercent, finalPrice, formatPrice, stockStatus } from '@/lib/format';
import ProductCard from '@/components/shared/ProductCard';
import EmptyState from '@/components/shared/EmptyState';
import RatingStars from '@/components/shared/RatingStars';
import WishlistButton from '@/components/shared/WishlistButton';
import ProductReviews from '@/components/shop/ProductReviews';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

function DetailsSkeleton() {
  return (
    <div className="container mx-auto grid gap-10 px-4 py-10 md:grid-cols-2">
      <Skeleton className="aspect-square w-full rounded-2xl" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const addToCart = useAddToCart();
  const [qty, setQty] = useState(1);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => (await api.get(`/products/${id}`)).data,
    retry: (count, err) => err?.response?.status !== 404 && count < 1,
  });

  if (isLoading) return <DetailsSkeleton />;
  if (isError) {
    const notFound = error?.response?.status === 404;
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState
          title={notFound ? 'Product not found' : 'Could not load this product'}
          description={notFound ? 'It may have been removed or is no longer available.' : getErrorMessage(error)}
          action={notFound ? <Button asChild><Link href="/shop">Back to shop</Link></Button> : <Button onClick={() => refetch()}>Try again</Button>}
        />
      </div>
    );
  }

  const { product: p, related } = data;
  const price = finalPrice(p);
  const percent = discountPercent(p);
  const status = stockStatus(p);
  const out = p.stock <= 0;
  const isPh = String(p.image || "").includes("placehold.co");
  const maxQty = Math.max(Math.min(p.stock, 20), 1);

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-foreground">Home</Link> /
          <Link href="/shop" className="hover:text-foreground">Shop</Link> /
          <Link href={`/shop?category=${p.category.slug}`} className="hover:text-foreground">{p.category.name}</Link> /
          <span className="text-foreground">{p.name}</span>
        </nav>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-3xl border bg-muted shadow-sm md:sticky md:top-24 md:self-start">
            {isPh && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-50 via-lime-50 to-emerald-100">
                <span className="text-8xl">{p.category.icon}</span>
                <span className="text-sm font-medium text-muted-foreground">{p.category.name}</span>
              </div>
            )}
            <Image src={p.image} alt={p.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className={`object-cover ${out ? 'opacity-60' : ''}`} />
            {percent > 0 && <span className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1 text-sm font-bold text-white">{percent}% OFF</span>}
          </div>

          <div>
            <Link href={`/shop?category=${p.category.slug}`} className="text-sm font-semibold uppercase tracking-wider text-primary">{p.category.icon} {p.category.name}</Link>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{p.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link href={`/shop?store=${p.store._id}`} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
                <Store className="h-4 w-4" /> Sold by {p.store.name}
              </Link>
              {p.ratingCount > 0 && (
                <a href="#reviews" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
                  <RatingStars value={p.ratingAvg} className="h-4 w-4" /> {p.ratingAvg} ({p.ratingCount} reviews)
                </a>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">{formatPrice(price)}</span>
              {percent > 0 && <span className="text-lg text-muted-foreground line-through">{formatPrice(p.price)}</span>}
              <span className="text-sm text-muted-foreground">/ {p.unit}</span>
            </div>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${status.className}`}>{status.label}</span>

            {p.description && <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-lg border">
                <Button variant="ghost" size="icon" disabled={out || qty <= 1} onClick={() => setQty((q) => q - 1)} aria-label="Decrease quantity"><Minus className="h-4 w-4" /></Button>
                <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
                <Button variant="ghost" size="icon" disabled={out || qty >= maxQty} onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity"><Plus className="h-4 w-4" /></Button>
              </div>
              <Button size="lg" className="flex-1 sm:flex-none" disabled={out} onClick={() => addToCart(p, qty)}>
                <ShoppingCart className="mr-2 h-5 w-5" /> {out ? 'Out of stock' : 'Add to Cart'}
              </Button>
              <WishlistButton productId={p._id} label />
            </div>

            <div className="mt-8 grid gap-3 rounded-2xl border bg-gradient-to-br from-emerald-50 to-lime-50 p-4 text-sm sm:grid-cols-2">
              <p className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Free delivery on store orders over ৳1000</p>
              <p className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> Cash on delivery or secure online payment</p>
            </div>
          </div>
        </div>
      </div>

      <div id="reviews" className="scroll-mt-24">
        <ProductReviews productId={p._id} />
      </div>

      {related.length > 0 && (
        <section className="container mx-auto px-4 pb-16">
          <h2 className="mb-5 text-2xl font-bold">You may also like</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r._id} product={r} onAddToCart={addToCart} />)}
          </div>
        </section>
      )}
    </>
  );
}
