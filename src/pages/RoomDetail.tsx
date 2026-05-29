import React from 'react';
import { Link, useParams } from 'react-router';
import { getRoom, ROOMS } from '../data';
import { BOOK_URL, PHONE, PHONE_TEL } from '../constants';
import { FeatureIcon } from '../icons';
import Seo from '../seo/Seo';
import { SITE, abs, breadcrumbLd } from '../seo/siteMeta';
import NotFound from './NotFound';

export default function RoomDetail() {
  const { slug } = useParams();
  const room = slug ? getRoom(slug) : undefined;
  if (!room) return <NotFound />;

  const others = ROOMS.filter((r) => r.slug !== room.slug).slice(0, 4);

  return (
    <div className="page">
      <Seo
        title={`${room.name} | Comfort Inn & Suites Hershey-Harrisburg`}
        description={room.blurb}
        path={`/rooms/${room.slug}`}
        image={room.hero}
        type="product"
        jsonLd={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Rooms', path: '/rooms' },
            { name: room.name, path: `/rooms/${room.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'HotelRoom',
            name: room.name,
            description: room.description.join(' '),
            image: abs(room.hero),
            bed: room.bed,
            occupancy: { '@type': 'QuantitativeValue', maxValue: parseInt(room.occupancy, 10) || 2 },
            amenityFeature: room.features.map((f) => ({
              '@type': 'LocationFeatureSpecification',
              name: f,
              value: true,
            })),
            isPartOf: { '@type': 'Hotel', name: SITE.name, url: SITE.baseUrl },
          },
        ]}
      />
      <section className="rd-hero">
        <div className="rd-hero-bg" style={{ backgroundImage: `url(${room.hero})` }} />
        <div className="rd-hero-inner">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/rooms">Rooms</Link>
            <span className="sep">/</span>
            <span className="cur">{room.name}</span>
          </nav>
          <div className="eyebrow">{room.tag}</div>
          <h1>{room.name}</h1>
          <div className="rd-meta">
            <span>{room.bed}</span>
            <span className="sep" />
            <span>Sleeps {room.occupancy.replace(' Guests', '')}</span>
          </div>
        </div>
      </section>

      <div className="rd-body">
        <div className="rd-main">
          <h2 className="serif">About this room</h2>
          {room.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2 className="serif" style={{ marginTop: 36 }}>
            Room features
          </h2>
          <div className="rd-feats">
            {room.features.map((f) => (
              <div className="rd-feat" key={f}>
                <span className="rd-feat-ic">
                  <FeatureIcon label={f} />
                </span>
                <span className="rd-feat-label">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="rd-aside">
          <h2 className="serif" style={{ fontSize: '1.5rem', marginBottom: 6 }}>
            Reserve this room
          </h2>
          <div className="sub">
            Best available rate when you book direct — no third-party fees.
          </div>
          <a className="btn btn-book" href={BOOK_URL} target="_blank" rel="noreferrer">
            Book on Choice Hotels
          </a>
          <a className="btn btn-outline" href={PHONE_TEL}>
            Call {PHONE}
          </a>
          <ul>
            <li>
              <span>Bed</span> <b>{room.bed}</b>
            </li>
            <li>
              <span>Occupancy</span> <b>{room.occupancy}</b>
            </li>
            <li>
              <span>Breakfast</span> <b>Included</b>
            </li>
            <li>
              <span>Parking &amp; WiFi</span> <b>Free</b>
            </li>
          </ul>
        </aside>
      </div>

      <section className="rows" style={{ marginTop: 0 }}>
        <div className="row">
          <div className="row-head">
            <h2 className="row-title">
              <small>Keep Exploring</small>
              More Rooms &amp; Suites
            </h2>
            <Link className="row-explore" to="/rooms" style={{ opacity: 1, transform: 'none' }}>
              View all ›
            </Link>
          </div>
          <div className="row-viewport">
            <div className="row-scroll">
              {others.map((r) => (
                <Link className="r-card" to={`/rooms/${r.slug}`} key={r.slug}>
                  <img src={r.hero} alt={r.name} loading="lazy" />
                  <div className="r-overlay">
                    <div className="r-tag">{r.badge ?? r.tag}</div>
                    <h3 className="r-title">{r.name}</h3>
                    <div className="r-reveal">
                      <span className="r-cta">
                        View room <span className="arrow">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
