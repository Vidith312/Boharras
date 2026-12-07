import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');

  const activeSrc = stage === 'primary' ? src : stage === 'fallback' ? fallbackSrc : undefined;

  if (!activeSrc || stage === 'empty') {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDF3F8] text-[#13417C]/70 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-7 h-7 mb-2 text-[#74B42F]" strokeWidth={1.6} />
        <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-center max-w-[18ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
          setStage('fallback');
        } else {
          setStage('empty');
        }
      }}
      className={className}
    />
  );
}
