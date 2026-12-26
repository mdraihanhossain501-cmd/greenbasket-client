'use client';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

// Temporary version: the real cart arrives in the next batch of steps
export function useAddToCart() {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  return (product, quantity = 1) => {
    if (!user) {
      toast.info('Please log in to add items to your cart');
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (user.role !== 'customer') {
      toast.info('Only customer accounts can shop');
      return;
    }
    toast.info('The cart arrives in the next batch of steps');
  };
}

export default useAddToCart;
