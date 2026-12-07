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
        className={`flex flex-col items-center justify-center bg-[#101419] text-white/40 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-7 h-7 mb-2 text-[#d2551e]/70" strokeWidth={1.3} />
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-center max-w-[18ch]">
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
