'use client';
import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ClipboardList } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { formatDateTime, formatPrice } from '@/lib/format';
import { NEXT_ACTIONS, ORDER_STATUS, canStoreCancel } from '@/lib/status';
import { PaymentBadge, StatusBadge } from '@/components/orders/StatusBadge';
import OrderDetailsDialog from '@/components/orders/OrderDetailsDialog';
import EmptyState from '@/components/shared/EmptyState';
import Pagination from '@/components/shared/Pagination';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function ManagerOrders() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState(null);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['manager-orders', page, status],
    queryFn: async () => (await api.get('/manager/orders', { params: { page, limit: 8, status: status === 'all' ? undefined : status } })).data,
    placeholderData: keepPreviousData,
  });

  const change = useMutation({
    mutationFn: ({ id, status: next }) => api.patch(`/manager/orders/${id}/status`, { status: next }).then((r) => r.data.order),
    onSuccess: (order) => {
      toast.success(`Order marked ${ORDER_STATUS[order.status].label.toLowerCase()}`);
      setSelected((cur) => (cur && cur._id === order._id ? { ...cur, ...order, customer: cur.customer, store: cur.store } : cur));
      qc.invalidateQueries({ queryKey: ['manager-orders'] });
      qc.invalidateQueries({ queryKey: ['products'] });
      qc.invalidateQueries({ queryKey: ['manager-products'] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, 'Could not update the order'));
      qc.invalidateQueries({ queryKey: ['manager-orders'] });
    },
  });

  const actionButtons = (o, size = 'sm') => {
    const next = NEXT_ACTIONS[o.status];
    if (!next && !canStoreCancel(o.status)) return null;
    return (
      <div className="flex flex-wrap gap-2">
        {next && <Button size={size} disabled={change.isPending} onClick={() => change.mutate({ id: o._id, status: next.to })}>{next.label}</Button>}
        {canStoreCancel(o.status) && (
          <Button size={size} variant="outline" className="text-destructive hover:text-destructive" disabled={change.isPending}
            onClick={() => change.mutate({ id: o._id, status: 'cancelled' })}>Cancel</Button>
        )}
      </div>
    );
  };

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Orders {data ? <span className="text-base font-normal text-muted-foreground">({data.total})</span> : null}</h2>
        <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
          <SelectTrigger className="w-48" aria-label="Filter by status"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All orders</SelectItem>
            {Object.entries(ORDER_STATUS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
      ) : isError ? (
        <EmptyState title="Could not load orders" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      ) : data.items.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No orders yet" description="Orders from customers will appear here." />
      ) : (
        <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead className="hidden md:table-cell">Customer</TableHead>
                <TableHead>Total</TableHead>
                <TableHead className="hidden sm:table-cell">Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.items.map((o) => (
                <TableRow key={o._id}>
                  <TableCell>
                    <button className="text-left font-medium hover:text-primary" onClick={() => setSelected(o)}>{o.orderNo}</button>
                    <p className="text-xs text-muted-foreground">{formatDateTime(o.createdAt)}</p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <p>{o.customer?.name || o.shipping.name}</p>
                    <p className="text-xs text-muted-foreground">{o.shipping.phone}</p>
                  </TableCell>
                  <TableCell className="whitespace-nowrap font-semibold">{formatPrice(o.total)}</TableCell>
                  <TableCell className="hidden sm:table-cell"><PaymentBadge order={o} /></TableCell>
                  <TableCell><StatusBadge status={o.status} /></TableCell>
                  <TableCell className="text-right">
                    <div className="flex flex-wrap justify-end gap-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelected(o)}>Details</Button>
                      {actionButtons(o)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </div>
      )}

      <OrderDetailsDialog order={selected} onClose={() => setSelected(null)} actions={selected && actionButtons(selected, 'default')} />
    </section>
  );
}
