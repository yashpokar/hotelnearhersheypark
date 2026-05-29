import React from 'react';
import { Link, useParams } from 'react-router';
import { getAttraction, ATTRACTIONS } from '../data';
import { BOOK_URL } from '../constants';
import Seo from '../seo/Seo';
import { breadcrumbLd } from '../seo/siteMeta';
import NotFound from './NotFound';

export default function AttractionDetail() {
  const { slug } = useParams();
  const a = slug ? getAttraction(slug) : undefined;
  if (!a) return <NotFound />;

  const related = ATTRACTIONS.filter((x) => x.slug !== a.slug && x.area === a.area).slice(0, 4);

  return (
    <div className="page">
      <Seo
        title={`${a.name} — ${a.distance} from Comfort Inn & Suites Hershey-Harrisburg`}
        description={a.blurb}
        path={`/attractions/${a.slug}`}
        jsonLd={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Attractions', path: '/attractions' },
            { name: a.name, path: `/attractions/${a.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'TouristAttraction',
            name: a.name,
            description: a.description.join(' '),
            url: a.website,
            address: {
              '@type': 'PostalAddress',
              addressLocality: a.area,
              addressRegion: 'PA',
              addressCountry: 'US',
            },
          },
        ]}
      />
      <section className="attr-hero">
        <span className="attr-hero-ghost" aria-hidden>
          {a.area}
        </span>
        <div className="attr-hero-inner">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/attractions">Attractions</Link>
            <span className="sep">/</span>
            <span className="cur">{a.name}</span>
          </nav>
          <div className="eyebrow">{a.type}</div>
          <h1>{a.name}</h1>
          <div className="attr-badges">
            <span>
              <b>{a.distance}</b> from the hotel
            </span>
            <span>·</span>
            <span>{a.area}, PA</span>
          </div>
        </div>
      </section>

      <div className="attr-body">
        <div className="attr-main">
          <h2 className="serif">Overview</h2>
          {a.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2 className="serif">Highlights</h2>
          <ul className="hl-list">
            {a.highlights.map((h) => (
              <li key={h}>
                <span className="tick">✦</span>
                {h}
              </li>
            ))}
          </ul>

          <div className="tip-callout">
            <div className="tip-label">Insider tip from the front desk</div>
            <p>{a.tip}</p>
          </div>
        </div>

        <aside className="rd-aside">
          <h2 className="serif" style={{ fontSize: '1.3rem', marginBottom: 16 }}>
            Good to know
          </h2>
          <ul className="gtk">
            {a.goodToKnow.map((g) => (
              <li key={g.label}>
                <span className="k">{g.label}</span>
                <span className="v">{g.value}</span>
              </li>
            ))}
          </ul>
          <a
            className="btn btn-outline"
            href={a.website}
            target="_blank"
            rel="noreferrer"
            style={{ width: '100%', marginTop: 22 }}
          >
            Visit official website ↗
          </a>
          <a
            className="btn btn-book"
            href={BOOK_URL}
            target="_blank"
            rel="noreferrer"
            style={{ width: '100%', marginTop: 12 }}
          >
            Book your stay nearby
          </a>
          <p style={{ fontSize: '0.72rem', color: 'var(--dim)', marginTop: 14, lineHeight: 1.6 }}>
            Hours, pricing and seasons are approximate — please confirm on the official site before
            you visit.
          </p>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="rows" style={{ marginTop: 0 }}>
          <div className="row">
            <div className="row-head">
              <h2 className="row-title">
                <small>Nearby</small>
                More to Explore in {a.area}
              </h2>
              <Link className="row-explore" to="/attractions" style={{ opacity: 1, transform: 'none' }}>
                View all ›
              </Link>
            </div>
            <div className="row-viewport">
              <div className="row-scroll">
                {related.map((r, i) => (
                  <Link className="t-card" to={`/attractions/${r.slug}`} key={r.slug}>
                    <span className="t-num">{i + 1}</span>
                    <div className="t-tile">
                      <div className="t-type">{r.type}</div>
                      <div className="t-name">{r.name}</div>
                      <div className="t-dist">▸ {r.distance}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
