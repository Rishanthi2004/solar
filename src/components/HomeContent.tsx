'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Camera,
  Droplets,
  Headset,
  Layers,
  Network,
  Phone,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/solarData';
import { BackupCalculatorSection } from './BackupCalculatorSection';
import { BrandSlider } from './BrandSlider';
import { HeroSection } from './HeroSection';
import { MovingGalleryStrip } from './MovingGalleryStrip';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const MAIN_PRODUCTS = [
  {
    name: 'Solar Panels',
    description: 'Generate electricity from sunlight and use it for your everyday needs.',
    image: '/images/real-rooftop-solar.webp',
    category: 'Solar Panels',
  },
  {
    name: 'Batteries',
    description: 'Choose a battery that suits your power backup requirements.',
    image: '/images/real-sfsonic-battery.avif',
    category: 'Batteries',
  },
  {
    name: 'Lithium Batteries',
    description: 'Compact lithium batteries suited for regular daily charging and backup.',
    image: '/images/real-eastman-inverter-lithium.jpg',
    category: 'Lithium Batteries',
  },
  {
    name: 'Solar Inverters',
    description: 'Run your home lights, fans and appliances using solar and battery power.',
    image: '/images/real-sunora-inverter.jpg',
    category: 'Solar Inverters',
  },
  {
    name: 'UPS Systems',
    description: 'Keep your essential electrical devices running during power cuts.',
    image: '/images/real-online-ups.jpg',
    category: 'UPS Systems',
  },
  {
    name: 'Solar Pump Sets',
    description: 'Solar-powered pumping solutions for agricultural water needs.',
    image: '/gallery/showroom-solar-pump-and-panel-display.jpg',
    category: 'Solar Pump Sets',
  },
];

const HOME_SERVICES = [
  {
    title: 'Solar Installation',
    description: 'Clean rooftop solar panel setup for houses, shops and offices.',
    icon: Sun,
  },
  {
    title: 'On-grid & Off-grid Systems',
    description: 'Grid-connected setups or battery-backed systems for power cuts.',
    icon: Network,
  },
  {
    title: 'CCTV Installation',
    description: 'Security camera setup with backup power for homes and shops.',
    icon: Camera,
  },
  {
    title: 'DC Home / RO Solutions',
    description: 'DC home lighting and RO water purifier power setups.',
    icon: Droplets,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    step: '01',
    title: 'Quality Products',
    description: 'Panels, batteries, inverters and pumps from known brands.',
    icon: ShieldCheck,
  },
  {
    step: '02',
    title: 'Multiple Trusted Brands',
    description: 'Compare different battery and inverter brands in one store.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'Home & Commercial Solutions',
    description: 'Setups planned for houses, shops, offices and farms.',
    icon: Building2,
  },
  {
    step: '04',
    title: 'Customer Enquiry Support',
    description: 'Talk directly with us to pick what fits your daily usage.',
    icon: Headset,
  },
];

