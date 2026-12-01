import { useState } from 'react';

interface DishPhotoProps {
  src: string;
  alt: string;
  fallbackGradient: string;
  className?: string;
  imgClassName?: string;
  overlayClassName?: string;
  priority?: boolean;
}

export function DishPhoto({
  src,
  alt,
  fallbackGradient,
  className = '',
  imgClassName = '',
  overlayClassName = 'bg-gradient-to-t from-[#0e0e0e]/85 via-[#0e0e0e]/20 to-transparent',
  priority = false,
}: DishPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ background: fallbackGradient }}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      )}
      <div
        className={`absolute inset-0 pointer-events-none ${overlayClassName}`}
        aria-hidden="true"
      />
    </div>
  );
}
