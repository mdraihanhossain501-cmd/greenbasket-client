'use client';
import Link from 'next/link';
import { ShoppingCart, Store } from 'lucide-react';
import { discountPercent, finalPrice, formatPrice, stockStatus } from '@/lib/format';
import ProductImage from '@/components/shared/ProductImage';
import RatingStars from '@/components/shared/RatingStars';
import WishlistButton from '@/components/shared/WishlistButton';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductCard({ product: p, onAddToCart }) {
  const price = finalPrice(p);
  const percent = discountPercent(p);
  const status = stockStatus(p);
  const out = p.stock <= 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Link href={`/shop/${p._id}`} className="absolute inset-0" aria-label={`View ${p.name}`}>
          <ProductImage product={p} out={out} />
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {percent > 0 && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-0.5 text-xs font-bold text-white shadow">
            {percent}% OFF
          </span>
        )}
        {p.category?.name && (
          <span className="pointer-events-none absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-foreground shadow-sm backdrop-blur">
            {p.category.name}
          </span>
        )}
        <WishlistButton productId={p._id} className="absolute right-3 top-3 z-10" />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
          <Store className="h-3 w-3 shrink-0" /> <span className="truncate">{p.store?.name}</span>
        </p>
        <Link href={`/shop/${p._id}`} className="line-clamp-2 min-h-10 font-semibold leading-snug hover:text-primary">
          {p.name}
        </Link>
        <p className="text-xs text-muted-foreground">{p.unit}</p>
        {p.ratingCount > 0 && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <RatingStars value={p.ratingAvg} /> {p.ratingAvg} ({p.ratingCount})
          </p>
        )}
        <span className={`w-fit rounded-full px-2 py-0.5 text-[11px] font-medium ${status.className}`}>{status.label}</span>

        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-xl font-bold text-primary">{formatPrice(price)}</span>
          {percent > 0 && <span className="text-sm text-muted-foreground line-through">{formatPrice(p.price)}</span>}
        </div>

        <Button size="sm" className="mt-1 w-full rounded-full" disabled={out} onClick={() => onAddToCart?.(p, 1)}>
          <ShoppingCart className="mr-1.5 h-4 w-4" /> {out ? 'Unavailable' : 'Add to Cart'}
        </Button>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  );
}
