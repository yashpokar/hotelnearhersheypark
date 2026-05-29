import React from 'react';
import { Link } from 'react-router';
import { BOOK_URL, PHONE, PHONE_TEL, PRIVACY_URL } from '../constants';
import { ROOMS, ATTRACTIONS } from '../data';
import { Pin, Phone as PhoneIcon } from '../icons';

const year = 2026;

export default function Footer() {
  return (
    <footer className="footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Comfort Inn &amp; Suites Hershey-Harrisburg — site navigation and contact
      </h2>
      <div className="footer-inner">
        <div className="footer-cols">
          {/* Contact / NAP block — important for local SEO */}
          <div className="footer-col footer-nap">
            <Link className="footer-brand" to="/">
              <img src="/images/img9.png" alt="Comfort Inn & Suites Hershey-Harrisburg logo" />
              <span>
                Comfort Inn &amp; Suites
                <em>Hershey-Harrisburg</em>
              </span>
            </Link>
            <address>
              <a
                className="nap-line"
                href="https://maps.google.com/?q=7500+Allentown+Blvd+Harrisburg+PA+17112"
                target="_blank"
                rel="noreferrer"
              >
                <Pin />
                <span>
                  7500 Allentown Blvd,
                  <br />
                  Harrisburg, PA 17112
                </span>
              </a>
              <a className="nap-line" href={PHONE_TEL}>
                <PhoneIcon />
                <span>{PHONE}</span>
              </a>
            </address>
            <p className="footer-hours">
              Front desk open 24 hours · Check-in 3:00 PM · Check-out 11:00 AM
            </p>
            <a className="btn btn-book" href={BOOK_URL} target="_blank" rel="noreferrer">
              Book Direct · Best Rate
            </a>
          </div>

          <nav className="footer-col" aria-label="Rooms">
            <h3>Rooms &amp; Suites</h3>
            <ul>
              {ROOMS.map((r) => (
                <li key={r.slug}>
                  <Link to={`/rooms/${r.slug}`}>{r.name} near Hersheypark</Link>
                </li>
              ))}
              <li>
                <Link to="/rooms">View all rooms &amp; rates</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Attractions">
            <h3>Near Hersheypark</h3>
            <ul>
              {ATTRACTIONS.slice(0, 7).map((a) => (
                <li key={a.slug}>
                  <Link to={`/attractions/${a.slug}`}>
                    {a.name} <span className="muted">· {a.distance}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/attractions">All area attractions</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Hotel">
            <h3>Hotel</h3>
            <ul>
              <li>
                <Link to="/amenities">Free breakfast &amp; amenities</Link>
              </li>
              <li>
                <Link to="/gallery">Photo gallery</Link>
              </li>
              <li>
                <Link to="/area-guide">Hershey-Harrisburg area guide</Link>
              </li>
              <li>
                <Link to="/location">Location &amp; directions</Link>
              </li>
              <li>
                <Link to="/#faq">Frequently asked questions</Link>
              </li>
              <li>
                <a href={BOOK_URL} target="_blank" rel="noreferrer">
                  Reservations
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <p className="footer-seo">
          Comfort Inn &amp; Suites Hershey-Harrisburg is a pet-friendly hotel near Hersheypark in
          Harrisburg, PA, offering free hot breakfast, an indoor heated pool, a King Room with
          Jacuzzi, and free parking just off I-81 Exit 77 — minutes from Hersheypark, Hershey's
          Chocolate World, and Giant Center.
        </p>

        <div className="footer-bottom">
          <span>
            © {year} Choice Hotels International, Inc. Independently owned and operated. All rights
            reserved.
          </span>
          <span className="footer-bottom-links">
            <a href={PRIVACY_URL} target="_blank" rel="noreferrer">
              Privacy Policy
            </a>
            <Link to="/location">Sitemap</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
