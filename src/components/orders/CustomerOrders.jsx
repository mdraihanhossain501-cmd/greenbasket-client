'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Package } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { formatDateTime, formatPrice } from '@/lib/format';
import { ORDER_STATUS, canCustomerCancel } from '@/lib/status';
import { PaymentBadge, StatusBadge } from '@/components/orders/StatusBadge';
import OrderDetailsDialog from '@/components/orders/OrderDetailsDialog';
import EmptyState from '@/components/shared/EmptyState';
import Pagination from '@/components/shared/Pagination';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CustomerOrders() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState(null);
  const [cancelling, setCancelling] = useState(null);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['orders', page, status],
    queryFn: async () => (await api.get('/orders', { params: { page, limit: 6, status: status === 'all' ? undefined : status } })).data,
    placeholderData: keepPreviousData,
  });

  const cancel = useMutation({
    mutationFn: (id) => api.patch(`/orders/${id}/cancel`),
    onSuccess: () => {
      toast.success('Order cancelled');
      setCancelling(null);
      setSelected(null);
      qc.invalidateQueries({ queryKey: ['orders'] });
      qc.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not cancel the order')),
  });

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{data ? `${data.total} order${data.total === 1 ? '' : 's'}` : 'Loading orders...'}</p>
        <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
          <SelectTrigger className="w-48" aria-label="Filter by status"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All orders</SelectItem>
            {Object.entries(ORDER_STATUS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}</div>
      ) : isError ? (
        <EmptyState title="Could not load your orders" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      ) : data.items.length === 0 ? (
        <EmptyState icon={Package} title={status === 'all' ? 'No orders yet' : 'No orders with this status'}
          description={status === 'all' ? 'When you place an order it will show up here.' : 'Try another status filter.'}
          action={status === 'all' && <Button asChild><Link href="/shop">Start shopping</Link></Button>} />
      ) : (
        <>
          <ul className={`space-y-3 transition-opacity ${isFetching ? 'opacity-60' : ''}`}>
            {data.items.map((o) => (
              <li key={o._id} className="rounded-2xl border bg-card p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{o.store?.name}</p>
                    <p className="text-xs text-muted-foreground">Order {o.orderNo} · {formatDateTime(o.createdAt)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2"><StatusBadge status={o.status} /><PaymentBadge order={o} /></div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex -space-x-2">
                    {o.items.slice(0, 4).map((it) => (
                      <Image key={it.product} src={it.image} alt={it.name} width={36} height={36} className="h-9 w-9 rounded-full border-2 border-card object-cover" />
                    ))}
                    {o.items.length > 4 && (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-card bg-muted text-xs font-medium">+{o.items.length - 4}</span>
                    )}
                  </div>
                  <p className="text-lg font-bold text-primary">{formatPrice(o.total)}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => setSelected(o)}>View details</Button>
                  {canCustomerCancel(o) && (
                    <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setCancelling(o)}>Cancel order</Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </>
      )}

      <OrderDetailsDialog order={selected} onClose={() => setSelected(null)} />

      <Dialog open={!!cancelling} onOpenChange={(o) => !o && setCancelling(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel this order?</DialogTitle>
            <DialogDescription>Order {cancelling?.orderNo} will be cancelled and the items go back to the store.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelling(null)}>Keep order</Button>
            <Button variant="destructive" disabled={cancel.isPending} onClick={() => cancel.mutate(cancelling._id)}>
              {cancel.isPending ? 'Cancelling...' : 'Cancel order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
