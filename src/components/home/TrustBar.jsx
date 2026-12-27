import { Leaf, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';

const ITEMS = [
  { icon: Truck, title: 'Free delivery', text: 'On store orders over 1000 taka' },
  { icon: Leaf, title: 'Fresh quality', text: 'Packed fresh by local stores' },
  { icon: ShieldCheck, title: 'Secure payment', text: 'Pay online or on delivery' },
  { icon: RotateCcw, title: 'Easy cancellation', text: 'Cancel before processing starts' },
];

export default function TrustBar() {
  return (
    <section className="container relative z-10 mx-auto -mt-2 px-4">
      <Reveal y={16}>
        <div className="grid grid-cols-2 gap-4 rounded-2xl border bg-card p-5 shadow-lg lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
