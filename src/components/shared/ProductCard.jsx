'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { discountPercent, finalPrice, formatPrice, stockStatus } from '@/lib/format';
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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Link href={`/shop/${p._id}`} className="absolute inset-0" aria-label={`View ${p.name}`}>
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className={`object-cover transition-transform duration-300 group-hover:scale-105 ${out ? 'opacity-60' : ''}`}
          />
        </Link>
        {percent > 0 && (
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-destructive px-2 py-0.5 text-xs font-bold text-white">
            {percent}% OFF
          </span>
        )}
        <WishlistButton productId={p._id} className="absolute right-2 top-2 z-10" />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <p className="truncate text-xs text-muted-foreground">{p.category?.name} · {p.store?.name}</p>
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
          <span className="text-lg font-bold text-primary">{formatPrice(price)}</span>
          {percent > 0 && <span className="text-sm text-muted-foreground line-through">{formatPrice(p.price)}</span>}
        </div>

        <Button size="sm" className="mt-1 w-full" disabled={out} onClick={() => onAddToCart?.(p, 1)}>
          <ShoppingCart className="mr-1.5 h-4 w-4" /> {out ? 'Unavailable' : 'Add to Cart'}
        </Button>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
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
