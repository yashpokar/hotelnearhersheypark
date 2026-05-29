import React from 'react';
import { BOOK_URL } from '../constants';

export default function Hero() {
  return (
    <section className="hero" aria-label="Hotel overview">
      <div className="hero-bg" />
      <div className="hero-grain" />
      <div className="hero-left">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-line" />
          Hershey-Harrisburg, Pennsylvania
        </div>
        <h1>
          Your Hersheypark
          <br />
          <em>Home Base</em>
        </h1>
        <p className="hero-desc">
          Under new management since January 2026 — we've raised the bar. Refreshed service,
          renewed energy, and the same prime location minutes from Hersheypark and Pennsylvania's
          capital.
        </p>
        <div className="hero-actions">
          <a className="btn-gold" href={BOOK_URL} target="_blank" rel="noreferrer">
            <span>Reserve Now</span>
          </a>
          <a className="btn-ghost-w" href="#gallery">
            Explore Property <span className="arr" />
          </a>
        </div>
      </div>
      <div className="hero-right">
        <div style={{ marginBottom: 20, textAlign: 'right' }}>
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(212,168,67,0.15)',
              border: '1px solid var(--gold2)',
              padding: '7px 16px',
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--gold2)',
            }}
          >
            ✦ Under New Management
          </span>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-num">56</span>
            <div className="stat-label">Renovated Rooms</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">
              10<span style={{ fontSize: '1.4rem' }}>min</span>
            </span>
            <div className="stat-label">To Hersheypark Gate</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">24/7</span>
            <div className="stat-label">Front Desk</div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-bar" />
      </div>
    </section>
  );
}
