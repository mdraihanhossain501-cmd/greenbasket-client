import Link from 'next/link';
import Reveal from '@/components/shared/Reveal';

export default function CtaBanner() {
  return (
    <section className="container mx-auto px-4 pb-14 pt-4">
      <Reveal y={20}>
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready for fresher groceries?</h2>
          <p className="mx-auto mt-2 max-w-xl text-primary-foreground/85">Create a free account and get your first basket on its way today.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/shop" className="inline-flex h-11 items-center rounded-full bg-white px-7 text-sm font-semibold text-primary transition hover:bg-white/90">Start shopping</Link>
            <Link href="/register" className="inline-flex h-11 items-center rounded-full border border-white/60 px-7 text-sm font-semibold transition hover:bg-white/10">Create an account</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
