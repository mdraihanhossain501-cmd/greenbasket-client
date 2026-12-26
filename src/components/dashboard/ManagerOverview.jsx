'use client';
import Link from 'next/link';
import Image from 'next/image';
import { AlertTriangle, ClipboardList, Package, Timer, Wallet } from 'lucide-react';
import { useStats } from '@/hooks/useStats';
import { formatPrice } from '@/lib/format';
import StatsView from '@/components/dashboard/StatsView';
import StatCard from '@/components/dashboard/StatCard';
import TrendChart from '@/components/charts/TrendChart';
import StatusBars from '@/components/charts/StatusBars';
import RankList from '@/components/charts/RankList';

export default function ManagerOverview() {
  const query = useStats('manager');

  return (
    <StatsView query={query}>
      {(s) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard icon={Wallet} label="Revenue (paid)" value={formatPrice(s.totals.revenue)} hint={`${formatPrice(s.totals.sales)} total sales`} />
            <StatCard icon={ClipboardList} label="Orders" value={s.totals.orders} hint="Cancelled not counted" />
            <StatCard icon={Timer} label="Pending orders" value={s.totals.pending} hint="Waiting for you to confirm" />
            <StatCard icon={Package} label="Products" value={s.totals.products} />
            <StatCard icon={AlertTriangle} label="Low or out of stock" value={s.totals.lowStock + s.totals.outOfStock} hint={`${s.totals.outOfStock} out of stock`} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <TrendChart title="Monthly sales" description="Last 6 months" data={s.monthly} dataKey="sales" name="Sales" money />
            <TrendChart title="Monthly orders" description="Last 6 months" data={s.monthly} dataKey="orders" name="Orders" kind="line" />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <StatusBars data={s.byStatus} />
            <RankList title="Best selling products" items={s.topProducts} valueKey="quantity" money={false} subKey="sales" subLabel="" empty="No sales yet." />
            <section className="rounded-2xl border bg-card p-5">
              <h3 className="font-heading text-lg font-semibold">Needs restocking</h3>
              {s.lowStockItems.length === 0 ? (
                <p className="mt-6 text-sm text-muted-foreground">All products are well stocked.</p>
              ) : (
                <ul className="mt-3 divide-y">
                  {s.lowStockItems.map((p) => (
                    <li key={p._id} className="flex items-center gap-3 py-2.5">
                      <Image src={p.image} alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.unit}</p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${p.stock <= 0 ? 'bg-destructive/10 text-destructive' : 'bg-amber-100 text-amber-800'}`}>
                        {p.stock <= 0 ? 'Out' : `${p.stock} left`}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/dashboard/manager/my-store" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">Manage products</Link>
            </section>
          </div>
        </div>
      )}
    </StatsView>
  );
}
