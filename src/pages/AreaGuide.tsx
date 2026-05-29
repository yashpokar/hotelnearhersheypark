import React from 'react';
import { Link } from 'react-router';
import PageHero from '../components/PageHero';
import Cta from '../components/Cta';
import { DRIVE_TIMES, SEASONS, DINING, DAY_TRIPS, FAMILY_TIPS } from '../data';
import { LOBBY_IMG } from '../constants';
import Seo from '../seo/Seo';
import { breadcrumbLd } from '../seo/siteMeta';

export default function AreaGuide() {
  return (
    <div className="page">
      <Seo
        title="Hershey-Harrisburg Area Guide | Comfort Inn & Suites Hershey-Harrisburg"
        description="How to get here, when to visit Hersheypark, where to eat, and the best day trips — a complete visitor guide to the Hershey-Harrisburg area from your hotel near Hersheypark."
        path="/area-guide"
        jsonLd={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Area Guide', path: '/area-guide' },
        ])}
      />
      <PageHero
        eyebrow="Plan Your Trip"
        title={
          <>
            Hershey-Harrisburg <em>Area Guide</em>
          </>
        }
        lead="Everything you need to plan the perfect visit — how to get here, when to go, where to eat, and the best day trips within an hour of the hotel."
        bg={LOBBY_IMG}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Area Guide' }]}
      />

      <div className="guide">
        <section className="guide-block">
          <h2 className="guide-h">
            Getting Here &amp; <em>Around</em>
          </h2>
          <p className="guide-sub">
            We're located at 7500 Allentown Blvd, just off I-81 Exit 77 — with quick access to I-83
            and US-322. A car is the most practical way to explore the area. Approximate drive times:
          </p>
          <div className="info-grid">
            {DRIVE_TIMES.map((d) => (
              <div className="drive-card" key={d.city}>
                <span className="city">{d.city}</span>
                <span className="time">{d.time}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="guide-block">
          <h2 className="guide-h">
            Seasons at <em>Hersheypark</em>
          </h2>
          <p className="guide-sub">
            Hersheypark runs in distinct seasonal formats. Dates are approximate — confirm on the
            official Hersheypark calendar before you book.
          </p>
          <div className="season-grid">
            {SEASONS.map((s) => (
              <div className="season-card" key={s.name}>
                <h3>{s.name}</h3>
                <div className="when">{s.when}</div>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="guide-block">
          <h2 className="guide-h">
            Where to <em>Eat</em>
          </h2>
          <p className="guide-sub">
            A mix of local landmarks and reliable favorites around Hershey and Harrisburg.
          </p>
          <div className="dining-grid">
            {DINING.map((d) => (
              <div className="dining-card" key={d.name}>
                <div className="dtop">
                  <h3>{d.name}</h3>
                  <span className="area">{d.area}</span>
                </div>
                <div className="cuisine">{d.cuisine}</div>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="guide-block">
          <h2 className="guide-h">
            Day Trips Within <em>an Hour</em>
          </h2>
          <div className="trip-list">
            {DAY_TRIPS.map((t) => (
              <div className="trip-row" key={t.name}>
                <span className="tname">
                  {t.name}
                  <span className="ttime">{t.time}</span>
                </span>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="guide-block">
          <h2 className="guide-h">
            Family <em>Tips</em>
          </h2>
          <ul className="tips-list">
            {FAMILY_TIPS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p style={{ marginTop: 28, fontSize: '0.9rem', color: 'var(--muted)' }}>
            Browse <Link to="/attractions" style={{ color: 'var(--gold)' }}>all area attractions</Link>{' '}
            or <Link to="/rooms" style={{ color: 'var(--gold)' }}>find your room</Link> to start
            planning.
          </p>
        </section>
      </div>
      <Cta />
    </div>
  );
}
