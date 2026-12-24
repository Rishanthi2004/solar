'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildWhatsAppUrl } from '../data/solarData';

interface SliderBrand {
  name: string;
  tag: string;
  logoSrc: string;
  sizeClass: string;
}

const SLIDER_BRANDS: SliderBrand[] = [
  {
    name: 'V-Guard',
    tag: 'Battery, Inverter & Lithium',
    logoSrc: '/brands/vguard.png',
    sizeClass: 'h-10 sm:h-12',
  },
  {
    name: 'Eastman',
    tag: 'Solar, Inverter & Lithium',
    logoSrc: '/brands/eastman.png',
    sizeClass: 'h-12 sm:h-14',
  },
  {
    name: 'Exide',
    tag: 'Battery & Inverter',
    logoSrc: '/brands/exide.png',
    sizeClass: 'h-8 sm:h-10',
  },
  {
    name: 'Amaron',
    tag: 'Battery & Inverter',
    logoSrc: '/brands/amaron.png',
    sizeClass: 'h-9 sm:h-11',
  },
  {
    name: 'SF Sonic',
    tag: 'Battery & Inverter',
    logoSrc: '/brands/sfsonic.png',
    sizeClass: 'h-7 sm:h-8',
  },
  {
    name: 'Torque Lithium',
    tag: 'Lithium Battery',
    logoSrc: '/brands/torque.png',
    sizeClass: 'h-11 sm:h-13',
  },
  {
    name: 'Luminous',
    tag: 'Solar & Inverter',
    logoSrc: '/brands/luminous.png',
    sizeClass: 'h-10 sm:h-12',
  },
  {
    name: 'UTL',
    tag: 'Solar & Inverter',
    logoSrc: '/brands/utl.png',
    sizeClass: 'h-9 sm:h-11',
  },
];

export const BrandSlider: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const [paused, setPaused] = useState(false);

  // Two identical halves, each containing two full sequences so ultra-wide screens never show a gap.
  const halfSequence = [...SLIDER_BRANDS, ...SLIDER_BRANDS];
  const repeated = [...halfSequence, ...halfSequence];

  useEffect(() => {
    if (shouldReduceMotion) return;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 48;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (el && !paused) {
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
  }, [paused, shouldReduceMotion]);

  return (
    <section
      id="brands"
      aria-label="Brands We Deal With"
      className="overflow-x-hidden border-b border-[#162B47]/8 bg-white py-10 sm:py-14"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: -48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8"
      >
        <h2 className="font-display text-xl font-bold tracking-tight text-[#162B47] sm:text-2xl">
          Brands We Deal With
        </h2>
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-2.5 h-0.5 w-16 origin-center rounded-full bg-gradient-to-r from-[#18756C] to-[#F2B035]"
        />
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: 56 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative mt-7 w-full overflow-hidden py-2"
      >
        {/* Edge fade directly into white background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div
          ref={trackRef}
          className={`flex w-max items-center gap-12 px-6 will-change-transform sm:gap-16 lg:gap-20 ${
            shouldReduceMotion ? 'mx-auto flex-wrap justify-center' : ''
          }`}
        >
          {repeated.map((brand, idx) => (
            <a
              key={`${brand.name}-${idx}`}
              href={buildWhatsAppUrl(
                `Hello Masimagam Solar & Batteries, I would like to enquire about ${brand.name} (${brand.tag}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              title={`${brand.name} — Chat on WhatsApp`}
              aria-label={`Enquire about ${brand.name} on WhatsApp`}
              className="inline-flex shrink-0 items-center justify-center transition-transform duration-200 hover:scale-108 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18756C]"
            >
              <img
                src={brand.logoSrc}
                alt={brand.name}
                loading="lazy"
                className={`w-auto object-contain select-none ${brand.sizeClass}`}
              />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
