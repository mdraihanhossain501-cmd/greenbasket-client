'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Apple, BadgePercent, Carrot, ChevronLeft, ChevronRight, Fish, Leaf, Milk, ShoppingBasket, Truck, Wheat } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'Fresh every day',
    title: 'Fresh groceries, delivered to your door',
    text: 'Fruits, vegetables, dairy and more from trusted local stores, packed fresh and brought to you fast.',
    href: '/shop',
    icons: [Apple, Carrot, Leaf],
  },
  {
    id: 2,
    eyebrow: 'Many stores, one cart',
    title: 'Shop from your favourite local stores in one order',
    text: 'Fill one basket from different stores. We split the order and each store delivers its own part.',
    href: '/shop',
    icons: [ShoppingBasket, Milk, Wheat],
  },
  {
    id: 3,
    eyebrow: 'Weekly savings',
    title: 'Great prices and special offers every week',
    text: 'Discounts on daily essentials, and free delivery when your store order is over 1000 taka.',
    href: '/shop?onSale=true',
    icons: [BadgePercent, Fish, Truck],
  },
];

const POS = ['left-2 top-8', 'right-0 top-24', 'bottom-4 left-16'];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[index];
  const go = (n) => setIndex((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured offers"
    >
      <div className="container mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid min-h-[440px] items-center gap-8 py-10 md:grid-cols-2 md:py-14"
          >
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {slide.eyebrow}
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{slide.title}</h1>
              <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">{slide.text}</p>
              <Link
                href={slide.href}
                className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow transition hover:bg-primary/90"
              >
                Shop Now
              </Link>
            </div>

            <div className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-primary/10 sm:h-80 sm:w-80">
              {slide.icons.map((Icon, i) => (
                <motion.span
                  key={i}
                  className={`absolute flex h-20 w-20 items-center justify-center rounded-2xl bg-card text-primary shadow-lg ${POS[i]}`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Icon className="h-10 w-10" />
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-3 pb-6">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="rounded-full border bg-card p-2 hover:bg-muted">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-primary' : 'w-2 bg-primary/30'}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="rounded-full border bg-card p-2 hover:bg-muted">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
