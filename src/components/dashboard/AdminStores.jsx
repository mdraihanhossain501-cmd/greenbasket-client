'use client';
import Image from 'next/image';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Store } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { formatDate } from '@/lib/format';
import EmptyState from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AdminStores() {
  const qc = useQueryClient();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin-stores'],
    queryFn: async () => (await api.get('/admin/stores')).data,
  });

  const toggle = useMutation({
    mutationFn: ({ id, isActive }) => api.patch(`/admin/stores/${id}/active`, { isActive }).then((r) => r.data),
    onSuccess: (d) => {
      toast.success(d.message);
      qc.invalidateQueries({ queryKey: ['admin-stores'] });
      qc.invalidateQueries({ queryKey: ['stores'] });
      qc.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not update the store')),
  });

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <h2 className="mb-4 text-xl font-semibold">Stores {data ? <span className="text-base font-normal text-muted-foreground">({data.items.length})</span> : null}</h2>
      <p className="mb-4 text-sm text-muted-foreground">A deactivated store and its products disappear from the shop.</p>

      {isLoading ? (
        <div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
      ) : isError ? (
        <EmptyState title="Could not load stores" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      ) : data.items.length === 0 ? (
        <EmptyState icon={Store} title="No stores yet" description="Stores appear here when managers create them." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Store</TableHead>
              <TableHead className="hidden md:table-cell">Manager</TableHead>
              <TableHead>Products</TableHead>
              <TableHead className="hidden sm:table-cell">Created</TableHead>
              <TableHead className="text-right">Active</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.items.map((s) => (
              <TableRow key={s._id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {s.logo ? <Image src={s.logo} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-lg object-cover" /> : <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Store className="h-5 w-5" /></span>}
                    <div className="min-w-0"><p className="truncate font-medium">{s.name}</p><p className="truncate text-xs text-muted-foreground">{s.address}</p></div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell"><p>{s.manager.name}</p><p className="text-xs text-muted-foreground">{s.manager.email}</p></TableCell>
                <TableCell>{s.productCount}</TableCell>
                <TableCell className="hidden sm:table-cell">{formatDate(s.createdAt)}</TableCell>
                <TableCell className="text-right">
                  <Switch checked={s.isActive} disabled={toggle.isPending} aria-label={`${s.isActive ? 'Deactivate' : 'Activate'} ${s.name}`}
                    onCheckedChange={(v) => toggle.mutate({ id: s._id, isActive: v })} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}
