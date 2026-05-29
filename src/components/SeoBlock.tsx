import React from 'react';
import { BOOK_URL } from '../constants';

const para: React.CSSProperties = {
  fontSize: '0.88rem',
  color: 'var(--mid)',
  lineHeight: 1.95,
  fontWeight: 300,
  marginBottom: 16,
};

export default function SeoBlock() {
  return (
    <section
      style={{ background: 'var(--offwhite)', padding: '60px 0', color: 'var(--ink)' }}
      aria-label="About our Harrisburg hotel"
    >
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 40px' }}>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: '1.8rem',
            fontWeight: 400,
            color: 'var(--ink)',
            marginBottom: 20,
          }}
        >
          Best Hotel Near Hersheypark — Hershey-Harrisburg, PA
        </h2>
        <p style={para}>
          Looking for the <strong>best hotel near Hersheypark in PA</strong>? Comfort Inn &amp;
          Suites Hershey-Harrisburg is ideally located at 7500 Allentown Blvd, just off I-81 Exit 77
          — putting you within minutes of Hersheypark, Hershey's Chocolate World, and Giant Center.
          Whether you're planning a family vacation to Hersheypark, a romantic getaway, or a
          business trip to Pennsylvania's state capital, our{' '}
          <strong>centrally located Hershey-Harrisburg hotel</strong> delivers comfort, convenience,
          and unbeatable value.
        </p>
        <p style={para}>
          Our <strong>hotel near Hersheypark with free breakfast</strong> serves a full hot buffet
          every morning — included with every room, every night. Enjoy our{' '}
          <strong>indoor heated pool</strong>, fitness center, free high-speed WiFi, and
          complimentary parking. We're proud to be one of the most{' '}
          <strong>pet-friendly hotels near Hersheypark</strong>, welcoming your furry companions.
        </p>
        <p style={{ ...para, marginBottom: 0 }}>
          Looking for something special? Ask about our{' '}
          <strong>King Room with Jacuzzi near Hersheypark</strong> — perfect for couples celebrating
          anniversaries, honeymoons, or a romantic Hersheypark getaway. Under new management since
          January 2026, we've raised the bar on what a <strong>hotel near Hersheypark PA</strong> can
          offer.{' '}
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 500 }}
          >
            Book direct today
          </a>{' '}
          and experience the difference.
        </p>
      </div>
    </section>
  );
}
