'use client';
import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Banknote, CreditCard, Landmark, Receipt } from 'lucide-react';
import api, { getErrorMessage } from '@/lib/api';
import { formatDateTime, formatPrice } from '@/lib/format';
import StatCard from '@/components/dashboard/StatCard';
import EmptyState from '@/components/shared/EmptyState';
import Pagination from '@/components/shared/Pagination';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AdminTransactions() {
  const [page, setPage] = useState(1);
  const [method, setMethod] = useState('all');

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['admin-transactions', page, method],
    queryFn: async () => (await api.get('/admin/transactions', { params: { page, limit: 10, method: method === 'all' ? undefined : method } })).data,
    placeholderData: keepPreviousData,
  });

  return (
    <div className="space-y-6">
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Landmark} label="Total collected" value={formatPrice(data.summary.total)} />
          <StatCard icon={Receipt} label="Transactions" value={data.summary.count} />
          <StatCard icon={CreditCard} label="Paid online" value={formatPrice(data.summary.online.total)} hint={`${data.summary.online.count} payments`} />
          <StatCard icon={Banknote} label="Cash on delivery" value={formatPrice(data.summary.cod.total)} hint={`${data.summary.cod.count} payments`} />
        </div>
      )}

      <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Payments</h2>
          <Select value={method} onValueChange={(v) => { setMethod(v); setPage(1); }}>
            <SelectTrigger className="w-44" aria-label="Filter by method"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All methods</SelectItem>
              <SelectItem value="online">Online (SSLCommerz)</SelectItem>
              <SelectItem value="cod">Cash on delivery</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
        ) : isError ? (
          <EmptyState title="Could not load transactions" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
        ) : data.items.length === 0 ? (
          <EmptyState icon={Landmark} title="No payments yet" description="Completed payments will appear here." />
        ) : (
          <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead className="hidden md:table-cell">Customer</TableHead>
                  <TableHead className="hidden sm:table-cell">Store</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.items.map((t) => (
                  <TableRow key={t._id}>
                    <TableCell><p className="font-medium">{t.orderNo}</p><p className="text-xs text-muted-foreground">{t.paidAt ? formatDateTime(t.paidAt) : ''}</p></TableCell>
                    <TableCell className="hidden md:table-cell">{t.customer?.name}</TableCell>
                    <TableCell className="hidden sm:table-cell">{t.store?.name}</TableCell>
                    <TableCell>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${t.paymentMethod === 'online' ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-800'}`}>
                        {t.paymentMethod === 'online' ? 'Online' : 'Cash'}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right font-semibold">{formatPrice(t.total)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination page={data.page} pages={data.pages} onChange={setPage} />
          </div>
        )}
      </section>
    </div>
  );
}
