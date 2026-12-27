'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useCategories, useStores } from '@/hooks/useCatalog';
import { toList } from '@/lib/list';

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{n}</span>;
}

export default function StatsSection() {
  const { data: stores } = useStores();
  const { data: categories } = useCategories();
  const { data: products } = useQuery({
    queryKey: ['product-count'],
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const d = (await api.get('/products', { params: { limit: 1 } })).data;
      return d.total ?? d.count ?? 0;
    },
  });

  const stats = [
    { label: 'Local stores', value: toList(stores, 'stores').length },
    { label: 'Categories', value: toList(categories, 'categories').length },
    { label: 'Products in stock', value: products ?? 0 },
  ].filter((s) => s.value > 0);

  if (stats.length === 0) return null;

  return (
    <section className="my-6 bg-primary py-12 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 text-center sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold sm:text-5xl">
                <Counter to={s.value} />+
              </p>
              <p className="mt-1 text-sm uppercase tracking-wider text-primary-foreground/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
