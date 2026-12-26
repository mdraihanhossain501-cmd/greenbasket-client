'use client';
import { useRouter } from 'next/navigation';
import ProductForm from '@/components/dashboard/ProductForm';

export default function AddProductSection() {
  const router = useRouter();
  return (
    <div className="max-w-3xl rounded-2xl border bg-card p-6 shadow-sm">
      <ProductForm submitLabel="Add product" onSuccess={() => router.push('/dashboard/manager/my-store')} />
    </div>
  );
}
