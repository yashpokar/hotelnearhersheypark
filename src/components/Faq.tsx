import React from 'react';
import { BOOK_URL, PHONE, PHONE_TEL } from '../constants';

const summaryStyle: React.CSSProperties = {
  fontFamily: "'Cormorant Garamond',serif",
  fontSize: '1.15rem',
  fontWeight: 400,
  color: 'var(--ink)',
  listStyle: 'none',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};
const plusStyle: React.CSSProperties = {
  color: 'var(--gold)',
  fontSize: '1.4rem',
  fontWeight: 300,
  flexShrink: 0,
  marginLeft: 16,
};
const answerStyle: React.CSSProperties = {
  marginTop: 14,
  fontSize: '0.88rem',
  color: 'var(--mid)',
  lineHeight: 1.85,
  fontWeight: 300,
};

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How far is the hotel from Hersheypark?',
    a: (
      <>
        We're approximately <strong>10 minutes by car</strong> from Hersheypark — making us one of
        the closest hotels to the park at this price point. Giant Center and Hershey's Chocolate
        World are equally close.
      </>
    ),
  },
  {
    q: 'Is breakfast really free?',
    a: (
      <>
        Yes — 100% complimentary, every morning, no strings attached. Hot buffet with waffles, eggs,
        sausage, fresh fruit, pastries, and 100% Arabica coffee. Served{' '}
        <strong>Mon–Fri 6:30–9:30 AM</strong> and <strong>Sat–Sun 7:00–10:00 AM</strong>.
      </>
    ),
  },
  {
    q: 'Do you have a Jacuzzi room?',
    a: (
      <>
        Yes! Our <strong>King Room with Jacuzzi</strong> features a private in-room Jacuzzi tub, king
        bed with premium bedding, and a spacious layout — perfect for a romantic getaway or special
        occasion. Book direct to ensure availability.
      </>
    ),
  },
  {
    q: 'Is the hotel pet friendly?',
    a: (
      <>
        Absolutely. Pets are welcome with a nightly pet fee. Service animals are always accommodated
        at no charge. Call ahead to arrange your pet-friendly room:{' '}
        <a href={PHONE_TEL} style={{ color: 'var(--gold)', textDecoration: 'none' }}>
          {PHONE}
        </a>
        .
      </>
    ),
  },
  {
    q: 'Why book direct instead of a third-party site?',
    a: (
      <>
        Booking direct through{' '}
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--gold)', textDecoration: 'none' }}
        >
          Choice Hotels
        </a>{' '}
        or by calling us guarantees the <strong>best available rate</strong>, flexible cancellation,
        and direct access to our team for special requests — no third-party fees.
      </>
    ),
  },
  {
    q: 'What changed with the new management in 2026?',
    a: (
      <>
        Since January 2026, our new management has invested in elevated service standards, a
        refreshed team culture, enhanced cleanliness protocols, and improved guest experience from
        check-in to check-out. We're committed to making every stay exceptional.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section
      style={{ background: 'var(--parchment)', padding: '80px 0', color: 'var(--ink)' }}
      id="faq"
    >
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 40px' }}>
        <div className="section-tag">Common Questions</div>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: 'clamp(2rem,3vw,3rem)',
            fontWeight: 400,
            marginBottom: 48,
            color: 'var(--ink)',
          }}
        >
          Frequently Asked{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Questions</em>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {FAQS.map((f) => (
            <details
              key={f.q}
              style={{ background: 'var(--white)', padding: '24px 28px', cursor: 'pointer' }}
            >
              <summary style={summaryStyle}>
                {f.q}
                <span style={plusStyle}>+</span>
              </summary>
              <p style={answerStyle}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
