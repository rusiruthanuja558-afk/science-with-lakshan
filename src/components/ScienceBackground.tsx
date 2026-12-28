export function ScienceBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 science-grid-bg opacity-70" />

      {/* Measured radial atmospheric depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 32%, rgba(29, 78, 216, 0.28) 0%, rgba(7, 20, 41, 0) 52%), radial-gradient(circle at 18% 78%, rgba(6, 182, 212, 0.14) 0%, rgba(7, 20, 41, 0) 45%)',
        }}
      />

      {/* Right orbital ring */}
      <svg
        viewBox="0 0 600 600"
        className="animate-slow-orbit absolute -right-28 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-[0.14]"
        fill="none"
      >
        <circle cx="300" cy="300" r="240" stroke="#38BDF8" strokeWidth="1" strokeDasharray="6 10" />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="92"
          transform="rotate(28 300 300)"
          stroke="#60A5FA"
          strokeWidth="1"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="92"
          transform="rotate(-32 300 300)"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        <circle cx="540" cy="300" r="4" fill="#22D3EE" />
        <circle cx="110" cy="180" r="3" fill="#E5A93B" />
      </svg>

      {/* Subtle molecular hexagonal lattice on lower left */}
      <svg
        viewBox="0 0 320 220"
        className="absolute left-6 bottom-6 w-[280px] h-[190px] opacity-[0.09]"
        fill="none"
      >
        <path
          d="M40 60 L75 40 L110 60 L110 100 L75 120 L40 100 Z M110 100 L145 80 L180 100 L180 140 L145 160 L110 140 Z M180 100 L215 80 L250 100 L250 140 L215 160 L180 140 Z"
          stroke="#7DD3FC"
          strokeWidth="1.2"
        />
        <circle cx="75" cy="40" r="3" fill="#7DD3FC" />
        <circle cx="145" cy="80" r="3" fill="#7DD3FC" />
        <circle cx="250" cy="100" r="3" fill="#7DD3FC" />
        <circle cx="145" cy="160" r="3" fill="#E5A93B" />
      </svg>
    </div>
  );
}
