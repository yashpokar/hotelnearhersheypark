import React from 'react';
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
