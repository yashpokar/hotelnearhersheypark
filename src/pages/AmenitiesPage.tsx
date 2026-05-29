import React from 'react';
import PageHero from '../components/PageHero';
import Cta from '../components/Cta';
import { AMENITIES } from '../data';
import { AmenityIcon } from '../icons';
import { LOBBY_IMG } from '../constants';

export default function AmenitiesPage() {
  return (
    <div className="page">
      <PageHero
        eyebrow="What's Included"
        title={
          <>
            Amenities &amp; <em>Comforts</em>
          </>
        }
        lead="We believe comfort shouldn't be an upgrade. The things that matter most — breakfast, WiFi, parking, the pool — come standard for every guest, every night, with no asterisks."
        bg={LOBBY_IMG}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Amenities' }]}
      />
      <div className="grid grid-amenities">
        {AMENITIES.map((a) => (
          <article className="am-tile" key={a.title}>
            <span className="a-icon">
              <AmenityIcon name={a.icon} />
            </span>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
            <div className="note">{a.note}</div>
          </article>
        ))}
      </div>
      <Cta />
    </div>
  );
}
