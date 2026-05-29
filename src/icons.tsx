import React from 'react';

type P = { className?: string };

/* ---------------- UI icons ---------------- */
export const Play = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M5 3.5v17a1 1 0 0 0 1.54.84l13-8.5a1 1 0 0 0 0-1.68l-13-8.5A1 1 0 0 0 5 3.5Z" />
  </svg>
);

export const Info = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M12 11v5" strokeLinecap="round" />
    <circle cx="12" cy="7.6" r="1.05" fill="currentColor" stroke="none" />
  </svg>
);

export const Plus = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Phone = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M6.6 2h3.2l1.6 4-2.1 1.6a13 13 0 0 0 5.5 5.5L16.4 11l4 1.6v3.2a2 2 0 0 1-2.2 2A17 17 0 0 1 4.2 4.2 2 2 0 0 1 6.2 2Z" />
  </svg>
);

export const ChevronLeft = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const ChevronRight = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export const Star = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden style={{ width: 15, height: 15 }}>
    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 18.9 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9Z" />
  </svg>
);

export const Close = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Pin = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

/* ---------------- Amenity line icons (24x24, stroke) ---------------- */
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const Breakfast = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M4 11h13v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" />
    <path d="M17 12h2.2a2.3 2.3 0 0 1 0 4.6H17" />
    <path d="M7 7.5c0-1 1-1.3 1-2.3S7 3.5 7 3.5M11 7.5c0-1 1-1.3 1-2.3s-1-1.7-1-1.7M21 21H3" />
  </svg>
);

const Pool = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M2 17.5c1.5 0 1.5 1.2 3 1.2s1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2" />
    <path d="M2 21c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1" />
    <path d="M7 14V5.5A2.5 2.5 0 0 1 9.5 3M17 14V5.5A2.5 2.5 0 0 0 14.5 3M7 8.5h10" />
  </svg>
);

const Fitness = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M3 9v6M6 7.5v9M18 7.5v9M21 9v6M6 12h12" />
  </svg>
);

const Wifi = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0" />
    <circle cx="12" cy="19.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const Pet = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <ellipse cx="6.5" cy="10" rx="1.6" ry="2.1" />
    <ellipse cx="10.5" cy="7.5" rx="1.6" ry="2.1" />
    <ellipse cx="14.5" cy="7.5" rx="1.6" ry="2.1" />
    <ellipse cx="18" cy="10.5" rx="1.6" ry="2.1" />
    <path d="M12 13c-2.2 0-4 1.6-4 3.6 0 1.6 1.3 2.4 2.6 2.4.9 0 1-.4 1.4-.4s.5.4 1.4.4c1.3 0 2.6-.8 2.6-2.4 0-2-1.8-3.6-4-3.6Z" />
  </svg>
);

const Parking = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <path d="M9.5 16.5v-9h3.2a2.8 2.8 0 0 1 0 5.6H9.5" />
  </svg>
);

const AMENITY_MAP: Record<string, (p: P) => React.JSX.Element> = {
  breakfast: Breakfast,
  pool: Pool,
  fitness: Fitness,
  wifi: Wifi,
  pet: Pet,
  parking: Parking,
};

export const AmenityIcon = ({ name, className }: { name: string; className?: string }) => {
  const Cmp = AMENITY_MAP[name];
  return Cmp ? <Cmp className={className} /> : null;
};
