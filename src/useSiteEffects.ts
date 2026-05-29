import { useEffect } from 'react';

/**
 * Ports the original page's vanilla-JS interactivity into a single React effect:
 *  - a gold dot + trailing ring custom cursor
 *  - the nav bar background toggle on scroll
 *  - IntersectionObserver reveal-on-scroll for cards
 */
export function useSiteEffects() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    const nav = document.getElementById('nav');

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursor) {
        cursor.style.left = mx + 'px';
        cursor.style.top = my + 'px';
      }
    };

    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring) {
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
      }
      rafId = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      if (ring) {
        ring.style.opacity = '0.25';
        ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
      }
    };
    const onLeave = () => {
      if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      if (ring) {
        ring.style.opacity = '0.6';
        ring.style.transform = 'translate(-50%,-50%) scale(1)';
      }
    };

    const onScroll = () => {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
    };

    document.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll);
    rafId = requestAnimationFrame(animate);

    const interactive = Array.from(document.querySelectorAll('a,button'));
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            setTimeout(() => {
              target.style.opacity = '1';
              target.style.transform = 'translateY(0)';
            }, i * 70);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const revealable = Array.from(
      document.querySelectorAll('.amenity,.room-card,.nearby-item,.mosaic-item')
    ) as HTMLElement[];
    revealable.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.65s ease,transform 0.65s ease';
      obs.observe(el);
    });

    return () => {
      document.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
      obs.disconnect();
    };
  }, []);
}
