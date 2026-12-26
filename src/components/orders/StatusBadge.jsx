import { ORDER_STATUS, paymentInfo } from '@/lib/status';

export function StatusBadge({ status }) {
  const s = ORDER_STATUS[status] || ORDER_STATUS.pending;
  return <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${s.className}`}>{s.label}</span>;
}

export function PaymentBadge({ order }) {
  const p = paymentInfo(order);
  return <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${p.className}`}>{p.label}</span>;
}
