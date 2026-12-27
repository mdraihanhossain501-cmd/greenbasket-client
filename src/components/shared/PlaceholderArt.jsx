import { ShoppingBasket } from 'lucide-react';

const TINTS = [
  'from-emerald-100 to-emerald-200',
  'from-amber-100 to-amber-200',
  'from-rose-100 to-rose-200',
  'from-sky-100 to-sky-200',
  'from-violet-100 to-violet-200',
  'from-orange-100 to-orange-200',
  'from-lime-100 to-lime-200',
  'from-teal-100 to-teal-200',
];

const hash = (s = '') => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

export const isPlaceholderImage = (url = '') => url.includes('placehold.co');

export default function PlaceholderArt({ product }) {
  const key = product.category?.slug || product.category?.name || product.name || '';
  const tint = TINTS[hash(key) % TINTS.length];

  return (
    <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br ${tint}`}>
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/40" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/30" />
      {product.category?.icon ? (
        <span className="relative text-6xl drop-shadow-sm transition-transform duration-300 group-hover:scale-110">{product.category.icon}</span>
      ) : (
        <ShoppingBasket className="relative h-14 w-14 text-primary/70" />
      )}
    </div>
  );
}
