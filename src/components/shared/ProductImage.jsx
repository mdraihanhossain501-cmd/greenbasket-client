'use client';
import { useState } from 'react';
import Image from 'next/image';
import PlaceholderArt, { isPlaceholderImage } from '@/components/shared/PlaceholderArt';

export default function ProductImage({ product, sizes = '(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw', out = false }) {
  const [broken, setBroken] = useState(false);

  if (broken || !product.image || isPlaceholderImage(product.image)) return <PlaceholderArt product={product} />;

  return (
    <Image
      src={product.image}
      alt={product.name}
      fill
      sizes={sizes}
      onError={() => setBroken(true)}
      className={`object-cover transition-transform duration-300 group-hover:scale-105 ${out ? 'opacity-60' : ''}`}
    />
  );
}
