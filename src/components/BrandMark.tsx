import { useState } from 'react';

interface BrandMarkProps {
  variant?: 'compact' | 'hero' | 'footer';
  theme: 'dark' | 'light';
  className?: string;
}

export function BrandMark({
  variant = 'compact',
  theme,
  className = '',
}: BrandMarkProps) {
  const [failed, setFailed] = useState(false);
  const src = theme === 'dark' ? './dlogo.png' : './logo.png';

  if (failed) {
    return (
      <span
        className={`font-display font-bold tracking-tight text-[var(--tx)] ${
          variant === 'hero' ? 'text-4xl' : 'text-sm'
        } ${className}`}
      >
        FTE
      </span>
    );
  }

  if (variant === 'hero') {
    return (
      <img
        src={src}
        alt="fourtexec logo"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ filter: 'drop-shadow(0 0 60px var(--glow))' }}
        className={`block w-[220px] max-w-full select-none object-contain lg:w-[440px] ${className}`}
      />
    );
  }

  if (variant === 'footer') {
    return (
      <img
        src={src}
        alt="fourtexec logo"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`-ml-3 -mt-1.5 mb-2 block w-[150px] select-none object-contain ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block h-8 w-auto select-none object-contain ${className}`}
    />
  );
}
