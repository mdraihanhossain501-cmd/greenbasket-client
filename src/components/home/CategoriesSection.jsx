'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useCategories } from '@/hooks/useCatalog';
import { toList } from '@/lib/list';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/home/SectionHeading';
import { Skeleton } from '@/components/ui/skeleton';

const TINTS = ['bg-emerald-50', 'bg-amber-50', 'bg-rose-50', 'bg-sky-50', 'bg-violet-50', 'bg-orange-50'];

export default function CategoriesSection() {
  const { data, isLoading } = useCategories();
  const categories = toList(data, 'categories');

  if (!isLoading && categories.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-14">
      <SectionHeading eyebrow="Browse" title="Shop by category" description="Everything you need for the kitchen, sorted for you." href="/shop" linkLabel="All products" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-3xl" />)
          : categories.map((c, i) => (
              <Reveal key={c._id} delay={(i % 6) * 0.04} y={16}>
                <Link
                  href={`/shop?category=${c.slug}`}
                  className={`group relative flex h-36 flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl border border-transparent text-center transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg ${TINTS[i % TINTS.length]}`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm transition-transform duration-300 group-hover:scale-110">{c.icon}</span>
                  <span className="px-2 text-sm font-semibold text-foreground">{c.name}</span>
                  <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 text-primary opacity-0 transition group-hover:opacity-100" />
                </Link>
              </Reveal>
            ))}
      </div>
    </section>
  );
}
