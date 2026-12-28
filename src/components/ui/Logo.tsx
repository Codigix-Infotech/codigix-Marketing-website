import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  src?: string;
  /** Logos below the fold (footer) load lazily; the header logo is fetched first. */
  lazy?: boolean;
}

const sizeMap = {
  sm: 100,
  md: 140,
  lg: 200,
  xl: 250,
};

export default function Logo({ className = '', size = 'md', src = '/logo.webp', lazy = false }: LogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Codigix Infotech"
        width={sizeMap[size]}
        height={Math.round((sizeMap[size] * 135) / 400)}
        style={{ width: sizeMap[size], height: 'auto' }}
        loading={lazy ? 'lazy' : undefined}
        decoding="async"
        {...(lazy ? {} : { fetchPriority: 'high' as const })}
        className="object-contain"
        onError={(e) => {
          if (!e.currentTarget.src.endsWith('/logo.png')) {
            e.currentTarget.src = '/logo.png';
          }
        }}
      />
    </div>
  );
}
