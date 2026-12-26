'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import api, { getErrorMessage } from '@/lib/api';
import { useCategories, useStores } from '@/hooks/useCatalog';
import { useDebounce } from '@/hooks/useDebounce';
import { useAddToCart } from '@/hooks/useAddToCart';
import ProductCard, { ProductCardSkeleton } from '@/components/shared/ProductCard';
import EmptyState from '@/components/shared/EmptyState';
import Pagination from '@/components/shared/Pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest discount' },
  { value: 'name', label: 'Name: A to Z' },
];
const LIMIT = 12;

function FilterPanel({ categories, stores, values, onChange, onClear, activeCount }) {
  const [min, setMin] = useState(values.minPrice);
  const [max, setMax] = useState(values.maxPrice);
  useEffect(() => {
    setMin(values.minPrice);
    setMax(values.maxPrice);
  }, [values.minPrice, values.maxPrice]);

  const catBtn = (active) =>
    `flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
      active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
    }`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold">Filters</h2>
        {activeCount > 0 && (
          <button onClick={onClear} className="text-xs font-medium text-primary hover:underline">Clear all ({activeCount})</button>
        )}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold">Category</h3>
        <div className="space-y-1">
          <button className={catBtn(!values.category)} aria-pressed={!values.category} onClick={() => onChange({ category: '' })}>
            All categories
          </button>
          {categories.map((c) => (
            <button key={c._id} className={catBtn(values.category === c.slug)} aria-pressed={values.category === c.slug} onClick={() => onChange({ category: c.slug })}>
              <span>{c.icon} {c.name}</span>
              <span className="text-xs opacity-70">{c.productCount}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold">Store</h3>
        <Select value={values.store || 'all'} onValueChange={(v) => onChange({ store: v === 'all' ? '' : v })}>
          <SelectTrigger aria-label="Store"><SelectValue placeholder="All stores" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All stores</SelectItem>
            {stores.map((s) => <SelectItem key={s._id} value={s._id}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold">Price range (৳)</h3>
        <div className="flex items-center gap-2">
          <Input type="number" min="0" inputMode="numeric" placeholder="Min" value={min} onChange={(e) => setMin(e.target.value)} aria-label="Minimum price" />
          <span className="text-muted-foreground">–</span>
          <Input type="number" min="0" inputMode="numeric" placeholder="Max" value={max} onChange={(e) => setMax(e.target.value)} aria-label="Maximum price" />
        </div>
        <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => onChange({ minPrice: min, maxPrice: max })}>Apply price</Button>
      </div>

      <div className="space-y-3">
        {[
          { key: 'inStock', label: 'In stock only' },
          { key: 'onSale', label: 'On sale (discounted)' },
        ].map(({ key, label }) => (
          <label key={key} className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={values[key]} onChange={(e) => onChange({ [key]: e.target.checked })} className="h-4 w-4 accent-[var(--primary)]" />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function ShopClient() {
  const router = useRouter();
  const params = useSearchParams();
  const addToCart = useAddToCart();
  const { data: categories = [] } = useCategories();
  const { data: stores = [] } = useStores();
  const [mobileOpen, setMobileOpen] = useState(false);

  const get = (k) => params.get(k) || '';
  const values = {
    category: get('category'),
    store: get('store'),
    minPrice: get('minPrice'),
    maxPrice: get('maxPrice'),
    inStock: get('inStock') === 'true',
    onSale: get('onSale') === 'true',
    sort: get('sort') || 'newest',
    page: Math.max(parseInt(get('page')) || 1, 1),
  };

  const setParams = (updates, { keepPage = false } = {}) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v === '' || v == null || v === false) next.delete(k);
      else next.set(k, String(v));
    });
    if (!keepPage) next.delete('page');
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  };

  // search box: typing is debounced, then written to the URL
  const [search, setSearch] = useState(get('q'));
  const debounced = useDebounce(search, 400);
  useEffect(() => {
    if (debounced.trim() !== get('q')) setParams({ q: debounced.trim() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);
  useEffect(() => {
    if (get('q') !== debounced.trim()) setSearch(get('q'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.toString()]);

  const clearAll = () => {
    setSearch('');
    router.replace('/shop', { scroll: false });
  };

  const activeCount =
    (values.category ? 1 : 0) + (values.store ? 1 : 0) + (values.minPrice || values.maxPrice ? 1 : 0) + (values.inStock ? 1 : 0) + (values.onSale ? 1 : 0);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['products', params.toString()],
    queryFn: async () => (await api.get('/products', { params: { ...Object.fromEntries(params.entries()), limit: LIMIT } })).data,
    placeholderData: keepPreviousData,
  });

  const panel = (
    <FilterPanel categories={categories} stores={stores} values={values} onChange={(u) => setParams(u)} onClear={clearAll} activeCount={activeCount} />
  );

  return (
    <>
      <section className="border-b bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold sm:text-4xl">Shop fresh groceries</h1>
          <p className="mt-2 text-muted-foreground">Search across every store, filter by category and price.</p>
          <div className="relative mt-5 max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products, categories or stores..." className="h-11 pl-10 pr-10" aria-label="Search products" />
            {search && (
              <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto grid gap-8 px-4 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border bg-card p-5">{panel}</div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {data ? `${data.total} product${data.total === 1 ? '' : 's'} found` : 'Loading products...'}
            </p>
            <div className="flex items-center gap-2">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden"><SlidersHorizontal className="mr-2 h-4 w-4" /> Filters{activeCount > 0 ? ` (${activeCount})` : ''}</Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto p-5">
                  <SheetHeader className="p-0"><SheetTitle className="sr-only">Filters</SheetTitle></SheetHeader>
                  {panel}
                </SheetContent>
              </Sheet>
              <Select value={values.sort} onValueChange={(v) => setParams({ sort: v === 'newest' ? '' : v })}>
                <SelectTrigger className="w-48" aria-label="Sort products"><SelectValue /></SelectTrigger>
                <SelectContent>{SORTS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : isError ? (
            <EmptyState title="Could not load products" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
          ) : data.items.length === 0 ? (
            <EmptyState title="No products found" description="Try a different search or remove some filters." action={<Button onClick={clearAll}>Clear filters</Button>} />
          ) : (
            <>
              <div className={`grid grid-cols-2 gap-3 transition-opacity sm:gap-5 md:grid-cols-3 ${isFetching ? 'opacity-60' : ''}`}>
                {data.items.map((p) => <ProductCard key={p._id} product={p} onAddToCart={addToCart} />)}
              </div>
              <Pagination
                page={data.page}
                pages={data.pages}
                onChange={(n) => {
                  setParams({ page: n === 1 ? '' : n }, { keepPage: true });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}
