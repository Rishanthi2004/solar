import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BatteryCharging,
  Compass,
  ExternalLink,
  Instagram,
  Layers,
  MapPin,
  Star,
  Video,
  Wrench,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';
import { ResilientImage } from './ResilientImage';

const ABOUT_HIGHLIGHTS = [
  {
    id: 'equipment',
    title: 'Multi-Brand Supply',
    icon: Layers,
    detail:
      'Authorized multi-brand solar panels, batteries, UPS (Online/Offline), inverters, DC Home / RO, CCTV installation, and solar pump sets.',
  },
  {
    id: 'systems',
    title: 'On-Grid & Off-Grid',
    icon: BatteryCharging,
    detail:
      'Grid-tied bill reduction setups and battery-backed systems tailored to local power conditions.',
  },
  {
    id: 'guidance',
    title: 'Local Sizing Guidance',
    icon: Compass,
    detail:
      'Clear component matching based on your home appliances, shop load, or farm pump HP.',
  },
  {
    id: 'projects',
    title: 'Mini & Major Projects',
    icon: Wrench,
    detail:
      'Direct support from enquiry through setup for mini and major solar projects across homes, businesses, and farms.',
  },
];

export const AboutSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ABOUT_HIGHLIGHTS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const selectedHighlight =
    ABOUT_HIGHLIGHTS.find((item) => item.id === selectedId) ?? ABOUT_HIGHLIGHTS[0];

  return (
    <section id="about" className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#162B47]/10 bg-[#F4F7FA]">
              <ResilientImage
                src="/src/assets/images/about_solar_engineering_1797587188974.jpg"
                alt="Clean indoor solar hybrid inverter and battery storage system overlooking rooftop solar panels"
                className="h-72 w-full flex-1 object-cover transition-transform duration-500 group-hover:scale-105 lg:h-full"
                fallbackTitle="Solar Equipment & Systems"
              />
              <div className="border-t border-[#162B47]/10 bg-[#162B47] px-5 py-3.5 text-white">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                  <div>
                    <p className="text-xs text-white/95">{BUSINESS_INFO.shortAddress}</p>
                    <p className="mt-0.5 text-[11px] text-white/70">{BUSINESS_INFO.addressNote}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Content Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#18756C]">
                About Us · {BUSINESS_INFO.dealsIn}
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-[#162B47] sm:text-4xl">
                Powering a Smarter Tomorrow
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#435B78]">
                {BUSINESS_INFO.overview}
              </p>

              {/* Social Updates & Local Promo Links */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#18756C] sm:text-sm">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#162B47] hover:underline"
                >
                  <Instagram className="h-4 w-4 shrink-0" />
                  <span>Stock updates on Instagram</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
                <span aria-hidden="true" className="hidden text-[#162B47]/25 sm:inline">
                  ·
                </span>
                <a
                  href={BUSINESS_INFO.facebookVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-[#162B47] hover:underline"
                >
                  <Video className="h-4 w-4 shrink-0" />
                  <span>Masi Magam Solar Thottiyam video on Facebook</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              </div>

              {/* Verified Operational Figures */}
              <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#162B47]/10 py-5">
                {[
                  { value: '6', label: 'Product Lines', isRating: false },
                  {
                    value: BUSINESS_INFO.rating,
                    label: BUSINESS_INFO.ratingSource,
                    isRating: true,
                  },
                  { value: 'Mon–Sun', label: BUSINESS_INFO.hours, isRating: false },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                  >
                    <p className="flex items-center gap-1.5 font-display text-xl font-bold tabular-nums text-[#162B47] sm:text-2xl">
                      {stat.isRating && (
                        <Star
                          className="h-4 w-4 fill-[#F2B035] text-[#F2B035] sm:h-5 sm:w-5"
                          aria-hidden="true"
                        />
                      )}
                      <span>{stat.value}</span>
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#5A708B]">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-[#5A708B]">{BUSINESS_INFO.ratingNote}</p>

              {/* Brands We Deal In (from business card) */}
              <div className="mt-5 rounded-xl border border-[#162B47]/10 bg-[#F4F7FA] px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#D4881C]">
                  Brands We Deal In
                </p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#233E63] sm:text-sm">
                  {BUSINESS_INFO.brands.join(' · ')}
                </p>
              </div>

              {/* Interactive Feature Highlights with layoutId */}
              <div className="mt-5">
                <div className="grid grid-cols-2 gap-2.5">
                  {ABOUT_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    const active = item.id === selectedId;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                        onClick={() => setSelectedId(item.id)}
                        className={`relative flex min-h-[46px] items-center gap-2.5 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27A59A] ${
                          active
                            ? 'border-[#27A59A] text-[#162B47]'
                            : 'border-[#162B47]/12 bg-[#F4F7FA] text-[#435B78] hover:border-[#162B47]/25'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="about-highlight-bg"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 bg-[#E7F5F3]"
                          />
                        )}
                        <Icon
                          className={`relative z-10 h-4 w-4 shrink-0 ${
                            active ? 'text-[#18756C]' : 'text-[#5A708B]'
                          }`}
                        />
                        <span className="relative z-10 text-xs font-semibold sm:text-sm">
                          {item.title}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-3 min-h-[72px] rounded-xl border border-[#162B47]/10 bg-[#F4F7FA] px-5 py-3.5">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={selectedHighlight.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm leading-relaxed text-[#2C435E]"
                    >
                      {selectedHighlight.detail}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
