'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Store } from 'lucide-react';
import { useStores } from '@/hooks/useCatalog';
import { toList } from '@/lib/list';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/home/SectionHeading';
import { Skeleton } from '@/components/ui/skeleton';

export function StoreCard({ store }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="h-full">
      <Link href={`/shop?store=${store._id}`} className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm transition hover:border-primary hover:shadow-md">
        <div className="flex items-center gap-3">
          <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10 text-primary">
            {store.logo ? <Image src={store.logo} alt={store.name} fill sizes="56px" className="object-cover" /> : <Store className="h-6 w-6" />}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-semibold">{store.name}</h3>
            {store.address && (
              <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" /> {store.address}
              </p>
            )}
          </div>
        </div>
        {store.description && <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{store.description}</p>}
        <span className="mt-4 text-sm font-semibold text-primary">Visit store</span>
      </Link>
    </motion.div>
  );
}

export default function StoresSection() {
  const { data, isLoading } = useStores();
  const stores = toList(data, 'stores').slice(0, 4);

  if (!isLoading && stores.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <SectionHeading eyebrow="Local sellers" title="Popular stores" description="Trusted neighbourhood stores that deliver through GreenBasket." href="/stores" linkLabel="All stores" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
          : stores.map((s, i) => (
              <Reveal key={s._id} delay={i * 0.06} y={20}>
                <StoreCard store={s} />
              </Reveal>
            ))}
      </div>
    </section>
  );
}
