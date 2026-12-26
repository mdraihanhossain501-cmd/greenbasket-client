'use client';
import Image from 'next/image';
import { formatDateTime, formatPrice } from '@/lib/format';
import { ORDER_STATUS } from '@/lib/status';
import { PaymentBadge, StatusBadge } from '@/components/orders/StatusBadge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function OrderDetailsDialog({ order, onClose, actions }) {
  return (
    <Dialog open={!!order} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        {order && (
          <>
            <DialogHeader>
              <DialogTitle>Order {order.orderNo}</DialogTitle>
              <DialogDescription>
                Placed {formatDateTime(order.createdAt)}{order.store?.name ? ` · ${order.store.name}` : ''}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap gap-2">
              <StatusBadge status={order.status} />
              <PaymentBadge order={order} />
            </div>

            <ul className="divide-y rounded-xl border">
              {order.items.map((it) => (
                <li key={it.product} className="flex items-center gap-3 p-3">
                  <Image src={it.image} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{it.name}</p>
                    <p className="text-xs text-muted-foreground">{it.quantity} × {formatPrice(it.price)} · {it.unit}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatPrice(it.price * it.quantity)}</p>
                </li>
              ))}
            </ul>

            <dl className="space-y-1 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{order.deliveryCharge === 0 ? 'Free' : formatPrice(order.deliveryCharge)}</dd></div>
              <div className="flex justify-between border-t pt-2 text-base font-bold"><dt>Total</dt><dd className="text-primary">{formatPrice(order.total)}</dd></div>
            </dl>

            <div className="rounded-xl bg-muted/60 p-3 text-sm">
              <p className="font-semibold">Delivery to</p>
              <p>{order.shipping.name} · {order.shipping.phone}</p>
              <p className="text-muted-foreground">{order.shipping.address}</p>
              {order.shipping.note && <p className="mt-1 text-xs italic text-muted-foreground">Note: {order.shipping.note}</p>}
              {order.customer?.email && <p className="mt-1 text-xs text-muted-foreground">{order.customer.email}</p>}
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold">Progress</p>
              <ol className="space-y-2 border-l-2 border-primary/30 pl-4">
                {order.history.map((h, i) => (
                  <li key={i} className="relative text-sm">
                    <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                    <p className="font-medium">{ORDER_STATUS[h.status]?.label || h.status}{h.note ? ` · ${h.note}` : ''}</p>
                    <p className="text-xs text-muted-foreground">{formatDateTime(h.at)}</p>
                  </li>
                ))}
              </ol>
            </div>

            {actions}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
