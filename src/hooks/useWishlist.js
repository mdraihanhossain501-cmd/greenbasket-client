'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export function useWishlist() {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const qc = useQueryClient();
  const isCustomer = user?.role === 'customer';

  const query = useQuery({
    queryKey: ['wishlist'],
    enabled: isCustomer,
    queryFn: async () => (await api.get('/wishlist')).data,
    staleTime: 30_000,
  });
  const ids = new Set(query.data?.ids || []);

  const mutation = useMutation({
    mutationFn: ({ id, saved }) => (saved ? api.delete(`/wishlist/${id}`) : api.post(`/wishlist/${id}`)),
    onSuccess: (_res, { saved }) => {
      qc.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success(saved ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not update your wishlist')),
  });

  const toggle = (id, saved) => {
    if (!user) {
      toast.info('Please log in to save products');
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!isCustomer) {
      toast.info('Only customer accounts have a wishlist');
      return;
    }
    mutation.mutate({ id, saved });
  };

  return { query, isSaved: (id) => ids.has(String(id)), toggle, pending: mutation.isPending };
}

export default useWishlist;
