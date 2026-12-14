import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SalonImage({ src, alt, className = '', fallbackLabel }: SalonImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#071B3A] text-[#FFFFFF] p-6 text-center border border-[#F5C928]/25 ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#F5C928] flex items-center justify-center mb-3">
          <Scissors className="w-5 h-5 text-[#F5C928]" aria-hidden="true" />
        </div>
        <span className="font-brand text-sm font-bold tracking-wider text-[#F5C928]">
          Make 4 Unisex Salon
        </span>
        {fallbackLabel && (
          <span className="mt-1 text-xs text-[#FFFFFF]/80 max-w-[20ch]">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
