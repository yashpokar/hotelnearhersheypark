import React from 'react';
import Row from './Row';
import { AMENITIES } from '../data';
import { AmenityIcon } from '../icons';

export default function AmenitiesRow() {
  return (
    <Row eyebrow="What's Included" title="Every Stay, Standard" to="/amenities">
      {AMENITIES.map((a) => (
        <article className="a-card" key={a.title}>
          <span className="a-icon">
            <AmenityIcon name={a.icon} />
          </span>
          <h3>{a.title}</h3>
          <p>{a.body}</p>
        </article>
      ))}
    </Row>
  );
}
