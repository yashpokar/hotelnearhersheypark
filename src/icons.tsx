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

/* ---------------- Room-feature line icons ---------------- */
const Bed = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18v2M21 18v2M3 14h18" />
    <path d="M7 10V8.5A1.5 1.5 0 0 1 8.5 7h7A1.5 1.5 0 0 1 17 8.5V10" />
  </svg>
);
const Sofa = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="3" y="10" width="18" height="7" rx="1.6" />
    <path d="M5 10V8.5A1.5 1.5 0 0 1 6.5 7h11A1.5 1.5 0 0 1 19 8.5V10M5 17v2M19 17v2M12 10v7" />
  </svg>
);
const Tv = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="3" y="4.5" width="18" height="12" rx="1.6" />
    <path d="M8.5 20h7M12 16.5V20" />
  </svg>
);
const Fridge = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="6" y="3" width="12" height="18" rx="2" />
    <path d="M6 10h12M9.5 6v1.6M9.5 12.5v3" />
  </svg>
);
const Safe = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <circle cx="11" cy="12" r="3" />
    <path d="M11 12l1.7-1.7M16.5 7v10" />
  </svg>
);
const Bath = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
    <path d="M6 12V6.6A1.6 1.6 0 0 1 7.6 5a1.6 1.6 0 0 1 1.5 1.1M6.5 19l-1 2M17.5 19l1 2" />
  </svg>
);
const Coffee = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M5 8h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
    <path d="M16 9h2.2a2.3 2.3 0 0 1 0 4.6H16M4 21h13M8 8V6M11 8V6" />
  </svg>
);
const Desk = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="3" y="7.5" width="18" height="11.5" rx="2" />
    <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12h18" />
  </svg>
);
const Heart = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M12 20s-7-4.3-9.2-8.5C1.3 8.7 2.9 5.5 6 5.5c2 0 3.2 1.3 4 2.6.8-1.3 2-2.6 4-2.6 3.1 0 4.7 3.2 3.2 6C19 15.7 12 20 12 20Z" />
  </svg>
);
const Sparkle = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8z" />
  </svg>
);

const Accessible = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...stroke} aria-hidden>
    <circle cx="12" cy="4" r="1.7" />
    <path d="M10 7l.4 4.6h4.3M10 7v3.6a1.8 1.8 0 0 0 1.8 1.8h2.9l1.9 5.6M8.6 12.3A4.6 4.6 0 1 0 13.2 18" />
  </svg>
);

function pickFeature(label: string): (p: P) => React.JSX.Element {
  const s = label.toLowerCase();
  if (/accessib|wheelchair|mobility|grab/.test(s)) return Accessible;
  if (/jacuzzi|tub|bath|shower|roll-?in/.test(s)) return Bath;
  if (/sofa|pull-?out|seating|couch/.test(s)) return Sofa;
  if (/wifi|internet/.test(s)) return Wifi;
  if (/\btv\b|television|flat-?screen|lcd/.test(s)) return Tv;
  if (/fridge|refrigerat|microwave/.test(s)) return Fridge;
  if (/safe/.test(s)) return Safe;
  if (/coffee/.test(s)) return Coffee;
  if (/desk|work/.test(s)) return Desk;
  if (/romance|package|honeymoon/.test(s)) return Heart;
  if (/bed|queen|king/.test(s)) return Bed;
  return Sparkle;
}

export const FeatureIcon = ({ label, className }: { label: string; className?: string }) => {
  const Cmp = pickFeature(label);
  return <Cmp className={className} />;
};
