'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 text-center">
      <div>
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 text-destructive"><TriangleAlert className="h-10 w-10" /></span>
        <h1 className="mt-6 text-3xl font-bold">Something went wrong</h1>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">An unexpected error happened on our side. You can try again, or head back to the home page.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={() => reset()}>Try again</Button>
          <Button variant="outline" asChild><Link href="/">Go home</Link></Button>
        </div>
      </div>
    </div>
  );
}
