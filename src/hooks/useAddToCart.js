'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export function useAddToCart() {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, quantity }) => api.post('/cart', { productId: id, quantity }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart', { action: { label: 'View cart', onClick: () => router.push('/cart') } });
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not add to cart')),
  });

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
    mutation.mutate({ id: product._id, quantity });
  };
}

export default useAddToCart;
