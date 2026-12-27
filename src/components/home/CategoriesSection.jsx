'use client';
import Link from 'next/link';
import { useCategories } from '@/hooks/useCatalog';
import { toList } from '@/lib/list';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/home/SectionHeading';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoriesSection() {
  const { data, isLoading } = useCategories();
  const categories = toList(data, 'categories');

  if (!isLoading && categories.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <SectionHeading eyebrow="Browse" title="Shop by category" description="Everything you need for the kitchen, sorted for you." href="/shop" linkLabel="All products" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)
          : categories.map((c, i) => (
              <Reveal key={c._id} delay={i * 0.04} y={16}>
                <Link
                  href={`/shop?category=${c._id}`}
                  className="flex h-28 flex-col items-center justify-center gap-2 rounded-2xl border bg-card text-center shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
                >
                  <span className="text-3xl">{c.icon}</span>
                  <span className="px-2 text-sm font-semibold">{c.name}</span>
                </Link>
              </Reveal>
            ))}
      </div>
    </section>
  );
}
