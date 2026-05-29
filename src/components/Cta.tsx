import React from 'react';
import { useReveal } from '../hooks';
import { BOOK_URL } from '../constants';
import { Play } from '../icons';

export default function Cta() {
  const reveal = useReveal<HTMLElement>();
  return (
    <section className="cta reveal" ref={reveal}>
      <div className="cta-inner">
        <div className="eyebrow">Book Direct · Best Rate Guaranteed</div>
        <h2>
          Your Hersheypark <em>Home Base Awaits</em>
        </h2>
        <p>
          New management. Elevated standards. The same unbeatable location. Be among the first to
          experience the refreshed Comfort Inn &amp; Suites Hershey-Harrisburg.
        </p>
        <a className="btn btn-play" href={BOOK_URL} target="_blank" rel="noreferrer">
          <Play /> Reserve Your Room
        </a>
      </div>
    </section>
  );
}
