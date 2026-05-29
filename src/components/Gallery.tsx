import React from 'react';
import { LOBBY_IMG } from '../constants';

const MOSAIC = [
  { src: LOBBY_IMG, alt: 'Lobby', cap: 'Lobby & Reception' },
  { src: '/images/img2.jpg', alt: 'King Room', cap: 'King Guest Room' },
  { src: '/images/img3.jpg', alt: 'Indoor Pool — Wide View', cap: 'Indoor Pool' },
  { src: '/images/img4.jpg', alt: 'Indoor Pool', cap: 'Indoor Heated Pool' },
  { src: '/images/img5.jpg', alt: 'Double Queen Room', cap: 'Double Queen Room' },
];

export default function Gallery() {
  return (
    <section className="gallery-section" id="gallery" aria-label="Hotel photo gallery">
      <div className="gallery-header">
        <div>
          <div className="section-tag" style={{ color: 'var(--gold2)' }}>
            Photo Gallery
          </div>
          <h2>
            See the <em>Property</em>
          </h2>
        </div>
        <div className="gallery-count">5 Curated Spaces</div>
      </div>
      <div className="mosaic">
        {MOSAIC.map((m, i) => (
          <div className="mosaic-item" key={i}>
            <img src={m.src} alt={m.alt} loading="lazy" />
            <div className="mosaic-cap">{m.cap}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
