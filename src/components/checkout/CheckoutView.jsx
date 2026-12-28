'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Banknote, CreditCard, Loader2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/hooks/useCart';
import { groupByStore, itemProblem } from '@/lib/cart';
import { formatPrice } from '@/lib/format';
import PageLoader from '@/components/shared/PageLoader';
import EmptyState from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
const Err = ({ e }) => (e ? <p className="text-xs text-destructive">{e.message}</p> : null);

export default function CheckoutView() {
  const router = useRouter();
  const qc = useQueryClient();
  const { user } = useAuth();
  const { data, isLoading, isError, error, refetch } = useCart();
  const [redirecting, setRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: typeof user?.phone === 'string' ? user.phone : '',
      address: typeof user?.address === 'string' ? user.address : '',
      note: '',
      paymentMethod: 'cod',
    },
  });
  const method = watch('paymentMethod');

  const mutation = useMutation({
    mutationFn: (v) =>
      api
        .post('/orders/checkout', {
          paymentMethod: v.paymentMethod,
          shipping: { name: v.name, phone: v.phone, address: v.address, note: v.note },
        })
        .then((r) => r.data),
    onSuccess: (res) => {
      if (res.paymentUrl) {
        setRedirecting(true);
        window.location.assign(res.paymentUrl);
        return;
      }
      qc.invalidateQueries({ queryKey: ['cart'] });
      qc.invalidateQueries({ queryKey: ['orders'] });
      qc.invalidateQueries({ queryKey: ['products'] });
      router.push(`/checkout/success?tran=${encodeURIComponent(res.groupId)}`);
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, 'Could not place your order'));
      qc.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  if (isLoading) return <PageLoader label="Preparing checkout..." />;
  if (isError) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState title="Could not load checkout" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      </div>
    );
  }
  if (!data.items.length) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState icon={ShoppingCart} title="Your cart is empty" description="Add some products before checking out."
          action={<Button asChild><Link href="/shop">Go to shop</Link></Button>} />
      </div>
    );
  }
  if (data.items.some((i) => itemProblem(i))) {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState icon={ShoppingCart} title="Some items need attention" description="An item in your cart is out of stock or has a lower stock than your quantity."
          action={<Button asChild><Link href="/cart">Review cart</Link></Button>} />
      </div>
    );
  }

  const groups = groupByStore(data.items, data.delivery);
  const grand = groups.reduce((s, g) => s + g.total, 0);
  const submitting = mutation.isPending || redirecting;

  const radioCard =
    'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition has-[:checked]:border-primary has-[:checked]:bg-primary/5';

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>

      <form onSubmit={handleSubmit((v) => mutation.mutate(v))} noValidate className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 font-heading text-lg font-semibold">Delivery details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="c-name">Full name</Label>
                <Input id="c-name" autoComplete="name" aria-invalid={!!errors.name}
                  {...register('name', { required: 'Full name is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
                <Err e={errors.name} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-phone">Mobile number</Label>
                <Input id="c-phone" type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" aria-invalid={!!errors.phone}
                  {...register('phone', {
                    required: 'Mobile number is required',
                    validate: (v) => PHONE.test(v.replace(/[\s-]/g, '')) || 'Enter a valid Bangladeshi mobile number',
                  })} />
                <Err e={errors.phone} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="c-address">Delivery address</Label>
                <Textarea id="c-address" rows={3} autoComplete="street-address" placeholder="House, road, area, city" aria-invalid={!!errors.address}
                  {...register('address', { required: 'Delivery address is required', minLength: { value: 8, message: 'Please enter the full address' }, maxLength: { value: 200, message: 'Maximum 200 characters' } })} />
                <Err e={errors.address} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="c-note">Note for the store <span className="text-muted-foreground">optional</span></Label>
                <Input id="c-note" placeholder="e.g. Call before delivery" {...register('note', { maxLength: { value: 200, message: 'Maximum 200 characters' } })} />
                <Err e={errors.note} />
              </div>
            </div>
          </section>

          <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 font-heading text-lg font-semibold">Payment method</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={radioCard}>
                <input type="radio" value="cod" className="mt-1 accent-[var(--primary)]" {...register('paymentMethod')} />
                <span>
                  <span className="flex items-center gap-2 font-semibold"><Banknote className="h-4 w-4 text-primary" /> Cash on delivery</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">Pay in cash when your order arrives.</span>
                </span>
              </label>
              <label className={radioCard}>
                <input type="radio" value="online" className="mt-1 accent-[var(--primary)]" {...register('paymentMethod')} />
                <span>
                  <span className="flex items-center gap-2 font-semibold"><CreditCard className="h-4 w-4 text-primary" /> Pay online</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">Cards, bKash, Nagad and more via SSLCommerz.</span>
                </span>
              </label>
            </div>
          </section>
        </div>

        <aside className="rounded-3xl border bg-card p-5 shadow-md lg:sticky lg:top-24">
          <h2 className="font-heading text-lg font-semibold">Order summary</h2>
          <div className="mt-4 space-y-4">
            {groups.map((g) => (
              <div key={g.store._id} className="text-sm">
                <p className="mb-1 font-semibold">{g.store.name}</p>
                {g.items.map((it) => (
                  <div key={it.product._id} className="flex justify-between gap-3 text-muted-foreground">
                    <span className="truncate">{it.quantity} × {it.product.name}</span>
                    <span className="shrink-0">{formatPrice(it.product.finalPrice * it.quantity)}</span>
                  </div>
                ))}
                <div className="mt-1 flex justify-between text-muted-foreground">
                  <span>Delivery</span><span>{g.deliveryCharge === 0 ? 'Free' : formatPrice(g.deliveryCharge)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t pt-3 text-base font-bold">
            <span>Total</span><span className="text-primary">{formatPrice(grand)}</span>
          </div>
          {groups.length > 1 && (
            <p className="mt-3 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">You will receive {groups.length} separate orders, one per store.</p>
          )}
          <Button type="submit" size="lg" className="mt-4 w-full" disabled={submitting}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {redirecting ? 'Redirecting to payment...' : method === 'online' ? 'Pay online' : 'Place order'}
          </Button>
          <Button variant="ghost" asChild className="mt-1 w-full"><Link href="/cart">Back to cart</Link></Button>
        </aside>
      </form>
    </div>
  );
}
