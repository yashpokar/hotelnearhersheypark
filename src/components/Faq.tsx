import React from 'react';
import { useReveal } from '../hooks';
import { BOOK_URL, PHONE, PHONE_TEL } from '../constants';

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How far is the hotel from Hersheypark?',
    a: (
      <>
        We're approximately <strong>10 minutes by car</strong> from Hersheypark — one of the closest
        hotels to the park at this price point. Giant Center and Hershey's Chocolate World are
        equally close.
      </>
    ),
  },
  {
    q: 'Is breakfast really free?',
    a: (
      <>
        Yes — 100% complimentary, every morning. Hot buffet with waffles, eggs, sausage, fresh fruit,
        pastries, and Arabica coffee. Served <strong>Mon–Fri 6:30–9:30 AM</strong> and{' '}
        <strong>Sat–Sun 7:00–10:00 AM</strong>.
      </>
    ),
  },
  {
    q: 'Do you have a Jacuzzi room?',
    a: (
      <>
        Yes! Our <strong>King Room with Jacuzzi</strong> features a private in-room Jacuzzi tub, king
        bed with premium bedding, and a spacious layout — perfect for a romantic getaway. Book direct
        to ensure availability.
      </>
    ),
  },
  {
    q: 'Is the hotel pet friendly?',
    a: (
      <>
        Absolutely. Pets are welcome with a nightly pet fee, and service animals are always
        accommodated at no charge. Call ahead to arrange your room:{' '}
        <a href={PHONE_TEL}>{PHONE}</a>.
      </>
    ),
  },
  {
    q: 'Why book direct instead of a third-party site?',
    a: (
      <>
        Booking direct through{' '}
        <a href={BOOK_URL} target="_blank" rel="noreferrer">
          Choice Hotels
        </a>{' '}
        guarantees the <strong>best available rate</strong>, flexible cancellation, and direct access
        to our team — no third-party fees.
      </>
    ),
  },
  {
    q: 'What changed with the new management in 2026?',
    a: (
      <>
        Since January 2026, new management has invested in elevated service standards, a refreshed
        team culture, enhanced cleanliness protocols, and a better guest experience from check-in to
        check-out.
      </>
    ),
  },
];

export default function Faq() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section className="faq reveal" id="faq" ref={reveal}>
      <h2 className="faq-h">
        Frequently Asked <em>Questions</em>
      </h2>
      {FAQS.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span className="pm" aria-hidden />
          </summary>
          <p className="faq-a">{f.a}</p>
        </details>
      ))}
    </section>
  );
}
