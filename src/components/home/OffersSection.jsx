'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { toList } from '@/lib/list';
import { discountPercent, finalPrice, formatPrice } from '@/lib/format';
import SectionHeading from '@/components/home/SectionHeading';
import { Skeleton } from '@/components/ui/skeleton';

export default function OffersSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['offer-products'],
    staleTime: 60_000,
    queryFn: async () => toList((await api.get('/products/offers')).data, 'products'),
  });
  const offers = (data ?? []).slice(0, 4);

  if (!isLoading && offers.length === 0) return null;

  return (
    <section className="bg-primary/5 py-12">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Limited time" title="Special offers" description="Save more on everyday groceries while these prices last." href="/shop?onSale=true" linkLabel="All offers" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)
            : offers.map((p) => (
                <motion.div key={p._id} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <Link href={`/shop/${p._id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                      <span className="absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-bold text-white">Save {discountPercent(p)}%</span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="line-clamp-1 font-semibold">{p.name}</h3>
                      <p className="text-xs text-muted-foreground">{p.unit}</p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-lg font-bold text-primary">{formatPrice(finalPrice(p))}</span>
                        <span className="text-sm text-muted-foreground line-through">{formatPrice(p.price)}</span>
                      </div>
                      <span className="mt-4 inline-flex h-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition group-hover:bg-primary/90">Shop Now</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
