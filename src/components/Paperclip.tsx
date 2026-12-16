import { useId } from 'react';

export type PaperclipVariant = 'full' | 'back' | 'front';

interface PaperclipProps {
  className?: string;
  variant?: PaperclipVariant;
}

// Continuous-curvature 2-layer Gem paperclip in 44x108 space;
// top edge of photo/polaroid aligns cleanly at y ≈ 22.
const BACK_LOOP_MAIN =
  'M27.5 40 V89 A9.5 9.5 0 0 1 8.5 89 V19.5 A13.5 13.5 0 0 1 35.5 19.5 V24.5';
const BACK_LOOP_TIP = 'M27.5 41 V38';

const FRONT_LOOP_MAIN = 'M35.5 21.5 V69.5 A8.25 8.25 0 0 1 19 69.5 V34';
const FRONT_LOOP_TIP = 'M19 35 V30.5';

interface WireSegment {
  d: string;
  cap: 'butt' | 'round';
}

const BACK_SEGMENTS: WireSegment[] = [
  { d: BACK_LOOP_MAIN, cap: 'butt' },
  { d: BACK_LOOP_TIP, cap: 'round' },
];

const FRONT_SEGMENTS: WireSegment[] = [
  { d: FRONT_LOOP_MAIN, cap: 'butt' },
  { d: FRONT_LOOP_TIP, cap: 'round' },
];

export function Paperclip({ className, variant = 'full' }: PaperclipProps) {
  const uid = useId().replace(/:/g, '');
  const metalId = `clip-metal-${uid}`;
  const shadowId = `clip-shadow-${uid}`;

  const segments: WireSegment[] = [
    ...(variant === 'full' || variant === 'back' ? BACK_SEGMENTS : []),
    ...(variant === 'full' || variant === 'front' ? FRONT_SEGMENTS : []),
  ];

  const renderPaths = (stroke: string, strokeWidth: number) =>
    segments.map((seg, idx) => (
      <path
        key={idx}
        d={seg.d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={seg.cap}
        strokeLinejoin="round"
      />
    ));

  return (
    <svg
      className={className}
      viewBox="0 0 44 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={metalId} x1="6" y1="4" x2="38" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2EFE7" />
          <stop offset="16%" stopColor="#FFFDF8" />
          <stop offset="34%" stopColor="#B8B4AB" />
          <stop offset="52%" stopColor="#E1DFD7" />
          <stop offset="70%" stopColor="#949188" />
          <stop offset="86%" stopColor="#CBC8BF" />
          <stop offset="100%" stopColor="#EFECE4" />
        </linearGradient>
        <filter id={shadowId} filterUnits="userSpaceOnUse" x="-12" y="-12" width="68" height="132">
          <feDropShadow dx="0.9" dy="1.6" stdDeviation="1.25" floodColor="#100F0D" floodOpacity="0.38" />
        </filter>
      </defs>

      <g filter={`url(#${shadowId})`}>
        {/* Crisp dark edge rim for separation on both white Polaroid, blue sky, and charcoal cover */}
        <g opacity="0.4">{renderPaths('#181715', 4.2)}</g>

        {/* Main satin champagne-nickel wire */}
        <g>{renderPaths(`url(#${metalId})`, 3.1)}</g>

        {/* Cylindrical cross-wire sheen */}
        <g opacity="0.28" transform="translate(-0.28 -0.22)">
          {renderPaths('#FFFDF8', 1.45)}
        </g>

        {/* Delicate razor-thin top-left specular highlight */}
        <g opacity="0.72" transform="translate(-0.55 -0.45)">
          {renderPaths('#FFFFFF', 0.62)}
        </g>
      </g>
    </svg>
  );
}
