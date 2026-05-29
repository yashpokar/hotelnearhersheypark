import React from 'react';

const AMENITIES = [
  {
    icon: '🍳',
    title: 'Free Hot Breakfast',
    body:
      'A full hot buffet every morning: fresh waffles, eggs, sausage, fruit, pastries, and 100% Arabica coffee. Served Mon–Fri 6:30–9:30 AM · Sat–Sun 7:00–10:00 AM. Always complimentary.',
  },
  {
    icon: '🏊',
    title: 'Indoor Heated Pool',
    body:
      "Year-round swimming in our climate-controlled indoor pool. Perfect for families, relaxation, or a cool-down after exploring the region's world-class attractions.",
  },
  {
    icon: '💪',
    title: 'Fitness Center',
    body:
      "Stay on track with a well-equipped on-site gym. Whether you're a morning runner or an evening lifter, we keep your routine completely uninterrupted.",
  },
  {
    icon: '📶',
    title: 'High-Speed WiFi',
    body:
      'Complimentary high-speed internet throughout the entire property — streaming, working, video calling — all seamless, no passwords to chase down at check-in.',
  },
  {
    icon: '🐾',
    title: 'Pet Friendly',
    body:
      'Your four-legged companions are welcome here. Pets stay with a nightly pet fee. Service animals are always accommodated at absolutely no charge.',
  },
  {
    icon: '🅿️',
    title: 'Free Parking',
    body:
      'Ample complimentary self-parking right on site. Easy highway access via I-81 Exit 77 makes arrival stress-free — no valet fees, no garage hassles ever.',
  },
];

export default function Amenities() {
  return (
    <section className="amenities-section" id="amenities" aria-label="Hotel amenities">
      <div className="amenities-header">
        <div>
          <div className="section-tag">What's Included</div>
          <h2>Every Stay Comes With the Essentials — and Then Some</h2>
        </div>
        <p>
          We believe comfort shouldn't be an upgrade. That's why the things that matter most —
          breakfast, WiFi, parking, the pool — come standard for every guest, every night, no
          asterisks.
        </p>
      </div>
      <div className="amenities-grid">
        {AMENITIES.map((a) => (
          <div className="amenity" key={a.title}>
            <span className="amenity-icon">{a.icon}</span>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
