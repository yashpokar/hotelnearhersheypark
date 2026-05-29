import React from 'react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/siteMeta';
import Billboard from '../components/Billboard';
import RoomsRow from '../components/RoomsRow';
import AmenitiesRow from '../components/AmenitiesRow';
import GalleryRow from '../components/GalleryRow';
import AttractionsRow from '../components/AttractionsRow';
import Faq from '../components/Faq';
import Cta from '../components/Cta';

export default function Home() {
  return (
    <div className="page">
      <Seo
        title="Best Hotel Near Hersheypark PA | Comfort Inn & Suites Hershey-Harrisburg"
        description="Comfort Inn & Suites Hershey-Harrisburg — free hot breakfast, indoor heated pool, a King Room with Jacuzzi & pet-friendly rooms, minutes from Hersheypark. Book direct for the best rate."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE.name,
          url: SITE.baseUrl,
        }}
      />
      <Billboard />
      <main className="rows">
        <RoomsRow />
        <AmenitiesRow />
        <AttractionsRow />
        <GalleryRow />
        <Faq />
        <Cta />
      </main>
    </div>
  );
}
