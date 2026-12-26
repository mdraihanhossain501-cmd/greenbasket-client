import { ORDER_STATUS } from '@/lib/status';

const ORDER = ['pending', 'confirmed', 'processing', 'out_for_delivery', 'delivered', 'cancelled'];

export default function StatusBars({ title = 'Orders by status', data = [] }) {
  const counts = Object.fromEntries(data.map((d) => [d.status, d.count]));
  const total = ORDER.reduce((s, k) => s + (counts[k] || 0), 0);

  return (
    <section className="rounded-2xl border bg-card p-5">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      {total === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No orders yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {ORDER.map((k) => {
            const n = counts[k] || 0;
            return (
              <li key={k}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{ORDER_STATUS[k].label}</span>
                  <span className="font-semibold">{n}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${k === 'cancelled' ? 'bg-destructive/70' : 'bg-primary'}`} style={{ width: `${(n / total) * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
