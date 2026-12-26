'use client';
import { useMyStore } from '@/hooks/useMyStore';
import StoreForm from '@/components/dashboard/StoreForm';

export default function StoreSettings() {
  const { data: store } = useMyStore();
  if (!store) return null;
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">Store settings</h2>
      <StoreForm key={store._id + store.updatedAt} store={store} submitLabel="Save changes" />
    </section>
  );
}
