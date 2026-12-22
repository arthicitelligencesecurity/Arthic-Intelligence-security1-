import { useState } from 'react';
import { Building2, ShieldCheck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fit?: 'cover' | 'contain';
  fallbackLabel?: string;
  fallbackType?: 'shield' | 'building';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fit = 'cover',
  fallbackLabel,
  fallbackType = 'shield',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/80 text-slate-500 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackType === 'building' ? (
          <Building2 className="w-8 h-8 mb-2 text-slate-400" strokeWidth={1.5} />
        ) : (
          <ShieldCheck className="w-8 h-8 mb-2 text-slate-400" strokeWidth={1.5} />
        )}
        {fallbackLabel && (
          <span className="text-xs font-medium text-slate-600 text-center max-w-[180px] leading-snug">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      loading="lazy"
    />
  );
}
