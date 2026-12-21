'use client';

import React from 'react';

interface BrandLogoProps {
  className?: string;
  /** Places the mark on a clean white circular disc for strong legibility over dark backgrounds. */
  withDisc?: boolean;
  /** 'emblem' shows the circular icon mark; 'full' shows the complete vertical lockup with tagline. */
  variant?: 'emblem' | 'full';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-10 w-10',
  withDisc = false,
  variant = 'emblem',
}) => {
  const src =
    variant === 'full'
      ? '/images/masimagam_logo_full.png'
      : '/images/masimagam_logo_emblem.png';

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden ${
        withDisc ? 'rounded-full bg-white p-1 shadow-xs' : ''
      } ${className}`}
    >
      <img
        src={src}
        alt="MASIMAGAM SOLAR AND BATTERY Logo"
        className="h-full w-full object-contain"
      />
    </span>
  );
};
