'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Minus, Plus, ShoppingCart, Store, Trash2, Truck } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { useCart } from '@/hooks/useCart';
import { groupByStore, itemProblem, maxFor } from '@/lib/cart';
import { formatPrice } from '@/lib/format';
import EmptyState from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function CartView() {
  const qc = useQueryClient();
  const { data, isLoading, isError, error, refetch } = useCart();

  const refresh = () => qc.invalidateQueries({ queryKey: ['cart'] });
  const onError = (err) => {
    toast.error(getErrorMessage(err, 'Could not update the cart'));
    refresh();
  };

  const update = useMutation({
    mutationFn: ({ id, quantity }) => api.patch(`/cart/${id}`, { quantity }),
    onSuccess: refresh,
    onError,
  });
  const remove = useMutation({
    mutationFn: (id) => api.delete(`/cart/${id}`),
    onSuccess: () => { refresh(); toast.success('Item removed'); },
    onError,
  });
  const clear = useMutation({
    mutationFn: () => api.delete('/cart'),
    onSuccess: () => { refresh(); toast.success('Cart cleared'); },
    onError,
  });
  const busy = update.isPending || remove.isPending || clear.isPending;

  if (isLoading) {
    return (
      <div className="container mx-auto grid gap-8 px-4 py-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-2xl" />)}</div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }
  if (isError) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState title="Could not load your cart" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      </div>
    );
  }

  const items = data.items;
  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Add some fresh groceries and they will show up here."
          action={<Button asChild><Link href="/shop">Start shopping</Link></Button>}
        />
      </div>
    );
  }

  const groups = groupByStore(items, data.delivery);
  const grand = groups.reduce((s, g) => s + g.total, 0);
  const subtotal = groups.reduce((s, g) => s + g.subtotal, 0);
  const delivery = groups.reduce((s, g) => s + g.deliveryCharge, 0);
  const hasProblem = items.some((i) => itemProblem(i));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">Your cart</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "items"} from {groups.length} {groups.length === 1 ? "store" : "stores"}
          </p>
        </div>
        <Button variant="ghost" size="sm" disabled={busy} onClick={() => clear.mutate()} className="text-destructive hover:text-destructive">
          <Trash2 className="mr-1.5 h-4 w-4" /> Clear cart
        </Button>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {groups.map((g) => (
            <section key={g.store._id} className="overflow-hidden rounded-3xl border bg-card shadow-sm">
              <header className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/50 px-4 py-3">
                <p className="flex items-center gap-2 font-semibold"><Store className="h-4 w-4 text-primary" /> {g.store.name}</p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Truck className="h-3.5 w-3.5" />
                  {g.deliveryCharge === 0 ? 'Free delivery' : `Add ${formatPrice(g.toFree)} more for free delivery`}
                </p>
              </header>

              <ul className="divide-y">
                {g.items.map((it) => {
                  const p = it.product;
                  const problem = itemProblem(it);
                  return (
                    <li key={p._id} className="flex gap-3 p-4">
                      <Link href={`/shop/${p._id}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link href={`/shop/${p._id}`} className="line-clamp-2 font-medium hover:text-primary">{p.name}</Link>
                        <p className="text-xs text-muted-foreground">{p.unit} · {formatPrice(p.finalPrice)} each</p>
                        {problem && <p className="mt-1 text-xs font-medium text-destructive">{problem}</p>}

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center rounded-lg border">
                            <Button variant="ghost" size="icon" className="h-8 w-8" disabled={busy || it.quantity <= 1}
                              onClick={() => update.mutate({ id: p._id, quantity: it.quantity - 1 })} aria-label="Decrease quantity">
                              <Minus className="h-3.5 w-3.5" />
                            </Button>
                            <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{it.quantity}</span>
                            <Button variant="ghost" size="icon" className="h-8 w-8" disabled={busy || it.quantity >= maxFor(p)}
                              onClick={() => update.mutate({ id: p._id, quantity: it.quantity + 1 })} aria-label="Increase quantity">
                              <Plus className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-primary">{formatPrice(p.finalPrice * it.quantity)}</span>
                            <Button variant="ghost" size="icon" className="h-8 w-8" disabled={busy} onClick={() => remove.mutate(p._id)} aria-label={`Remove ${p.name}`}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <aside className="rounded-3xl border bg-card p-5 shadow-md lg:sticky lg:top-24">
          <h2 className="font-heading text-lg font-semibold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Delivery ({groups.length} store{groups.length > 1 ? 's' : ''})</dt><dd>{delivery === 0 ? 'Free' : formatPrice(delivery)}</dd></div>
            <div className="flex justify-between border-t pt-3 text-base font-bold"><dt>Total</dt><dd className="text-primary">{formatPrice(grand)}</dd></div>
          </dl>
          {groups.length > 1 && (
            <p className="mt-3 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
              Your items come from {groups.length} stores, so they will be delivered as {groups.length} separate orders.
            </p>
          )}
          {hasProblem && <p className="mt-3 text-xs font-medium text-destructive">Fix the highlighted items to continue.</p>}
          <Button asChild={!hasProblem} size="lg" className="mt-4 w-full" disabled={hasProblem || busy}>
            {hasProblem ? <span>Proceed to checkout</span> : <Link href="/checkout">Proceed to checkout</Link>}
          </Button>
          <Button variant="ghost" asChild className="mt-1 w-full"><Link href="/shop">Continue shopping</Link></Button>
        </aside>
      </div>
    </div>
  );
}
