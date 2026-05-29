import React from 'react';
import { Link } from 'react-router';
import PageHero from '../components/PageHero';
import Cta from '../components/Cta';
import { ROOMS } from '../data';
import { LOBBY_IMG } from '../constants';
import Seo from '../seo/Seo';
import { breadcrumbLd, itemListLd } from '../seo/siteMeta';

export default function RoomsPage() {
  return (
    <div className="page">
      <Seo
        title="Rooms & Suites Near Hersheypark | Comfort Inn & Suites Hershey-Harrisburg"
        description="Newly renovated rooms and suites near Hersheypark — including a King Room with Jacuzzi and a mobility-accessible room. Free hot breakfast, WiFi, and parking included."
        path="/rooms"
        jsonLd={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Rooms & Suites', path: '/rooms' },
          ]),
          itemListLd(
            'Rooms & Suites',
            ROOMS.map((r) => ({ name: r.name, path: `/rooms/${r.slug}` }))
          ),
        ]}
      />
      <PageHero
        eyebrow="Accommodations"
        title={
          <>
            Rooms &amp; <em>Suites</em>
          </>
        }
        lead="Every room was fully renovated in 2024 and comes with free hot breakfast, free WiFi, and free parking as standard. Find the perfect fit for your Hersheypark stay."
        bg={LOBBY_IMG}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Rooms & Suites' }]}
      />
      <div className="grid grid-rooms">
        {ROOMS.map((r) => (
          <article className="room-tile" key={r.slug}>
            <div className="room-tile-img">
              {r.badge && <span className="room-tile-badge">{r.badge}</span>}
              <img src={r.hero} alt={r.name} loading="lazy" />
            </div>
            <div className="room-tile-body">
              <div className="room-tile-tag">{r.tag}</div>
              <h3>{r.name}</h3>
              <p>{r.blurb}</p>
              <div className="room-tile-specs">
                <span>
                  <b>{r.bed}</b>
                </span>
                <span>{r.occupancy}</span>
              </div>
              <div className="room-tile-foot">
                <span className="rate-note">Best rate when you book direct</span>
                <Link className="link-arrow" to={`/rooms/${r.slug}`}>
                  View room →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <Cta />
    </div>
  );
}
