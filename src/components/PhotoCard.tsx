// ============================================
// PHOTO CARD - immagine incorniciata + didascalia mono
// ============================================

import React from 'react';
import { assetUrl } from '@/lib/assets';

interface PhotoCardProps {
  src: string; // path relativo a public/, es. 'images/foto-ingresso.jpg'
  alt: string;
  caption?: string;
  aspect?: string; // es. 'aspect-[4/3]'
  rounded?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({
  src,
  alt,
  caption,
  aspect = 'aspect-[4/3]',
  rounded = 'rounded-2xl',
  className = '',
  imgClassName = '',
  eager = false,
}) => (
  <figure className={className}>
    <div className={`overflow-hidden ${rounded} ${aspect}`}>
      <img
        src={assetUrl(src)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover image-hover-scale ${imgClassName}`}
      />
    </div>
    {caption && (
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-warmGray">
        {caption}
      </figcaption>
    )}
  </figure>
);

export default PhotoCard;
