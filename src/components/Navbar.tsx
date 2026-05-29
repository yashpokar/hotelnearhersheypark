import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useNavSolid } from '../hooks';
import { BOOK_URL, PHONE, PHONE_TEL } from '../constants';
import { Phone } from '../icons';

const links = [
  { to: '/rooms', label: 'Rooms' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/attractions', label: 'Attractions' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/area-guide', label: 'Area Guide' },
  { to: '/location', label: 'Location' },
];

export default function Navbar() {
  const solid = useNavSolid();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return (
    <>
      <header className={`nav${solid || open ? ' solid' : ''}`}>
        <Link className="nav-brand" to="/" aria-label="Comfort Inn & Suites Hershey-Harrisburg — home">
          <img src="/images/img1.png" alt="" />
          <span className="bw">
            <strong>Comfort Inn</strong>
            <span>Hershey · Harrisburg</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-right">
          <a className="nav-phone" href={PHONE_TEL}>
            <Phone />
            <span>{PHONE}</span>
          </a>
          <a className="btn btn-book" href={BOOK_URL} target="_blank" rel="noreferrer">
            Book Now
          </a>
          <button
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to}>
            {l.label}
          </NavLink>
        ))}
        <a className="btn btn-book" href={BOOK_URL} target="_blank" rel="noreferrer">
          Book Direct · Best Rate
        </a>
      </div>
    </>
  );
}
