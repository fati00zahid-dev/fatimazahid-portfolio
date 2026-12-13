export function PageCircuitBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Subtle architectural grid near top */}
      <div className="absolute inset-x-0 top-0 h-[720px] bg-cyber-grid opacity-80" />

      {/* Soft top-right ambient cyan wash */}
      <div className="absolute -top-40 right-[-10%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(0,168,255,0.09)_0%,transparent_68%)]" />

      {/* Soft mid-left ambient cyan wash */}
      <div className="absolute top-[42%] left-[-12%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.055)_0%,transparent_70%)]" />

      {/* Decorative subtle circuit traces along outer left margin (desktop) */}
      <svg
        className="hidden xl:block absolute left-0 top-[24%] w-40 h-[460px] text-[#00A8FF]/[0.11]"
        viewBox="0 0 160 460"
        fill="none"
      >
        <path d="M0 40 H48 L72 64 V160 L96 184 H132" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0 120 H28 L52 144 V290 L76 314 H110" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0 360 H60 L86 386 V430" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="132" cy="184" r="3" fill="#0D1117" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="110" cy="314" r="3" fill="#0D1117" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="86" cy="430" r="3" fill="#0D1117" stroke="currentColor" strokeWidth="1.3" />
      </svg>

      {/* Decorative subtle circuit traces along outer right margin (desktop) */}
      <svg
        className="hidden xl:block absolute right-0 top-[56%] w-40 h-[420px] text-[#00A8FF]/[0.1]"
        viewBox="0 0 160 420"
        fill="none"
      >
        <path d="M160 32 H112 L88 56 V150 L62 176 H28" stroke="currentColor" strokeWidth="1.2" />
        <path d="M160 220 H120 L92 248 V340 L68 364 H40" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="28" cy="176" r="3" fill="#0D1117" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="40" cy="364" r="3" fill="#0D1117" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </div>
  );
}

export function CardCircuitAccent({ variant }: { variant: 0 | 1 | 2 | 3 }) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-0 right-0 w-48 h-32 text-[#38BDF8]/[0.11] transition-colors duration-300 group-hover:text-[#38BDF8]/[0.24]"
    >
      {variant === 0 && (
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          <path d="M220 18 H162 L140 40 H96" />
          <path d="M220 42 H178 L156 64 V92" />
          <path d="M220 68 H194 L178 84 H136" />
          <path d="M192 0 V24 L172 44" />
          <circle cx="96" cy="40" r="2.6" fill="#131922" />
          <circle cx="156" cy="92" r="2.6" fill="#131922" />
          <circle cx="136" cy="84" r="2.6" fill="#131922" />
        </g>
      )}
      {variant === 1 && (
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          <path d="M220 26 H172 L152 46 H112" />
          <path d="M168 0 V18 L142 44 V78 L120 100" />
          <path d="M220 58 H186 L166 78 V108" />
          <circle cx="112" cy="46" r="2.6" fill="#131922" />
          <circle cx="120" cy="100" r="2.6" fill="#131922" />
          <circle cx="166" cy="108" r="2.6" fill="#131922" />
        </g>
      )}
      {variant === 2 && (
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          <path d="M220 20 H182 L162 40 H128 L108 60" />
          <path d="M220 48 H168 L148 68 H118" />
          <path d="M198 0 V30 L178 50 V88" />
          <circle cx="108" cy="60" r="2.6" fill="#131922" />
          <circle cx="118" cy="68" r="2.6" fill="#131922" />
          <circle cx="178" cy="88" r="2.6" fill="#131922" />
        </g>
      )}
      {variant === 3 && (
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          <path d="M220 16 H154 L132 38" />
          <path d="M220 38 H180 L154 64 H104" />
          <path d="M220 72 H190 L168 94 H140" />
          <path d="M180 0 V16" />
          <circle cx="132" cy="38" r="2.6" fill="#131922" />
          <circle cx="104" cy="64" r="2.6" fill="#131922" />
          <circle cx="140" cy="94" r="2.6" fill="#131922" />
        </g>
      )}
    </svg>
  );
}
