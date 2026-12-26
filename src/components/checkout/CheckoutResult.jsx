'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Ban, CheckCircle2, XCircle } from 'lucide-react';
import api from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { paymentInfo } from '@/lib/status';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const REASONS = {
  expired: 'The payment window ran out before the payment arrived, so the order was released.',
  verify: 'We could not confirm your payment right now. If money was deducted, please contact support with the reference below.',
  invalid: 'We could not verify this payment, so the order was cancelled. You have not been charged for it.',
};

export default function CheckoutResult({ kind }) {
  const params = useSearchParams();
  const tran = params.get('tran');
  const reason = params.get('reason');
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['order-group', tran],
    enabled: kind === 'success' && !!tran,
    queryFn: async () => (await api.get(`/orders/group/${encodeURIComponent(tran)}`)).data,
  });

  useEffect(() => {
    qc.invalidateQueries({ queryKey: ['cart'] });
    qc.invalidateQueries({ queryKey: ['orders'] });
    qc.invalidateQueries({ queryKey: ['products'] });
  }, [qc]);

  const view = {
    success: { Icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-100', title: 'Order placed successfully!', text: 'Thank you for shopping with GreenBasket. The stores have received your order.' },
    fail: { Icon: XCircle, color: 'text-destructive bg-destructive/10', title: 'Payment failed', text: REASONS[reason] || 'Your payment did not go through, and no order was placed. Your cart is still saved, so you can try again.' },
    cancel: { Icon: Ban, color: 'text-amber-700 bg-amber-100', title: 'Payment cancelled', text: 'You cancelled the payment, so no order was placed. Your cart is still saved.' },
  }[kind];

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 text-center">
      <span className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${view.color}`}>
        <view.Icon className="h-10 w-10" />
      </span>
      <h1 className="mt-5 text-3xl font-bold">{view.title}</h1>
      <p className="mx-auto mt-2 max-w-md text-muted-foreground">{view.text}</p>
      {kind !== 'success' && tran && <p className="mt-2 text-xs text-muted-foreground">Reference: {tran}</p>}

      {kind === 'success' && (
        <div className="mt-8 space-y-3 text-left">
          {isLoading && <Skeleton className="h-24 w-full rounded-2xl" />}
          {data?.orders.map((o) => {
            const pay = paymentInfo(o);
            return (
              <div key={o._id} className="rounded-2xl border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{o.store?.name}</p>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${pay.className}`}>{pay.label}</span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">Order {o.orderNo} · {o.items.length} item{o.items.length > 1 ? 's' : ''}</p>
                <p className="mt-2 text-right font-bold text-primary">{formatPrice(o.total)}</p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {kind === 'success' ? (
          <>
            <Button asChild><Link href="/dashboard/customer/orders">View my orders</Link></Button>
            <Button variant="outline" asChild><Link href="/shop">Continue shopping</Link></Button>
          </>
        ) : (
          <>
            <Button asChild><Link href="/cart">Back to cart</Link></Button>
            <Button variant="outline" asChild><Link href="/shop">Continue shopping</Link></Button>
          </>
        )}
      </div>
    </div>
  );
}
