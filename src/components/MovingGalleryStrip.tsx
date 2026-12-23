'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryLightbox } from './GalleryLightbox';

export const MovingGalleryStrip: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const stripItems = GALLERY_ITEMS.filter((item) => item.featuredInStrip);
  // Two identical halves internally for seamless infinite right-to-left scrolling
  const repeated = [...stripItems, ...stripItems];

  useEffect(() => {
    if (shouldReduceMotion) return;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 46;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (el && !paused && lightboxIndex === null) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current += speedPxPerSec * dt;
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          }
          el.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, lightboxIndex, shouldReduceMotion]);

  const handleOpenInLightbox = (itemId: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === itemId);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="our-products-projects"
      aria-label="Our Products and Projects"
      className="bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
          A Glimpse of Our Work
        </h2>
        <p className="mt-1.5 text-sm text-[#435B78] sm:text-base">
          Our products, installations and solar solutions.
        </p>
      </div>

      {/* Full-width single horizontal moving image strip — no cards, borders, or shadows */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative mt-8 w-full overflow-hidden"
      >
        <div
          ref={trackRef}
          className={`flex w-max items-center gap-4 px-4 will-change-transform sm:gap-5 ${
            shouldReduceMotion ? 'mx-auto flex-wrap justify-center' : ''
          }`}
        >
          {repeated.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => handleOpenInLightbox(item.id)}
              aria-label={`View ${item.caption}`}
              className="shrink-0 cursor-pointer overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18756C]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-44 w-auto rounded-xl object-cover transition-transform duration-300 hover:scale-[1.03] sm:h-52 lg:h-60"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18756C] transition-colors hover:text-[#162B47]"
        >
          <span>Explore Our Gallery →</span>
        </Link>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
};
