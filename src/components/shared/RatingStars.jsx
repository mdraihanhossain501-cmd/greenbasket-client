import { Star } from 'lucide-react';

export default function RatingStars({ value = 0, className = 'h-3.5 w-3.5' }) {
  const filled = Math.round(value);
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= filled ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/40'}`} />
      ))}
    </span>
  );
}
