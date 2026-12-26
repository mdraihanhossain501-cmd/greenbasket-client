'use client';
import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ClipboardList, Search } from 'lucide-react';
import api, { getErrorMessage } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';
import { formatDateTime, formatPrice } from '@/lib/format';
import { ORDER_STATUS } from '@/lib/status';
import { PaymentBadge, StatusBadge } from '@/components/orders/StatusBadge';
import OrderDetailsDialog from '@/components/orders/OrderDetailsDialog';
import EmptyState from '@/components/shared/EmptyState';
import Pagination from '@/components/shared/Pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AdminOrders() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const q = useDebounce(search, 400);
  const [selected, setSelected] = useState(null);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['admin-orders', page, status, q],
    queryFn: async () => (await api.get('/admin/orders', { params: { page, limit: 10, status: status === 'all' ? undefined : status, q } })).data,
    placeholderData: keepPreviousData,
  });

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">All orders {data ? <span className="text-base font-normal text-muted-foreground">({data.total})</span> : null}</h2>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search order number" className="w-56 pl-9" aria-label="Search orders" />
          </div>
          <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
            <SelectTrigger className="w-44" aria-label="Filter by status"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {Object.entries(ORDER_STATUS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
      ) : isError ? (
        <EmptyState title="Could not load orders" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      ) : data.items.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No orders found" description="Try a different search or status." />
      ) : (
        <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead className="hidden md:table-cell">Customer → Store</TableHead>
                <TableHead>Total</TableHead>
                <TableHead className="hidden sm:table-cell">Payment</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.items.map((o) => (
                <TableRow key={o._id}>
                  <TableCell>
                    <button className="text-left font-medium hover:text-primary" onClick={() => setSelected(o)}>{o.orderNo}</button>
                    <p className="text-xs text-muted-foreground">{formatDateTime(o.createdAt)}</p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell"><p>{o.customer?.name}</p><p className="text-xs text-muted-foreground">{o.store?.name}</p></TableCell>
                  <TableCell className="whitespace-nowrap font-semibold">{formatPrice(o.total)}</TableCell>
                  <TableCell className="hidden sm:table-cell"><PaymentBadge order={o} /></TableCell>
                  <TableCell><StatusBadge status={o.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </div>
      )}

      <OrderDetailsDialog order={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
