import Link from 'next/link';
import { Check, PackageCheck, Store, TrendingUp } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';

const POINTS = ['Set up your store in minutes', 'Add products with photos, prices and stock', 'Track orders and sales with live charts'];

export default function SellerCta() {
  return (
    <section className="container mx-auto px-4 py-14">
      <Reveal y={20}>
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl border bg-gradient-to-br from-emerald-50 via-background to-amber-50 p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">For store owners</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Own a grocery store? Sell on GreenBasket</h2>
            <p className="mt-3 text-muted-foreground">Reach more customers in your area without building your own website.</p>
            <ul className="mt-5 space-y-2.5">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/register" className="mt-7 inline-flex h-12 items-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary/90">
              Become a store manager
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Store, label: 'Your own store page' },
              { icon: PackageCheck, label: 'Simple order workflow' },
              { icon: TrendingUp, label: 'Sales insights' },
              { icon: Check, label: 'Free to start' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 text-center shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
