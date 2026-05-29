import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import Lightbox from '../components/Lightbox';
import { GALLERY } from '../data';
import { LOBBY_IMG } from '../constants';

export default function GalleryPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="page">
      <PageHero
        eyebrow="Photo Gallery"
        title={
          <>
            See the <em>Property</em>
          </>
        }
        lead="A look inside our newly renovated rooms, the indoor heated pool, and the spaces that make a stay with us feel like home. Click any photo to view it full screen."
        bg={LOBBY_IMG}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />
      <div className="gallery-mosaic">
        {GALLERY.map((s, i) => (
          <figure key={i} onClick={() => setOpen(i)}>
            <img src={s.src} alt={s.cap} loading="lazy" />
            <figcaption>{s.cap}</figcaption>
          </figure>
        ))}
      </div>
      {open !== null && (
        <Lightbox shots={GALLERY} index={open} onClose={() => setOpen(null)} onNav={setOpen} />
      )}
    </div>
  );
}
