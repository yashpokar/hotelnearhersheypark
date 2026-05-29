import React from 'react';
import Row from './Row';
import { GALLERY } from '../data';

export default function GalleryRow() {
  return (
    <Row eyebrow="Photo Gallery" title="Explore the Property" to="/gallery" exploreLabel="View gallery">
      {GALLERY.map((s, i) => (
        <article className="g-card" key={i}>
          <img src={s.src} alt={s.cap} loading="lazy" />
          <div className="g-cap">{s.cap}</div>
        </article>
      ))}
    </Row>
  );
}
