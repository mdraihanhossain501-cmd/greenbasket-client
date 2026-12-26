export const ORDER_STEPS = ['pending', 'confirmed', 'processing', 'out_for_delivery', 'delivered'];

export const ORDER_STATUS = {
  pending: { label: 'Pending', className: 'bg-amber-100 text-amber-800' },
  confirmed: { label: 'Confirmed', className: 'bg-sky-100 text-sky-800' },
  processing: { label: 'Processing', className: 'bg-indigo-100 text-indigo-800' },
  out_for_delivery: { label: 'Out for delivery', className: 'bg-violet-100 text-violet-800' },
  delivered: { label: 'Delivered', className: 'bg-emerald-100 text-emerald-800' },
  cancelled: { label: 'Cancelled', className: 'bg-destructive/10 text-destructive' },
};

// the next step a store can take from each status
export const NEXT_ACTIONS = {
  pending: { to: 'confirmed', label: 'Confirm order' },
  confirmed: { to: 'processing', label: 'Start processing' },
  processing: { to: 'out_for_delivery', label: 'Out for delivery' },
  out_for_delivery: { to: 'delivered', label: 'Mark delivered' },
};

export const canStoreCancel = (status) => status === 'pending' || status === 'confirmed';

export const canCustomerCancel = (o) => o.status === 'pending' && !(o.paymentMethod === 'online' && o.paymentStatus === 'paid');

export function paymentInfo(o) {
  if (o.paymentStatus === 'paid') {
    return { label: o.paymentMethod === 'cod' ? 'Paid (cash)' : 'Paid online', className: 'bg-emerald-100 text-emerald-800' };
  }
  if (o.status === 'cancelled') return { label: 'Not paid', className: 'bg-muted text-muted-foreground' };
  if (o.paymentMethod === 'cod') return { label: 'Cash on delivery', className: 'bg-amber-100 text-amber-800' };
  return { label: 'Awaiting payment', className: 'bg-amber-100 text-amber-800' };
}
