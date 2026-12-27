'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Apple, BadgePercent, Carrot, ChevronLeft, ChevronRight, Fish, Leaf, Milk, ShoppingBasket, Truck, Wheat } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'Fresh every day',
    before: 'Fresh groceries,',
    highlight: 'delivered',
    after: 'to your door',
    text: 'Fruits, vegetables, dairy and more from trusted local stores, packed fresh and brought to you fast.',
    href: '/shop',
    icons: [Apple, Carrot, Leaf],
    bg: 'from-emerald-100 via-emerald-50',
    blob: 'bg-emerald-300/50',
  },
  {
    id: 2,
    eyebrow: 'Many stores, one cart',
    before: 'Shop your favourite',
    highlight: 'local stores',
    after: 'in one order',
    text: 'Fill one basket from different stores. We split the order and each store delivers its own part.',
    href: '/shop',
    icons: [ShoppingBasket, Milk, Wheat],
    bg: 'from-amber-100 via-amber-50',
    blob: 'bg-amber-300/50',
  },
  {
    id: 3,
    eyebrow: 'Weekly savings',
    before: 'Great prices and',
    highlight: 'special offers',
    after: 'every week',
    text: 'Discounts on daily essentials, and free delivery when your store order is over 1000 taka.',
    href: '/shop?onSale=true',
    icons: [BadgePercent, Fish, Truck],
    bg: 'from-rose-100 via-rose-50',
    blob: 'bg-rose-300/50',
  },
];

const SAT_POS = ['left-0 top-1/4', 'right-0 top-1/3', 'bottom-2 left-1/4'];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[index];
  const Main = slide.icons[0];
  const go = (n) => setIndex((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [paused, index]);

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-b ${slide.bg} to-background pb-10`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured offers"
    >
      <div className="container mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid min-h-[480px] items-center gap-10 py-10 md:grid-cols-2 md:py-14"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {slide.eyebrow}
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
                {slide.before} <span className="text-primary">{slide.highlight}</span> {slide.after}
              </h1>
              <p className="mt-5 max-w-lg text-base text-muted-foreground sm:text-lg">{slide.text}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={slide.href}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Shop Now
                </Link>
                <Link
                  href="/stores"
                  className="inline-flex h-12 items-center justify-center rounded-full border bg-card/80 px-7 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-primary"
                >
                  Browse stores
                </Link>
              </div>
            </div>

            <div className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
              <motion.div className={`absolute inset-4 rounded-full ${slide.blob} blur-2xl`} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-primary/30" />
              <motion.div
                className="absolute inset-0 m-auto flex h-36 w-36 items-center justify-center rounded-[2rem] bg-primary text-primary-foreground shadow-2xl sm:h-44 sm:w-44"
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Main className="h-20 w-20" />
              </motion.div>
              {slide.icons.slice(1).map((Icon, i) => (
                <motion.span
                  key={i}
                  className={`absolute flex h-16 w-16 items-center justify-center rounded-2xl bg-card text-primary shadow-lg ${SAT_POS[i]}`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Icon className="h-8 w-8" />
                </motion.span>
              ))}
              <motion.div
                className="absolute -left-2 top-4 flex items-center gap-2 rounded-full bg-card px-3 py-2 text-xs font-semibold shadow-lg"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Truck className="h-4 w-4 text-primary" /> Free delivery over 1000 Tk
              </motion.div>
              <motion.div
                className="absolute -right-2 bottom-8 flex items-center gap-2 rounded-full bg-card px-3 py-2 text-xs font-semibold shadow-lg"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Leaf className="h-4 w-4 text-primary" /> Fresh today
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mx-auto flex max-w-xs items-center gap-3">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="rounded-full border bg-card p-2 hover:bg-muted">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex flex-1 items-center gap-2">
            {SLIDES.map((s, i) => (
              <button key={s.id} type="button" onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-primary/20">
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-0 origin-left rounded-full bg-primary"
                    initial={{ scaleX: paused ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: paused ? 0 : 6, ease: 'linear' }}
                  />
                )}
              </button>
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
