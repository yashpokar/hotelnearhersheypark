import React, { useCallback, useEffect } from 'react';
import { Shot } from '../data';
import { Close, ChevronLeft, ChevronRight } from '../icons';

type Props = {
  shots: Shot[];
  index: number;
  onClose: () => void;
  onNav: (next: number) => void;
};

export default function Lightbox({ shots, index, onClose, onNav }: Props) {
  const prev = useCallback(() => onNav((index - 1 + shots.length) % shots.length), [index, shots.length, onNav]);
  const next = useCallback(() => onNav((index + 1) % shots.length), [index, shots.length, onNav]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  const shot = shots[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.cap} onClick={onClose}>
      <button className="lb-close" aria-label="Close" onClick={onClose}>
        <Close />
      </button>
      <button
        className="lb-nav prev"
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
      >
        <ChevronLeft />
      </button>
      <img src={shot.src} alt={shot.cap} onClick={(e) => e.stopPropagation()} />
      <button
        className="lb-nav next"
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
      >
        <ChevronRight />
      </button>
      <div className="lb-cap">
        {shot.cap} · {index + 1} / {shots.length}
      </div>
    </div>
  );
}
