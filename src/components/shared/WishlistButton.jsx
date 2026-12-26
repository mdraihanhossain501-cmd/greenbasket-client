'use client';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';

export default function WishlistButton({ productId, className = '', label = false }) {
  const { isSaved, toggle, pending } = useWishlist();
  const saved = isSaved(productId);

  return (
    <button
      type="button"
      disabled={pending}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId, saved);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition disabled:opacity-60 ${
        label ? 'border px-4 py-2 text-sm font-medium hover:bg-muted' : 'h-8 w-8 bg-card/90 shadow-sm hover:bg-card'
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${saved ? 'fill-destructive text-destructive' : ''}`} />
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  );
}
