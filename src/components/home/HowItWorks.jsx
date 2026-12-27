import { PackageCheck, Search, ShoppingCart } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/home/SectionHeading';

const STEPS = [
  { icon: Search, title: 'Find what you need', text: 'Search or browse categories and stores to pick your groceries.' },
  { icon: ShoppingCart, title: 'Fill your cart', text: 'Add items from one or many stores and pay online or on delivery.' },
  { icon: PackageCheck, title: 'Get it delivered', text: 'Track each store order until it arrives at your door.' },
];

export default function HowItWorks() {
  return (
    <section className="bg-muted/50 py-12">
      <div className="container mx-auto px-4">
        <SectionHeading center eyebrow="Simple steps" title="How it works" />
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} y={20}>
              <div className="relative rounded-2xl bg-card p-6 text-center shadow-sm">
                <span className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                <span className="mx-auto mb-3 mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
