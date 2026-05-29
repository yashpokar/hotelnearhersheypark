import React from 'react';
import { BOOK_URL, PHONE_TEL, PRIVACY_URL } from '../constants';

export default function Footer() {
  return (
    <footer>
      <div className="footer-brand" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <img
          src="/images/img9.png"
          alt="Comfort Inn & Suites"
          style={{ height: 40, width: 'auto', borderRadius: 5 }}
        />
        <span
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: '0.9rem',
            fontWeight: 300,
            letterSpacing: '0.08em',
            color: 'var(--gold2)',
          }}
        >
          Hershey-Harrisburg · PA
        </span>
      </div>
      <div className="footer-copy">© 2025 Choice Hotels International. All rights reserved.</div>
      <div className="footer-links">
        <a href={BOOK_URL} target="_blank" rel="noreferrer">
          Book Now
        </a>
        <a href={PHONE_TEL}>Call Us</a>
        <a href={PRIVACY_URL} target="_blank" rel="noreferrer">
          Privacy
        </a>
      </div>
    </footer>
  );
}
