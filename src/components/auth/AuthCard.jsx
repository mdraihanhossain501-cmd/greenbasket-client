import Link from 'next/link';
import { Leaf, ShieldCheck, Truck, Store } from 'lucide-react';

const POINTS = [
  { icon: Leaf, title: 'Fresh from local stores', text: 'Groceries picked by stores near you.' },
  { icon: Truck, title: 'Fast home delivery', text: 'Track every order from checkout to door.' },
  { icon: ShieldCheck, title: 'Safe payments', text: 'Cash on delivery or secure online payment.' },
  { icon: Store, title: 'Sell on GreenBasket', text: 'Open your own store as a manager.' },
];

export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border bg-card shadow-xl lg:grid-cols-2">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-primary to-emerald-900 p-10 text-primary-foreground lg:flex">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-lime-300/10 blur-3xl" />
          <div className="relative">
            <Link href="/" className="font-heading text-2xl font-bold">GreenBasket</Link>
            <h2 className="mt-8 font-heading text-3xl font-bold leading-tight">
              Your neighbourhood grocery store, online.
            </h2>
            <p className="mt-3 text-sm text-primary-foreground/80">
              Shop fresh, compare stores and get everything delivered to your door.
            </p>
          </div>
          <ul className="relative mt-10 space-y-4">
            {POINTS.map(({ icon: Icon, title: t, text }) => (
              <li key={t} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t}</span>
                  <span className="block text-xs text-primary-foreground/75">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="p-6 sm:p-10">
          <div className="mb-6">
            <h1 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {children}
          {footer && <div className="mt-6 border-t pt-5 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
