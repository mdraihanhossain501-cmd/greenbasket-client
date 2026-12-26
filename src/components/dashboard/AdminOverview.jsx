'use client';
import { ClipboardList, Package, Store, TrendingUp, Users, Wallet } from 'lucide-react';
import { useStats } from '@/hooks/useStats';
import { formatDate, formatPrice } from '@/lib/format';
import StatsView from '@/components/dashboard/StatsView';
import StatCard from '@/components/dashboard/StatCard';
import TrendChart from '@/components/charts/TrendChart';
import StatusBars from '@/components/charts/StatusBars';
import RankList from '@/components/charts/RankList';
import { StatusBadge } from '@/components/orders/StatusBadge';

export default function AdminOverview() {
  const query = useStats('admin');

  return (
    <StatsView query={query}>
      {(s) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={Users} label="Customers" value={s.totals.customers} />
            <StatCard icon={Store} label="Stores" value={s.totals.stores} hint={`${s.totals.activeStores} active, ${s.totals.managers} managers`} />
            <StatCard icon={Package} label="Products" value={s.totals.products} />
            <StatCard icon={ClipboardList} label="Orders" value={s.totals.orders} hint="Cancelled not counted" />
            <StatCard icon={TrendingUp} label="Gross sales" value={formatPrice(s.totals.sales)} />
            <StatCard icon={Wallet} label="Paid revenue" value={formatPrice(s.totals.revenue)} hint="Online paid and cash collected" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <TrendChart title="Platform sales" description="Last 6 months" data={s.monthly} dataKey="sales" name="Sales" money />
            <TrendChart title="Platform orders" description="Last 6 months" data={s.monthly} dataKey="orders" name="Orders" kind="line" />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <StatusBars data={s.byStatus} />
            <RankList title="Top stores by sales" items={s.topStores} subKey="orders" subLabel="orders" empty="No sales yet." />
            <RankList title="Top categories" items={s.topCategories} empty="No sales yet." />
          </div>

          <section className="rounded-2xl border bg-card p-5">
            <h3 className="font-heading text-lg font-semibold">Latest orders</h3>
            {s.recent.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">No orders yet.</p>
            ) : (
              <ul className="mt-3 divide-y">
                {s.recent.map((o) => (
                  <li key={o._id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium">{o.orderNo}</p>
                      <p className="text-xs text-muted-foreground">{o.customer?.name} → {o.store?.name} · {formatDate(o.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-3"><span className="font-semibold">{formatPrice(o.total)}</span><StatusBadge status={o.status} /></div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </StatsView>
  );
}
