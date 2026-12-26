import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export function useStats(role) {
  return useQuery({
    queryKey: ['stats', role],
    queryFn: async () => (await api.get(`/stats/${role}`)).data,
    staleTime: 30_000,
  });
}

export default useStats;
