import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  hoverZoom = false,
  fallbackLabel,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE2D9] ${containerClassName}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${hoverZoom ? 'group-hover:scale-[1.035]' : ''} ${className}`}
          style={{ transitionProperty: 'transform, opacity' }}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#E8DFD5] p-8 text-center"
        >
          <span className="h-px w-10 bg-[#A96C3E]/60" aria-hidden="true" />
          <p className="mt-4 font-serif text-xl text-[#532D16]">
            {fallbackLabel || 'Sampejas Furnitures'}
          </p>
          <p className="mt-1 text-xs tracking-wide text-[#665144]">
            Custom Craftsmanship
          </p>
        </div>
      )}
    </div>
  );
}
