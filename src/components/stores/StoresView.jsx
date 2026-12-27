'use client';
import { useState } from 'react';
import { Search, Store } from 'lucide-react';
import { useStores } from '@/hooks/useCatalog';
import { toList } from '@/lib/list';
import Reveal from '@/components/shared/Reveal';
import EmptyState from '@/components/shared/EmptyState';
import { StoreCard } from '@/components/home/StoresSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

export default function StoresView() {
  const { data, isLoading, isError, refetch } = useStores();
  const [q, setQ] = useState('');
  const stores = toList(data, 'stores').filter((s) => `${s.name} ${s.address ?? ''}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Our stores</h1>
          <p className="mt-1 text-muted-foreground">Pick a store and shop everything it sells.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stores" className="pl-9" aria-label="Search stores" />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      ) : isError ? (
        <EmptyState title="Could not load stores" description="Please try again in a moment." action={<Button onClick={() => refetch()}>Retry</Button>} />
      ) : stores.length === 0 ? (
        <EmptyState icon={Store} title="No stores found" description={q ? 'Try a different name or area.' : 'Stores will appear here soon.'} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((s, i) => (
            <Reveal key={s._id} delay={(i % 3) * 0.06} y={16}>
              <StoreCard store={s} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