export const HomeContent: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Moving Brand Banner */}
      <BrandSlider />

      {/* 3. Our Main Products (6 cards) */}
      <section className="overflow-x-hidden bg-[#F4F7FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -64 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
                Take a Look at What We Offer
              </h2>
              <p className="mt-1.5 text-sm text-[#435B78]">
                Solar panels, batteries, inverters, UPS units and farm pump sets.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 64 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="self-start sm:self-auto"
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#18756C] transition-colors hover:text-[#162B47]"
              >
                <span>See All Products</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_PRODUCTS.map((product, idx) => {
              const fromLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={product.name}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: fromLeft ? -72 : 72,
                          y: 22,
                          rotateY: fromLeft ? -12 : 12,
                          scale: 0.74,
                        }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0, rotateY: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.16 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  transition={{
                    duration: 0.58,
                    delay: (idx % 3) * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: 'center center' }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#162B47]/10 border-t-2 border-t-transparent bg-white shadow-2xs transition-all duration-300 hover:border-[#27A59A]/45 hover:border-t-[#18756C] hover:shadow-xl"
                >
                  <div>
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-[#EEF3F8]">
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        fallbackTitle={product.name}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-bold text-[#162B47] transition-colors duration-200 group-hover:text-[#18756C]">
                        {product.name}
                      </h3>
                      <p className="text-pretty mt-1.5 text-sm leading-relaxed text-[#435B78]">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      href={`/products?category=${encodeURIComponent(product.category)}`}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#162B47]/15 bg-[#F4F7FA] px-4 py-2 text-xs font-semibold text-[#162B47] transition-all duration-200 hover:border-[#18756C] hover:bg-[#18756C] hover:text-white"
                    >
                      <span>View Details</span>
                      <motion.span
                        aria-hidden="true"
                        animate={shouldReduceMotion ? undefined : { x: [0, 3, 0] }}
                        transition={{
                          duration: 1.8,
                          delay: idx * 0.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="inline-flex"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.span>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#27A59A]/25 bg-white p-6 shadow-2xs transition-shadow duration-300 hover:shadow-md sm:flex-row sm:items-center sm:p-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="font-display text-lg font-bold text-[#162B47] sm:text-xl">
                Compare Battery &amp; Inverter Models
              </h3>
              <p className="mt-1 text-sm text-[#435B78]">
                Check available Eastman and V-Guard models, capacities, voltages and warranty
                details.
              </p>
            </motion.div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <Link
                href="/products#brand-catalogue"
                className="cta-shimmer group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#F2B035] px-5 py-2.5 text-sm font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
              >
                <span>View Model Catalogue</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Battery Backup Calculator */}
      <BackupCalculatorSection />

      {/* 5. Our Services (4 clean cards) */}
      <section className="relative overflow-hidden bg-[#0F2038] py-16 sm:py-20">
        {/* Background Solar, Inverter & Battery Photo */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/images/services-solar-battery-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0F2038]/85 via-[#13333D]/76 to-[#0E4D45]/82"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -64 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                How We Can Help
              </h2>
              <p className="mt-1.5 text-sm text-white/85">
                Sales, installation and service support from our store in Thottiyam.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 64 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="self-start sm:self-auto"
            >
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2B035] transition-colors hover:text-white"
              >
                <span>See All Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          scale: 0.62,
                          y: 26,
                          rotateX: 16,
                        }
                  }
                  whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -7, scale: 1.02 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: 'center center' }}
                  className="group rounded-2xl border border-white/25 border-t-2 border-t-[#27A59A] bg-white/95 p-6 shadow-md backdrop-blur-xs transition-all duration-300 hover:border-[#F2B035]/60 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex items-center gap-2.5">
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { rotate: [0, 4, -4, 0] }
                      }
                      transition={{
                        duration: 4.5,
                        delay: idx * 0.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="inline-flex transition-transform duration-300 group-hover:scale-115 group-hover:rotate-12"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-[#18756C]" aria-hidden="true" />
                    </motion.span>
                    <h3 className="font-display text-base font-bold leading-snug text-[#162B47]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-pretty mt-3 text-sm leading-relaxed text-[#435B78]">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Moving Image Gallery Showcase */}
      <MovingGalleryStrip />

      {/* 7. Why Choose Masimagam? */}
      <section className="relative overflow-hidden bg-[#0F2038] py-16 sm:py-20">
        {/* Real Showroom Background Image with Theme Overlay */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/gallery/showroom-reception-and-battery-racks.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0F2038]/88 via-[#133A42]/82 to-[#0E4D45]/86"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Why Choose Masimagam?
            </motion.h2>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1.5 text-sm text-white/85"
            >
              Clear advice, reliable brands and direct local support.
            </motion.p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          scale: 0.62,
                          y: 26,
                          rotateX: 16,
                        }
                  }
                  whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -7, scale: 1.02 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: 'center center' }}
                  className="group rounded-2xl border border-white/25 border-t-2 border-t-[#F2B035] bg-white/95 p-6 shadow-md backdrop-blur-xs transition-all duration-300 hover:border-[#F2B035]/70 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-[#162B47]/10 pb-3">
                    <span className="font-mono text-xs font-semibold text-[#18756C] transition-colors group-hover:text-[#D4881C]">
                      {item.step}
                    </span>
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { rotate: [0, 6, -6, 0] }
                      }
                      transition={{
                        duration: 4.5,
                        delay: idx * 0.35,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="inline-flex"
                    >
                      <Icon
                        className="h-4 w-4 text-[#18756C] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                    </motion.span>
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold text-[#162B47]">
                    {item.title}
                  </h3>
                  <p className="text-pretty mt-1.5 text-sm leading-relaxed text-[#435B78]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Final Contact Banner (Green) */}
      <section className="overflow-x-hidden bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: [0.965, 1.025, 0.965] }
              }
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0E4D45] via-[#18756C] to-[#135D55] p-7 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center"
            >
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { x: [0, 26, 0], y: [0, -10, 0], opacity: [0.18, 0.34, 0.18] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#F2B035]/20 blur-3xl"
              />
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { x: [0, -22, 0], y: [0, 12, 0], opacity: [0.16, 0.3, 0.16] }
                }
                transition={{ duration: 7, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -bottom-16 left-12 h-52 w-52 rounded-full bg-[#3EC0B2]/20 blur-3xl"
              />

              <div className="relative z-10">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Have a Question? Talk to Us.
                </h2>
                <p className="text-pretty mt-2 max-w-xl text-sm text-white/90 sm:text-base">
                  Need help choosing a battery or solar system? Get in touch with us.
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#F2B035] hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  <span>
                    {BUSINESS_INFO.contactPerson} · {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
              </div>

              <motion.a
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.06, 1] }
                }
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.08 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                href={buildWhatsAppUrl(
                  'Hello Masimagam Solar & Batteries, I need help choosing a solar or battery setup.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer relative z-10 inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-xl bg-[#F2B035] px-6 py-3 text-sm font-semibold text-[#0F2038] shadow-sm transition-colors hover:bg-[#E89B2D]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
                <span>Chat on WhatsApp</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
