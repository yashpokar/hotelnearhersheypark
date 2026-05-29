import React from 'react';
import { BOOK_URL, LOBBY_IMG } from '../constants';

export default function About() {
  return (
    <section className="intro" id="about" aria-label="About Comfort Inn Harrisburg">
      <div className="intro-image">
        <img src={LOBBY_IMG} alt="Hotel Lobby" />
        <div className="intro-watermark">
          Est.
          <br />
          Harrisburg
        </div>
      </div>
      <div className="intro-content">
        <div className="section-tag">Our Property</div>
        <h2>
          Gateway to Hersheypark &amp;<br />
          <em>Central Pennsylvania</em>
        </h2>
        <p>
          Under bold new management since January 2026, we've reignited our commitment to genuine
          hospitality. Perfectly positioned in the Hershey-Harrisburg corridor, we're your ideal
          base for Hersheypark adventures, Hershey's Chocolate World, Giant Center concerts, and
          Pennsylvania's vibrant state capital.
        </p>
        <p>
          Built on a full 2024 renovation and energized by new management, our Hershey-Harrisburg
          property offers elevated service, a warmer guest experience, and a team that genuinely
          cares. Located just off I-81 Exit 77 — minutes from Hersheypark, easy to reach, and hard
          to leave.
        </p>
        <div className="feature-pills">
          <span
            className="pill"
            style={{
              background: 'rgba(212,168,67,0.15)',
              borderColor: 'var(--gold2)',
              color: 'var(--gold2)',
            }}
          >
            ✦ New Management 2026
          </span>
          <span className="pill">Renovated 2024</span>
          <span className="pill">FEMA Approved</span>
          <span className="pill">100% Smoke Free</span>
          <span className="pill">ADA Accessible</span>
          <span className="pill">Choice Hotels Member</span>
        </div>
        <a className="btn-dark" href={BOOK_URL} target="_blank" rel="noreferrer">
          <span>Check Availability →</span>
        </a>
      </div>
    </section>
  );
}
