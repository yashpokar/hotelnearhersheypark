import React from 'react';
import { Link } from 'react-router';
import PageHero from '../components/PageHero';
import Cta from '../components/Cta';
import { ATTRACTIONS } from '../data';
import { BOOK_URL, LOBBY_IMG } from '../constants';
import Seo from '../seo/Seo';
import { breadcrumbLd } from '../seo/siteMeta';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3041.8!2d-76.805!3d40.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c8b5f55d99d3e5%3A0x6b7fd2c8ca248b29!2s7500%20Allentown%20Blvd%2C%20Harrisburg%2C%20PA%2017112!5e0!3m2!1sen!2sus!4v1';

export default function LocationPage() {
  return (
    <div className="page">
      <Seo
        title="Location & Directions — Minutes from Hersheypark | Comfort Inn & Suites Hershey-Harrisburg"
        description="7500 Allentown Blvd, Harrisburg, PA 17112 — just off I-81 Exit 77, about 10 minutes from Hersheypark. Get directions and book your stay direct."
        path="/location"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Location', path: '/location' },
        ])}
      />
      <PageHero
        eyebrow="Getting Here"
        title={
          <>
            Minutes from <em>Hersheypark</em>
          </>
        }
        lead="Ideally positioned just off I-81 Exit 77 — close to the action, far enough for a quiet night's sleep."
        bg={LOBBY_IMG}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Location' }]}
      />

      <div className="location">
        <iframe
          title="Map to Comfort Inn & Suites Hershey-Harrisburg"
          src={MAP_SRC}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="loc-body">
          <div className="eyebrow">Address</div>
          <h2>
            7500 Allentown Blvd,
            <br />
            <em>Harrisburg, PA</em>
          </h2>
          <div className="loc-addr">
            <strong>Comfort Inn &amp; Suites Hershey-Harrisburg</strong>
            <br />
            7500 Allentown Blvd, Harrisburg, PA 17112
            <br />
            Just off I-81, Exit 77 · (717) 652-0101
            <br />
            Check-in 3:00 PM · Check-out 11:00 AM
          </div>
          <div className="loc-actions">
            <a className="btn btn-book" href={BOOK_URL} target="_blank" rel="noreferrer">
              Book Your Stay
            </a>
            <a
              className="btn btn-outline"
              href="https://maps.google.com/?q=7500+Allentown+Blvd+Harrisburg+PA+17112"
              target="_blank"
              rel="noreferrer"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>

      <section className="rows" style={{ marginTop: 24 }}>
        <div className="row">
          <div className="row-head">
            <h2 className="row-title">
              <small>What's Nearby</small>
              Attractions Close By
            </h2>
            <Link className="row-explore" to="/attractions" style={{ opacity: 1, transform: 'none' }}>
              View all ›
            </Link>
          </div>
          <div className="row-viewport">
            <div className="row-scroll">
              {ATTRACTIONS.slice(0, 10).map((a, i) => (
                <Link className="t-card" to={`/attractions/${a.slug}`} key={a.slug}>
                  <span className="t-num">{i + 1}</span>
                  <div className="t-tile">
                    <div className="t-type">{a.type}</div>
                    <div className="t-name">{a.name}</div>
                    <div className="t-dist">▸ {a.distance}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </div>
  );
}
