'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/home/SectionHeading';

const FAQS = [
  { q: 'Can I order from more than one store at once?', a: 'Yes. Add items from any stores to one cart. At checkout we split it into one order per store, and each store delivers its own part.' },
  { q: 'How much is delivery?', a: 'Delivery is 60 taka per store order, and it is free when that store order is 1000 taka or more.' },
  { q: 'Which payment methods do you accept?', a: 'You can pay online with a card or mobile banking through our secure payment partner, or choose cash on delivery.' },
  { q: 'What if I change my mind after ordering?', a: 'You can cancel an order from your dashboard while the store has not started processing it. Stock is returned automatically.' },
  { q: 'How do I sell on GreenBasket?', a: 'Register as a store manager, set up your store, and add your products. Customers can order from you right away.' },
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="container mx-auto max-w-3xl px-4 py-12">
      <SectionHeading center eyebrow="Help" title="Frequently asked questions" />
      <div className="space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
                {f.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <p className="px-5 pb-4 text-sm text-muted-foreground">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
