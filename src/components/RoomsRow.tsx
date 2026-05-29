import React from 'react';
import { Link } from 'react-router';
import Row from './Row';
import { ROOMS } from '../data';

export default function RoomsRow() {
  return (
    <Row eyebrow="Accommodations" title="Rooms & Suites" to="/rooms">
      {ROOMS.map((r) => (
        <Link className="r-card" to={`/rooms/${r.slug}`} key={r.slug}>
          <img src={r.hero} alt={r.name} loading="lazy" />
          <div className="r-overlay">
            <div className="r-tag">{r.badge ?? r.tag}</div>
            <h3 className="r-title">{r.name}</h3>
            <div className="r-reveal">
              <div className="r-feats">
                {r.features.slice(0, 4).map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
              <span className="r-cta">
                View room <span className="arrow">→</span>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </Row>
  );
}
