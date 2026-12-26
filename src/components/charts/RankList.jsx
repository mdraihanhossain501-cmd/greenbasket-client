import { formatPrice } from '@/lib/format';

// top-N list with proportional bars. valueKey is shown as money unless money={false}
export default function RankList({ title, items = [], valueKey = 'sales', money = true, empty = 'Nothing to show yet.', subKey, subLabel }) {
  const max = Math.max(...items.map((i) => i[valueKey]), 1);

  return (
    <section className="rounded-2xl border bg-card p-5">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      {items.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ol className="mt-4 space-y-3">
          {items.map((it, idx) => (
            <li key={it.name}>
              <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate"><span className="mr-2 text-muted-foreground">{idx + 1}.</span>{it.name}</span>
                <span className="shrink-0 font-semibold">{money ? formatPrice(it[valueKey]) : it[valueKey]}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(it[valueKey] / max) * 100}%` }} />
              </div>
              {subKey && <p className="mt-0.5 text-xs text-muted-foreground">{it[subKey]} {subLabel}</p>}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
