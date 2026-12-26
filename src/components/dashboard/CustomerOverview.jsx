'use client';
import Link from 'next/link';
import { CheckCircle2, ClipboardList, Truck, Wallet } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useStats } from '@/hooks/useStats';
import { formatDate, formatPrice } from '@/lib/format';
import StatsView from '@/components/dashboard/StatsView';
import StatCard from '@/components/dashboard/StatCard';
import TrendChart from '@/components/charts/TrendChart';
import StatusBars from '@/components/charts/StatusBars';
import RankList from '@/components/charts/RankList';
import { StatusBadge } from '@/components/orders/StatusBadge';
import { Button } from '@/components/ui/button';

export default function CustomerOverview() {
  const { user } = useAuth();
  const query = useStats('customer');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
        <div>
          <h2 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}!</h2>
          <p className="mt-1 text-sm text-muted-foreground">Here is what has been happening with your orders.</p>
        </div>
        <Button asChild><Link href="/shop">Shop now</Link></Button>
      </div>

      <StatsView query={query}>
        {(s) => (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard icon={ClipboardList} label="Total orders" value={s.totals.orders} hint="Cancelled orders not counted" />
              <StatCard icon={Truck} label="Active orders" value={s.totals.active} hint="On the way or being prepared" />
              <StatCard icon={CheckCircle2} label="Delivered" value={s.totals.delivered} />
              <StatCard icon={Wallet} label="Total spent" value={formatPrice(s.totals.spent)} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <TrendChart title="Monthly spending" description="Last 6 months" data={s.monthly} dataKey="sales" name="Spent" money />
              <StatusBars data={s.byStatus} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <RankList title="Where your money goes" items={s.topCategories} empty="Place an order to see your favourite categories." />
              <section className="rounded-2xl border bg-card p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-semibold">Recent orders</h3>
                  <Link href="/dashboard/customer/orders" className="text-sm font-medium text-primary hover:underline">View all</Link>
                </div>
                {s.recent.length === 0 ? (
                  <p className="mt-6 text-sm text-muted-foreground">No orders yet.</p>
                ) : (
                  <ul className="mt-3 divide-y">
                    {s.recent.map((o) => (
                      <li key={o._id} className="flex items-center justify-between gap-3 py-3 text-sm">
                        <div className="min-w-0">
                          <p className="truncate font-medium">{o.store?.name}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(o.createdAt)} · {formatPrice(o.total)}</p>
                        </div>
                        <StatusBadge status={o.status} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </>
        )}
      </StatsView>
    </div>
  );
}
