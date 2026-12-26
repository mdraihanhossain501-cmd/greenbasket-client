export const MAX_QTY = 20;

export const maxFor = (product) => Math.max(Math.min(product.stock, MAX_QTY), 0);

export function itemProblem(item) {
  const p = item.product;
  if (p.stock <= 0) return 'Out of stock. Remove it to continue';
  if (item.quantity > p.stock) return `Only ${p.stock} left. Reduce the quantity`;
  return '';
}

export const cartCount = (data) => (data?.items || []).reduce((sum, i) => sum + i.quantity, 0);

// one group per store, with its own delivery charge
export function groupByStore(items = [], delivery = { charge: 60, freeAbove: 1000 }) {
  const map = new Map();
  for (const it of items) {
    const store = it.product.store;
    if (!map.has(store._id)) map.set(store._id, { store, items: [], subtotal: 0 });
    const g = map.get(store._id);
    g.items.push(it);
    g.subtotal += it.product.finalPrice * it.quantity;
  }
  return [...map.values()].map((g) => {
    const deliveryCharge = g.subtotal >= delivery.freeAbove ? 0 : delivery.charge;
    return {
      ...g,
      deliveryCharge,
      total: g.subtotal + deliveryCharge,
      toFree: Math.max(delivery.freeAbove - g.subtotal, 0),
    };
  });
}
