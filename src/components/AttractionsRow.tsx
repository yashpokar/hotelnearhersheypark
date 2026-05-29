import React from 'react';
import { Link } from 'react-router';
import Row from './Row';
import { ATTRACTIONS } from '../data';

export default function AttractionsRow() {
  return (
    <Row eyebrow="Getting Around" title="Top Attractions Near You" to="/attractions">
      {ATTRACTIONS.slice(0, 10).map((a, i) => (
        <Link className="t-card" to={`/attractions/${a.slug}`} key={a.slug}>
          <span className="t-num">{i + 1}</span>
          <div className="t-tile">
            <div className="t-type">{a.type}</div>
            <div className="t-name">{a.name}</div>
            <div className="t-dist">▸ {a.distance}</div>
          </div>
        </Link>
      ))}
    </Row>
  );
}
