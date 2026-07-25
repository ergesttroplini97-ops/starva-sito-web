// ============================================
// AVATAR COMPONENT - Iniziali su sfondo tinta (design system)
// ============================================

import React from 'react';

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
}

// Palette coerente con il design system (gold-tint, blush-deep, sage, slate...)
const AVATAR_STYLES = [
  'bg-goldTint text-goldDeep',
  'bg-blushDeep/40 text-charcoal',
  'bg-sage/40 text-charcoal',
  'bg-[#8FA3B8]/40 text-charcoal',
  'bg-gold/80 text-white',
  'bg-charcoal/10 text-charcoal',
  'bg-blush text-goldDeep',
];

const getInitials = (name: string): string => {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const getColorIndex = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % AVATAR_STYLES.length;
};

export const Avatar: React.FC<AvatarProps> = ({ name, size = 40, className = '' }) => {
  const initials = getInitials(name);
  const styleClass = AVATAR_STYLES[getColorIndex(name)];

  return (
    <div
      className={`${styleClass} flex items-center justify-center rounded-full font-semibold shadow-sm ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      title={name}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
};

export default Avatar;
