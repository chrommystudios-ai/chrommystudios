import { useId } from 'react';

export type BlobVariant = 'top' | 'right' | 'lower' | 'accent' | 'mini';

interface LiquidBlobProps {
  variant: BlobVariant;
  className?: string;
}

const PATHS: Record<BlobVariant, string> = {
  top: 'M175,34 C248,14 334,42 362,114 C389,184 342,248 312,304 C282,360 242,398 168,386 C94,374 36,312 28,236 C20,160 102,54 175,34 Z',
  right: 'M140,26 C204,18 256,64 268,128 C280,192 246,262 182,272 C118,282 48,244 32,178 C16,112 76,34 140,26 Z',
  lower: 'M186,28 C272,18 358,76 372,158 C386,240 330,334 242,362 C154,390 54,338 30,248 C6,158 100,38 186,28 Z',
  accent: 'M122,28 C178,16 238,54 246,114 C254,174 218,238 158,248 C98,258 34,218 24,158 C14,98 66,40 122,28 Z',
  mini: 'M116,24 C172,14 224,52 232,108 C240,164 202,216 144,224 C86,232 34,194 26,138 C18,82 60,34 116,24 Z',
};

const VIEWBOX: Record<BlobVariant, string> = {
  top: '0 0 400 410',
  right: '0 0 300 300',
  lower: '0 0 400 390',
  accent: '0 0 270 270',
  mini: '0 0 260 250',
};

export function LiquidBlob({ variant, className = '' }: LiquidBlobProps) {
  const uid = useId().replace(/:/g, '');
  const d = PATHS[variant];

  return (
    <svg
      className={`liquid-blob liquid-blob--${variant} ${className}`.trim()}
      viewBox={VIEWBOX[variant]}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${uid}-core`} cx="48%" cy="48%" r="54%">
          <stop offset="0%" stopColor="var(--blob-core)" stopOpacity="0.98" />
          <stop offset="68%" stopColor="var(--blob-core)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--blob-core)" stopOpacity="0.15" />
        </radialGradient>

        <linearGradient id={`${uid}-rim-warm`} x1="10%" y1="15%" x2="88%" y2="85%">
          <stop offset="0%" stopColor="var(--accent-orange)" stopOpacity="0.95" />
          <stop offset="35%" stopColor="var(--accent-coral)" stopOpacity="0.55" />
          <stop offset="65%" stopColor="var(--accent-indigo)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--accent-blue)" stopOpacity="0.85" />
        </linearGradient>

        <radialGradient id={`${uid}-fold`} cx="35%" cy="32%" r="48%">
          <stop offset="0%" stopColor="var(--accent-coral)" stopOpacity="0.45" />
          <stop offset="55%" stopColor="var(--accent-orange)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--blob-core)" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}-cool`} cx="72%" cy="68%" r="48%">
          <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity="0.42" />
          <stop offset="60%" stopColor="var(--accent-indigo)" stopOpacity="0.15" />
          <stop offset="100%" stopColor="var(--blob-core)" stopOpacity="0" />
        </radialGradient>

        <filter id={`${uid}-glow`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer luminous rim */}
      <path
        d={d}
        fill="none"
        stroke={`url(#${uid}-rim-warm)`}
        strokeWidth="12"
        filter={`url(#${uid}-glow)`}
        opacity="0.85"
      />

      {/* Glossy volumetric core */}
      <path d={d} fill={`url(#${uid}-core)`} />

      {/* Internal warm & cool specular folds */}
      <path d={d} fill={`url(#${uid}-fold)`} />
      <path d={d} fill={`url(#${uid}-cool)`} />

      {/* Crisp inner specular edge */}
      <path
        d={d}
        fill="none"
        stroke={`url(#${uid}-rim-warm)`}
        strokeWidth="2.2"
        opacity="0.9"
      />
    </svg>
  );
}
