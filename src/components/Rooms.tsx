import React from 'react';
import { PHONE, PHONE_TEL } from '../constants';

type Room = {
  img: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  features: string[];
};

const ROOMS: Room[] = [
  {
    img: '/images/img6.jpg',
    tag: 'Standard',
    title: 'King Guest Room',
    body:
      'Premium bedding, plush king bed, 37" LCD TV, in-room safe, mini fridge, and microwave — everything you need, thoughtfully arranged for a restful stay.',
    features: ['King Bed', '37" LCD', 'Mini Fridge', 'Safe'],
  },
  {
    img: '/images/img7.jpg',
    tag: 'Family',
    title: 'Double Queen Room',
    body:
      'Spacious and family-ready with two queen beds and a comfortable seating area — all amenities included to make multi-night family stays feel like home.',
    features: ['2 Queens', 'Seating Area', 'Microwave', 'WiFi'],
  },
  {
    img: '/images/img8.jpg',
    tag: 'Suite',
    title: 'King Room with Jacuzzi',
    body: (
      <>
        Our most romantic room — featuring a <strong>private in-room Jacuzzi tub</strong>, king bed
        with premium bedding, and a spacious layout. Perfect for couples, anniversaries, and special
        occasions in Harrisburg.
      </>
    ),
    features: ['Jacuzzi Tub', 'King Bed', 'Romance Package', 'Premium Bedding'],
  },
];

export default function Rooms() {
  return (
    <section className="rooms-section" id="rooms" aria-label="Hotel room types">
      <div className="rooms-header">
        <div className="section-tag" style={{ color: 'var(--gold2)' }}>
          Accommodations
        </div>
        <h2>
          Rooms Designed for <em>Real Rest</em>
        </h2>
      </div>
      <div className="rooms-scroll">
        {ROOMS.map((r) => (
          <div className="room-card" key={r.title}>
            <div className="room-img">
              <img src={r.img} alt={r.title} loading="lazy" />
            </div>
            <div className="room-body">
              <span className="room-tag">{r.tag}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
              <div className="room-features">
                {r.features.map((f) => (
                  <span className="rf" key={f}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p
        style={{
          textAlign: 'center',
          marginTop: 32,
          fontSize: '0.72rem',
          color: 'rgba(245,240,232,0.35)',
          letterSpacing: '0.1em',
        }}
      >
        All rooms fully renovated in 2024 · Photos representative of room category · Call{' '}
        <a href={PHONE_TEL} style={{ color: 'var(--gold2)', textDecoration: 'none' }}>
          {PHONE}
        </a>{' '}
        for specific room details
      </p>
    </section>
  );
}
