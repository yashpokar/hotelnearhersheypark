import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useReveal } from '../hooks';
import { ChevronLeft, ChevronRight } from '../icons';

type RowProps = {
  eyebrow?: string;
  title: string;
  to?: string;
  exploreLabel?: string;
  children: React.ReactNode;
};

export default function Row({ eyebrow, title, to, exploreLabel = 'Explore all', children }: RowProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const reveal = useReveal<HTMLElement>();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };

  const page = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.82, behavior: 'smooth' });
  };

  return (
    <section className="row reveal" ref={reveal}>
      <div className="row-head">
        <h2 className="row-title">
          {eyebrow && <small>{eyebrow}</small>}
          {title}
        </h2>
        {to && (
          <Link className="row-explore" to={to}>
            {exploreLabel} ›
          </Link>
        )}
      </div>
      <div className="row-viewport">
        {!atStart && (
          <button className="row-arrow left" aria-label="Scroll left" onClick={() => page(-1)}>
            <ChevronLeft />
          </button>
        )}
        <div className="row-scroll" ref={scroller} onScroll={onScroll}>
          {children}
        </div>
        {!atEnd && (
          <button className="row-arrow right" aria-label="Scroll right" onClick={() => page(1)}>
            <ChevronRight />
          </button>
        )}
      </div>
    </section>
  );
}
