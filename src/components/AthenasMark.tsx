import React from 'react';

interface AthenasMarkProps {
  size?: 'header' | 'footer';
  className?: string;
}

export function AthenasMark({
  size = 'header',
  className = '',
}: AthenasMarkProps) {
  const sizeClass =
    size === 'footer' ? 'h-14 w-auto sm:h-16' : 'h-11 w-auto sm:h-12';

  return (
    <img
      src="/images/logo-athenas.png"
      alt="Academia Athenas Gym"
      width={434}
      height={294}
      decoding="sync"
      className={`block select-none object-contain ${sizeClass} ${className}`}
    />
  );
}
