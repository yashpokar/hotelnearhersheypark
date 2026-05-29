import React from 'react';
import { BOOK_URL } from '../constants';

export default function Nav() {
  return (
    <nav id="nav">
      <div className="nav-brand">
        <img
          src="/images/img1.png"
          alt="Comfort Inn & Suites"
          style={{ height: 48, width: 'auto', display: 'block', borderRadius: 6 }}
        />
        <em style={{ marginTop: 4 }}>Hershey-Harrisburg · PA</em>
      </div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#gallery">Gallery</a>
        <a href="#amenities">Amenities</a>
        <a href="#rooms">Rooms</a>
        <a href="#location">Location</a>
      </div>
      <a className="nav-book" href={BOOK_URL} target="_blank" rel="noreferrer">
        <span>Book Direct</span>
      </a>
    </nav>
  );
}
