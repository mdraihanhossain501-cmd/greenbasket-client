export const formatPrice = (n) => `৳${Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

export const finalPrice = (p) => (p.discountPrice > 0 && p.discountPrice < p.price ? p.discountPrice : p.price);

export const discountPercent = (p) =>
  p.discountPercent ?? (p.discountPrice > 0 && p.discountPrice < p.price ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0);

export const stockStatus = (p) => {
  if (p.stock <= 0) return { key: 'out', label: 'Out of stock', className: 'bg-destructive/10 text-destructive' };
  if (p.stock <= (p.lowStockAt ?? 10)) return { key: 'low', label: `Only ${p.stock} left`, className: 'bg-amber-100 text-amber-800' };
  return { key: 'in', label: 'In stock', className: 'bg-emerald-100 text-emerald-800' };
};

export const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatDateTime = (d) =>
  new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
