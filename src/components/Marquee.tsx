import React from 'react';

const ITEMS = [
  'Free Hot Breakfast',
  'Indoor Heated Pool',
  'Free WiFi',
  'Pet Friendly',
  'Free Parking',
  'Fitness Center',
  'New Management · Jan 2026',
  'Renovated 2024',
  '2 Min to Hersheypark Exit',
];

export default function Marquee() {
  // Duplicate the list so the -50% translate loop is seamless.
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {loop.map((label, i) => (
          <span key={i}>
            {label} <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
