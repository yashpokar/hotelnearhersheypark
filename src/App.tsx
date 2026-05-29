import React from 'react';
import { useSiteEffects } from './useSiteEffects';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Gallery from './components/Gallery';
import Amenities from './components/Amenities';
import Rooms from './components/Rooms';
import Location from './components/Location';
import SeoBlock from './components/SeoBlock';
import Faq from './components/Faq';
import Cta from './components/Cta';
import Footer from './components/Footer';

export default function App() {
  useSiteEffects();

  return (
    <>
      <div className="cursor" id="cursor" />
      <div className="cursor-ring" id="cursorRing" />

      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Gallery />
      <Amenities />
      <Rooms />
      <Location />
      <SeoBlock />
      <Faq />
      <Cta />
      <Footer />
    </>
  );
}
