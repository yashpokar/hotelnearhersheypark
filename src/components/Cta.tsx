import React from 'react';
import { BOOK_URL } from '../constants';

export default function Cta() {
  return (
    <section className="cta-full">
      <div
        className="cta-bg"
        style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/cta-bg.jpg)` }}
      />
      <div className="cta-decor" />
      <div className="cta-inner">
        <div className="cta-tag">Book Direct · Best Rate</div>
        <h2>
          Your Hersheypark
          <br />
          <em>Home Base Awaits</em>
        </h2>
        <p>
          New management. Elevated standards. Same unbeatable location. Be among the first to
          experience the refreshed Comfort Inn &amp; Suites Hershey-Harrisburg — book direct for the
          best rate and a warm welcome from our team.
        </p>
        <div className="cta-contacts">
          <div className="cc-item">
            <div className="cc-label">Address</div>
            <div className="cc-val">7500 Allentown Blvd, Harrisburg, PA</div>
          </div>
          <div className="cta-divider" />
          <div className="cc-item">
            <div className="cc-label">Phone</div>
            <div className="cc-val">(717) 652-0101</div>
          </div>
          <div className="cta-divider" />
          <div className="cc-item">
            <div className="cc-label">Check-In / Out</div>
            <div className="cc-val">3:00 PM &nbsp;/&nbsp; 11:00 AM</div>
          </div>
        </div>
        <a
          className="btn-gold"
          href={BOOK_URL}
          target="_blank"
          rel="noreferrer"
          style={{ fontSize: '0.78rem', padding: '17px 52px' }}
        >
          <span>Reserve Your Room →</span>
        </a>
      </div>
    </section>
  );
}
