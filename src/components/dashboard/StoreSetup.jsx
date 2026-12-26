import { Store } from 'lucide-react';
import StoreForm from '@/components/dashboard/StoreForm';

export default function StoreSetup() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Store className="h-7 w-7" /></span>
      <h2 className="text-2xl font-bold">Set up your store</h2>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">Create your store profile to start adding products and receiving orders.</p>
      <StoreForm submitLabel="Create store" />
    </div>
  );
}
