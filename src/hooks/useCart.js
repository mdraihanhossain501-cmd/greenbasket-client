import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export function useCart() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['cart'],
    enabled: user?.role === 'customer',
    queryFn: async () => (await api.get('/cart')).data,
    staleTime: 30_000,
  });
}

export default useCart;
