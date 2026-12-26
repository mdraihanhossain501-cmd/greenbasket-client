import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export function useMyStore() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['my-store'],
    enabled: user?.role === 'manager',
    queryFn: async () => (await api.get('/manager/store')).data.store,
  });
}
