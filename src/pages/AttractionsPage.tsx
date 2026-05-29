import React, { useState } from 'react';
import { Link } from 'react-router';
import PageHero from '../components/PageHero';
import Cta from '../components/Cta';
import { ATTRACTIONS } from '../data';
import { LOBBY_IMG } from '../constants';

const FILTERS = ['All', 'Hershey', 'Harrisburg'] as const;
type Filter = (typeof FILTERS)[number];

export default function AttractionsPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const list = ATTRACTIONS.filter((a) => filter === 'All' || a.area === filter);

  return (
    <div className="page">
      <PageHero
        eyebrow="Explore the Area"
        title={
          <>
            Things to Do Near <em>Hersheypark</em>
          </>
        }
        lead="From world-class roller coasters to museums, gardens, and the Pennsylvania State Capitol — the best of Hershey and Harrisburg is all within a short drive of the hotel."
        bg={LOBBY_IMG}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Attractions' }]}
      />

      <div className="area-tabs">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`area-tab${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'All' ? 'All Attractions' : f}
          </button>
        ))}
      </div>

      <div className="grid grid-attractions">
        {list.map((a) => (
          <article className="attr-card" key={a.slug}>
            <div className="attr-top">
              <span className="attr-type">{a.type}</span>
              <span className="attr-dist">{a.distance}</span>
            </div>
            <h3>{a.name}</h3>
            <p>{a.blurb}</p>
            <Link className="link-arrow" to={`/attractions/${a.slug}`}>
              Plan your visit →
            </Link>
          </article>
        ))}
      </div>
      <Cta />
    </div>
  );
}
