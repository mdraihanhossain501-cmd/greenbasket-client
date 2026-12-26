import Link from 'next/link';
import { SearchX } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16 text-center">
        <div>
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary"><SearchX className="h-10 w-10" /></span>
          <p className="mt-6 font-heading text-7xl font-bold text-primary">404</p>
          <h1 className="mt-2 text-2xl font-bold">This page could not be found</h1>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">The page may have moved or never existed. Let us get you back to something fresh.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild><Link href="/">Go home</Link></Button>
            <Button variant="outline" asChild><Link href="/shop">Browse the shop</Link></Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
