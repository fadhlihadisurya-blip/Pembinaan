import React, { useState } from 'react';

interface AvatarProps {
  src: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'square' | 'circle';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'w-7 h-7 text-[11px]',
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-28 h-28 sm:w-36 sm:h-36 text-2xl',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  shape = 'square',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const radiusClass = shape === 'circle' ? 'rounded-full' : 'rounded-[3px]';

  if (!src || hasError) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} ${radiusClass} bg-[#3B5998] text-white font-display font-semibold flex items-center justify-center shrink-0 select-none border border-black/10 ${className}`}
        aria-label={name}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Foto ${name}`}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${SIZE_CLASSES[size]} ${radiusClass} object-cover bg-slate-200 shrink-0 border border-black/10 ${className}`}
    />
  );
};
