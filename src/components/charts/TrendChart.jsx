'use client';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatPrice } from '@/lib/format';

const compact = (v) => (v >= 1000 ? `${(v / 1000).toFixed(1).replace(/\.0$/, '')}k` : v);
const tick = { fontSize: 12, fill: 'var(--muted-foreground)' };
const tooltipStyle = { borderRadius: 12, border: '1px solid var(--border)', background: 'var(--card)', fontSize: 12 };

export default function TrendChart({ title, description, data, dataKey, name, money = false, kind = 'bar' }) {
  const fmt = (v) => (money ? formatPrice(v) : v);
  const margin = { top: 8, right: 8, left: 0, bottom: 0 };

  return (
    <section className="rounded-2xl border bg-card p-5">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}

      <div className="mt-4 h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          {kind === 'bar' ? (
            <BarChart data={data} margin={margin}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tick={tick} />
              <YAxis width={money ? 44 : 32} allowDecimals={false} tickLine={false} axisLine={false} tick={tick} tickFormatter={money ? compact : undefined} />
              <Tooltip cursor={{ fill: 'var(--muted)', opacity: 0.5 }} formatter={(v) => [fmt(v), name]} contentStyle={tooltipStyle} />
              <Bar dataKey={dataKey} fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          ) : (
            <LineChart data={data} margin={margin}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tick={tick} />
              <YAxis width={money ? 44 : 32} allowDecimals={false} tickLine={false} axisLine={false} tick={tick} tickFormatter={money ? compact : undefined} />
              <Tooltip cursor={{ stroke: 'var(--border)' }} formatter={(v) => [fmt(v), name]} contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey={dataKey} stroke="var(--primary)" strokeWidth={2} dot={{ r: 4, fill: 'var(--card)', stroke: 'var(--primary)', strokeWidth: 2 }} activeDot={{ r: 5 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* the same numbers as a table, for screen readers */}
      <table className="sr-only">
        <caption>{title}</caption>
        <thead><tr><th>Month</th><th>{name}</th></tr></thead>
        <tbody>{data.map((d) => <tr key={d.label}><td>{d.label}</td><td>{fmt(d[dataKey])}</td></tr>)}</tbody>
      </table>
    </section>
  );
}
