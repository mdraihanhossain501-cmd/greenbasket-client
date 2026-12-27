'use client';
import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, Truck, Wallet } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/home/SectionHeading';

const BENEFITS = [
  { icon: Leaf, title: 'Fresh and quality checked', text: 'Stores pack items fresh every day, and you can see stock before you order.' },
  { icon: Truck, title: 'Fast home delivery', text: 'Your order is delivered to your door, free when a store order is over 1000 taka.' },
  { icon: Wallet, title: 'Fair prices and offers', text: 'Clear prices, weekly discounts and no hidden charges at checkout.' },
  { icon: ShieldCheck, title: 'Safe and easy payment', text: 'Pay online securely or choose cash on delivery, whichever you prefer.' },
];

export default function WhyChoose() {
  return (
    <section className="container mx-auto px-4 py-12">
      <SectionHeading center eyebrow="Why GreenBasket" title="Why choose GreenBasket" description="Grocery shopping that is simple, fresh and fair." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08} y={20}>
            <motion.div whileHover={{ y: -4 }} className="h-full rounded-2xl border bg-card p-6 shadow-sm">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
