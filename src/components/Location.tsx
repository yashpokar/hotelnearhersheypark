import React from 'react';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3041.8!2d-76.805!3d40.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c8b5f55d99d3e5%3A0x6b7fd2c8ca248b29!2s7500%20Allentown%20Blvd%2C%20Harrisburg%2C%20PA%2017112!5e0!3m2!1sen!2sus!4v1';

const NEARBY = [
  { name: 'Hersheypark', dist: '~10 min' },
  { name: 'Giant Center', dist: '~8 min' },
  { name: "Hershey's Chocolate World", dist: '~12 min' },
  { name: 'Hollywood Casino', dist: '~7 miles' },
  { name: 'National Civil War Museum', dist: '~3 miles' },
  { name: 'AACA Automotive Museum', dist: '~6 min' },
  { name: 'Harrisburg Airport (MDT)', dist: '~20 min' },
];

export default function Location() {
  return (
    <section
      className="location-section"
      id="location"
      aria-label="Hotel location and nearby attractions"
    >
      <div className="location-map-wrap">
        <iframe
          title="Map to Comfort Inn & Suites Hershey-Harrisburg"
          src={MAP_SRC}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="location-content">
        <div className="section-tag" style={{ color: 'var(--gold2)' }}>
          Getting Here
        </div>
        <h2>
          Minutes from <em>Hersheypark</em>
        </h2>
        <div className="location-addr">
          7500 Allentown Blvd, Harrisburg, PA 17112
          <br />
          Near I-81 Exit 77 &nbsp;·&nbsp; (717) 652-0101
        </div>
        <div className="nearby-title">Nearby Attractions</div>
        {NEARBY.map((n) => (
          <div className="nearby-item" key={n.name}>
            <span className="nearby-name">{n.name}</span>
            <span className="nearby-dist">{n.dist}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
