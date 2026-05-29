import React from 'react';
import { Link } from 'react-router';

type Crumb = { label: string; to?: string };

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  bg?: string;
  crumbs?: Crumb[];
};

export default function PageHero({ eyebrow, title, lead, bg, crumbs }: Props) {
  return (
    <header className="page-hero">
      {bg && <div className="page-hero-bg" style={{ backgroundImage: `url(${bg})` }} />}
      <div className="page-hero-inner">
        {crumbs && (
          <nav className="crumb" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="sep">/</span>}
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span className="cur">{c.label}</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  );
}
