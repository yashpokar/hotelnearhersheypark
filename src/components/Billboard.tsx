import React from 'react';
import { Link } from 'react-router';
import { BOOK_URL, LOBBY_IMG } from '../constants';
import { Play, Info, Star } from '../icons';

export default function Billboard() {
  return (
    <section className="billboard" aria-label="Comfort Inn & Suites Hershey-Harrisburg">
      <div className="billboard-media" style={{ backgroundImage: `url(${LOBBY_IMG})` }} />
      <div className="billboard-vignette" aria-hidden />
      <div className="bb-content">
        <div className="bb-eyebrow eyebrow">Under New Management · 2026</div>
        <h1 className="bb-title">
          Your Hersheypark
          <em>Home Base</em>
        </h1>
        <div className="bb-meta">
          <span className="star">
            <Star /> 4.2
          </span>
          <span className="match">Top Rated</span>
          <span className="sep" />
          <span>56 Renovated Rooms</span>
          <span className="sep" />
          <span>10 min to Hersheypark</span>
          <span className="chip">Free Breakfast</span>
          <span className="chip">Indoor Pool</span>
        </div>
        <p className="bb-desc">
          Refreshed service, renewed energy, and the same prime location minutes from Hersheypark,
          Hershey's Chocolate World, and Pennsylvania's capital. Book direct for the best rate.
        </p>
        <div className="bb-actions">
          <a className="btn btn-play" href={BOOK_URL} target="_blank" rel="noreferrer">
            <Play /> Book Direct
          </a>
          <Link className="btn btn-info" to="/rooms">
            <Info /> Explore Rooms
          </Link>
        </div>
      </div>
      <div className="bb-scroll" aria-hidden>
        <span className="mouse" />
        Scroll
      </div>
    </section>
  );
}
