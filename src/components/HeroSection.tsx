'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';

const HERO_STRIP_IMAGES = [
  {
    src: '/images/real-rooftop-solar.webp',
    alt: 'Rooftop solar panel installation',
  },
  {
    src: '/gallery/showroom-full-interior-overview.jpg',
    alt: 'Masimagam Solar and Battery showroom in Thottiyam',
  },
  {
    src: '/gallery/showroom-solar-pump-and-panel-display.jpg',
    alt: 'Solar pump set and solar panel display in showroom',
  },
  {
    src: '/gallery/showroom-inverter-and-battery-shelves.jpg',
    alt: 'Inverters and batteries inside Masimagam showroom',
  },
  {
    src: '/gallery/showroom-exide-amaron-battery-display.jpg',
    alt: 'Exide and Amaron battery shelves in Masimagam showroom',
  },
  {
    src: '/images/real-eastman-inverter-lithium.jpg',
    alt: 'Eastman solar inverter and lithium battery',
  },
];

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);

  const repeated = [...HERO_STRIP_IMAGES, ...HERO_STRIP_IMAGES];

  useEffect(() => {
    if (shouldReduceMotion) return;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 36;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (el) {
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
  }, [shouldReduceMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[540px] items-center overflow-hidden bg-[#0F2038] pb-16 pt-28 text-white sm:min-h-[600px] sm:pb-20 sm:pt-32"
    >
      {/* Continuous Horizontal Moving Background Photo Strip */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          ref={trackRef}
          className="flex h-full w-max items-stretch will-change-transform"
        >
          {repeated.map((img, idx) => (
            <div
              key={`${img.src}-${idx}`}
              className="h-full w-[78vw] shrink-0 overflow-hidden sm:w-[50vw] lg:w-[36vw]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#0F2038]/92 via-[#13333D]/78 to-[#162B47]/52"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
          >
            Looking for Solar Panels or a Good Battery?
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-pretty mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            We help you find the right solar and battery solutions for your home, shop and
            agricultural needs.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/products"
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#F2B035] px-6 py-3 text-sm font-semibold text-[#0F2038] shadow-sm transition-colors hover:bg-[#E89B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#3EC0B2]/70 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <PhoneCall className="h-4 w-4 text-[#F2B035]" />
              <span>Contact Us</span>
            </Link>
          </motion.div>
        </div>
      </div>

      <span className="sr-only">{BUSINESS_INFO.name}</span>
    </section>
  );
};
