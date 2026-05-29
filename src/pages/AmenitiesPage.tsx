import React from 'react';
import PageHero from '../components/PageHero';
import Cta from '../components/Cta';
import { AMENITIES } from '../data';
import { AmenityIcon } from '../icons';
import { LOBBY_IMG } from '../constants';
import Seo from '../seo/Seo';
import { breadcrumbLd } from '../seo/siteMeta';

export default function AmenitiesPage() {
  return (
    <div className="page">
      <Seo
        title="Hotel Amenities — Free Breakfast & Indoor Pool | Comfort Inn & Suites Hershey-Harrisburg"
        description="Free hot breakfast, an indoor heated pool, fitness center, free high-speed WiFi, pet-friendly rooms, and free parking — standard for every guest, minutes from Hersheypark."
        path="/amenities"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Amenities', path: '/amenities' },
        ])}
      />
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
