export function ScienceBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle light-blue blueprint grid */}
      <div className="absolute inset-0 science-grid-bg opacity-75" />

      {/* Airy white & light-blue atmospheric washes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 28%, rgba(56, 189, 248, 0.16) 0%, rgba(240, 249, 255, 0) 52%), radial-gradient(circle at 14% 80%, rgba(33, 150, 210, 0.12) 0%, rgba(255, 255, 255, 0) 48%)',
        }}
      />

      {/* Right orbital atom accent */}
      <svg
        viewBox="0 0 600 600"
        className="animate-slow-orbit absolute -right-28 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-[0.38]"
        fill="none"
      >
        <circle cx="300" cy="300" r="240" stroke="#BAE6FD" strokeWidth="1.5" strokeDasharray="7 10" />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="92"
          transform="rotate(28 300 300)"
          stroke="#38BDF8"
          strokeWidth="1.25"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="92"
          transform="rotate(-32 300 300)"
          stroke="#2196D2"
          strokeWidth="1.15"
        />
        <circle cx="540" cy="300" r="5" fill="#2196D2" />
        <circle cx="110" cy="180" r="4" fill="#38BDF8" />
        <circle cx="300" cy="300" r="7" fill="#DDF2FF" stroke="#2196D2" strokeWidth="2" />
      </svg>

      {/* Floating light-blue molecular hexagonal lattice */}
      <svg
        viewBox="0 0 320 220"
        className="animate-soft-drift absolute left-6 bottom-6 w-[280px] h-[190px] opacity-[0.32]"
        fill="none"
      >
        <path
          d="M40 60 L75 40 L110 60 L110 100 L75 120 L40 100 Z M110 100 L145 80 L180 100 L180 140 L145 160 L110 140 Z M180 100 L215 80 L250 100 L250 140 L215 160 L180 140 Z"
          stroke="#2196D2"
          strokeWidth="1.3"
        />
        <circle cx="75" cy="40" r="3.5" fill="#38BDF8" />
        <circle cx="145" cy="80" r="3.5" fill="#2196D2" />
        <circle cx="250" cy="100" r="3.5" fill="#38BDF8" />
        <circle cx="145" cy="160" r="3.5" fill="#2196D2" />
      </svg>

      {/* Subtle floating molecule node top-left */}
      <svg
        viewBox="0 0 120 120"
        className="animate-gentle-float hidden sm:block absolute left-10 top-12 w-24 h-24 opacity-[0.35]"
        fill="none"
      >
        <line x1="28" y1="60" x2="64" y2="30" stroke="#7DD3FC" strokeWidth="1.5" />
        <line x1="64" y1="30" x2="94" y2="72" stroke="#7DD3FC" strokeWidth="1.5" />
        <line x1="28" y1="60" x2="94" y2="72" stroke="#BAE6FD" strokeWidth="1.2" strokeDasharray="3 4" />
        <circle cx="28" cy="60" r="6" fill="#FFFFFF" stroke="#2196D2" strokeWidth="2" />
        <circle cx="64" cy="30" r="8" fill="#DDF2FF" stroke="#2196D2" strokeWidth="2" />
        <circle cx="94" cy="72" r="5" fill="#38BDF8" />
      </svg>
    </div>
  );
}
