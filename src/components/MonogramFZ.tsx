interface MonogramFZProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function MonogramFZ({ size = 'sm', className = '' }: MonogramFZProps) {
  const dimensions = size === 'lg' ? 'w-16 h-16' : 'w-9 h-9';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${dimensions} ${className}`}
      aria-label="FZ monogram"
    >
      {size === 'lg' && (
        <div
          className="absolute inset-0 rounded-2xl bg-[#00A8FF]/15 blur-xl pointer-events-none"
          aria-hidden="true"
        />
      )}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="15"
          fill="#131922"
          stroke="#00A8FF"
          strokeOpacity={size === 'lg' ? '0.6' : '0.45'}
          strokeWidth="1.5"
        />
        <rect
          x="7.5"
          y="7.5"
          width="49"
          height="49"
          rx="11"
          stroke="#38BDF8"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        {/* Minimal geometric F */}
        <path
          d="M18.5 42V22H30.5M18.5 31.5H28"
          stroke="#F1F5F9"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Minimal geometric Z */}
        <path
          d="M34 22H46L34 42H46"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle corner circuit node */}
        <circle cx="51" cy="13" r="1.8" fill="#00A8FF" />
      </svg>
    </div>
  );
}
