import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await api.get('/categories')).data,
    staleTime: 5 * 60_000,
  });
}

export function useStores() {
  return useQuery({
    queryKey: ['stores'],
    queryFn: async () => (await api.get('/stores')).data,
    staleTime: 5 * 60_000,
  });
}
