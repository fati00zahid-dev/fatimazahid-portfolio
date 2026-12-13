export function CyberBadge() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px] aspect-square flex items-center justify-center select-none">
      {/* Ambient radial cyan glow */}
      <div
        className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(0,168,255,0.26)_0%,rgba(56,189,248,0.1)_42%,transparent_72%)] blur-2xl animate-glow-breathe pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-16 rounded-full bg-[radial-gradient(circle,rgba(0,168,255,0.18)_0%,transparent_70%)] blur-xl pointer-events-none"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-[0_12px_40px_rgba(0,168,255,0.16)]"
        role="img"
        aria-label="Cyber-security emblem depicting a padlock inside a shield surrounded by a glowing circular circuit backdrop"
      >
        <defs>
          <radialGradient id="badge-core-bg" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#162334" />
            <stop offset="65%" stopColor="#101722" />
            <stop offset="100%" stopColor="#0D1117" />
          </radialGradient>

          <linearGradient id="shield-stroke" x1="120" y1="92" x2="300" y2="328" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#00A8FF" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          <linearGradient id="shield-fill" x1="210" y1="100" x2="210" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#162538" />
            <stop offset="55%" stopColor="#101A28" />
            <stop offset="100%" stopColor="#0B111A" />
          </linearGradient>

          <linearGradient id="shield-facet" x1="210" y1="100" x2="290" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#00A8FF" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="lock-body" x1="176" y1="192" x2="244" y2="256" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0088D4" />
          </linearGradient>

          <linearGradient id="ring-fade" x1="20" y1="20" x2="400" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#00A8FF" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.55" />
          </linearGradient>

          <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer static faint boundary */}
        <circle cx="210" cy="210" r="196" stroke="#1E293B" strokeWidth="1" />
        <circle cx="210" cy="210" r="176" stroke="#1E293B" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="3 7" />

        {/* Slow rotating outer segmented ring */}
        <g className="animate-orbit-slow">
          <circle
            cx="210"
            cy="210"
            r="186"
            stroke="url(#ring-fade)"
            strokeWidth="1.25"
            strokeDasharray="68 26 14 26 92 34 18 26"
            strokeLinecap="round"
          />
          <circle cx="210" cy="24" r="3" fill="#38BDF8" />
          <circle cx="396" cy="210" r="2.5" fill="#00A8FF" />
          <circle cx="210" cy="396" r="3" fill="#38BDF8" />
          <circle cx="24" cy="210" r="2.5" fill="#00A8FF" />
        </g>

        {/* Circular circuit backdrop disc */}
        <circle cx="210" cy="210" r="158" fill="url(#badge-core-bg)" stroke="#00A8FF" strokeOpacity="0.28" strokeWidth="1.25" />

        {/* Radial circuit-board traces inside the disc */}
        <g stroke="#00A8FF" strokeOpacity="0.32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Top-left traces */}
          <path d="M98 118 L124 144 H148" />
          <path d="M78 156 H108 L128 176" />
          <path d="M138 78 V104 L156 122" />
          {/* Top-right traces */}
          <path d="M322 118 L296 144 H272" />
          <path d="M342 156 H312 L292 176" />
          <path d="M282 78 V104 L264 122" />
          {/* Bottom-left traces */}
          <path d="M78 264 H108 L130 242" />
          <path d="M100 302 L126 276 H148" />
          <path d="M142 342 V314 L162 294" />
          {/* Bottom-right traces */}
          <path d="M342 264 H312 L290 242" />
          <path d="M320 302 L294 276 H272" />
          <path d="M278 342 V314 L258 294" />
          {/* Cardinal micro-traces */}
          <path d="M210 52 V82" />
          <path d="M210 338 V368" />
          <path d="M52 210 H84" />
          <path d="M336 210 H368" />
        </g>

        {/* Circuit terminal solder nodes */}
        <g fill="#0D1117" stroke="#38BDF8" strokeWidth="1.4">
          <circle cx="98" cy="118" r="3.5" />
          <circle cx="78" cy="156" r="3" />
          <circle cx="138" cy="78" r="3" />
          <circle cx="322" cy="118" r="3.5" />
          <circle cx="342" cy="156" r="3" />
          <circle cx="282" cy="78" r="3" />
          <circle cx="78" cy="264" r="3" />
          <circle cx="100" cy="302" r="3.5" />
          <circle cx="142" cy="342" r="3" />
          <circle cx="342" cy="264" r="3" />
          <circle cx="320" cy="302" r="3.5" />
          <circle cx="278" cy="342" r="3" />
        </g>

        {/* Softly pulsing active data nodes */}
        <circle cx="210" cy="52" r="3.5" fill="#38BDF8" className="animate-node-pulse" />
        <circle cx="368" cy="210" r="3.5" fill="#38BDF8" className="animate-node-pulse" style={{ animationDelay: '0.8s' }} />
        <circle cx="210" cy="368" r="3.5" fill="#38BDF8" className="animate-node-pulse" style={{ animationDelay: '1.6s' }} />
        <circle cx="52" cy="210" r="3.5" fill="#38BDF8" className="animate-node-pulse" style={{ animationDelay: '2.4s' }} />

        {/* Counter-rotating inner precision arc */}
        <g className="animate-orbit-reverse">
          <circle
            cx="210"
            cy="210"
            r="134"
            stroke="#38BDF8"
            strokeOpacity="0.34"
            strokeWidth="1.2"
            strokeDasharray="10 14 42 22 6 14"
            strokeLinecap="round"
          />
        </g>

        {/* Subtle inner halo ring */}
        <circle cx="210" cy="210" r="118" stroke="#00A8FF" strokeOpacity="0.18" strokeWidth="1" />

        {/* Outer glowing shield frame */}
        <g filter="url(#soft-glow)">
          <path
            d="M210 96 L292 126 V196 C292 254 256 297 210 318 C164 297 128 254 128 196 V126 L210 96 Z"
            fill="url(#shield-fill)"
            stroke="url(#shield-stroke)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Right-half subtle facet for depth */}
        <path
          d="M210 98 L290 127.5 V196 C290 252.5 255 294.5 210 315.5 V98 Z"
          fill="url(#shield-facet)"
        />

        {/* Inner shield hairline */}
        <path
          d="M210 112 L277 136.5 V195 C277 244.5 247.5 281.5 210 300.5 C172.5 281.5 143 244.5 143 195 V136.5 L210 112 Z"
          stroke="#38BDF8"
          strokeOpacity="0.28"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Subtle shield corner ticks */}
        <g stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round">
          <path d="M210 112 V122" />
          <path d="M154 148 L161 151" />
          <path d="M266 148 L259 151" />
        </g>

        {/* Centered Padlock */}
        <g>
          {/* Shackle */}
          <path
            d="M189 194 V175 C189 163.4 198.4 154 210 154 C221.6 154 231 163.4 231 175 V194"
            stroke="#F1F5F9"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M189 194 V175 C189 163.4 198.4 154 210 154 C221.6 154 231 163.4 231 175 V194"
            stroke="#38BDF8"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Padlock body */}
          <rect
            x="174"
            y="191"
            width="72"
            height="60"
            rx="12"
            fill="url(#lock-body)"
            stroke="#BAE6FD"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
          {/* Subtle top specular edge */}
          <path
            d="M184 196 H236"
            stroke="#F1F5F9"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Keyhole */}
          <circle cx="210" cy="216" r="6.5" fill="#0D1117" />
          <path
            d="M206.5 219.5 H213.5 L215.2 234.5 C215.3 235.6 214.4 236.5 213.3 236.5 H206.7 C205.6 236.5 204.7 235.6 204.8 234.5 L206.5 219.5 Z"
            fill="#0D1117"
          />
          <circle cx="210" cy="216" r="2.2" fill="#38BDF8" />
        </g>
      </svg>
    </div>
  );
}
