import { useId } from 'react';

export type PaperclipVariant = 'full' | 'back' | 'front';

interface PaperclipProps {
  className?: string;
  variant?: PaperclipVariant;
}

const BACK_LOOP_PATH =
  'M11 36 V15 C11 6.5 34 6.5 34 15 V88 C34 99.5 7 99.5 7 88 V25';
const FRONT_LOOP_PATH =
  'M7 25 C7 11.5 39 11.5 39 25 V75 C39 83 20 83 20 75 V29';

export function Paperclip({ className, variant = 'full' }: PaperclipProps) {
  const uid = useId().replace(/:/g, '');
  const metalId = `clip-metal-${uid}`;
  const shadowId = `clip-shadow-${uid}`;

  const renderWire = (d: string) => (
    <>
      {/* Subtle dark metallic rim for separation over both cream paper and dark cardstock */}
      <path
        d={d}
        stroke="rgba(20, 20, 18, 0.36)"
        strokeWidth="4.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Main brushed steel wire */}
      <path
        d={d}
        stroke={`url(#${metalId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crisp specular highlight along wire */}
      <path
        d={d}
        stroke="rgba(255, 255, 255, 0.58)"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(-0.6 -0.5)"
      />
    </>
  );

  return (
    <svg
      className={className}
      viewBox="0 0 46 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={metalId} x1="6" y1="4" x2="40" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F5F1" />
          <stop offset="28%" stopColor="#B8B8B3" />
          <stop offset="56%" stopColor="#E7E7E2" />
          <stop offset="82%" stopColor="#7E7E79" />
          <stop offset="100%" stopColor="#CACAC4" />
        </linearGradient>
        <filter id={shadowId} x="-25%" y="-15%" width="160%" height="135%">
          <feDropShadow dx="1.4" dy="2.4" stdDeviation="2" floodColor="#000000" floodOpacity="0.38" />
        </filter>
      </defs>

      <g filter={`url(#${shadowId})`}>
        {(variant === 'full' || variant === 'back') && renderWire(BACK_LOOP_PATH)}
        {(variant === 'full' || variant === 'front') && renderWire(FRONT_LOOP_PATH)}
      </g>
    </svg>
  );
}
