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
    image: '/images/product_solar_panel_1797587191839.jpg',
    category: 'Solar Panels',
  },
  {
    name: 'Batteries',
    description: 'Choose a battery that suits your power backup requirements.',
    image: '/images/product_solar_battery_1797587190408.jpg',
    category: 'Batteries',
  },
  {
    name: 'Lithium Batteries',
    description: 'Compact lithium batteries suited for regular daily charging and backup.',
    image: '/images/about_solar_engineering_1797587188974.jpg',
    category: 'Lithium Batteries',
  },
  {
    name: 'Solar Inverters',
    description: 'Run your home lights, fans and appliances using solar and battery power.',
    image: '/images/product_solar_inverter_1797587191754.jpg',
    category: 'Solar Inverters',
  },
  {
    name: 'UPS Systems',
    description: 'Keep your essential electrical devices running during power cuts.',
    image: '/images/service_ups_system.jpg',
    category: 'UPS Systems',
  },
  {
    name: 'Solar Pump Sets',
    description: 'Solar-powered pumping solutions for agricultural water needs.',
    image: '/images/solution_agri_solar_pump_1797587190650.jpg',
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
      <section className="bg-[#F4F7FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
                Take a Look at What We Offer
              </h2>
              <p className="mt-1.5 text-sm text-[#435B78]">
                Solar panels, batteries, inverters, UPS units and farm pump sets.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#18756C] transition-colors hover:text-[#162B47] sm:self-auto"
            >
              <span>See All Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_PRODUCTS.map((product, idx) => (
              <motion.article
                key={product.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#162B47]/10 bg-white shadow-2xs transition-shadow hover:border-[#27A59A]/45 hover:shadow-md"
              >
                <div>
                  <div className="aspect-16/10 w-full overflow-hidden bg-[#EEF3F8]">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={product.name}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-[#162B47]">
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
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#162B47]/15 bg-[#F4F7FA] px-4 py-2 text-xs font-semibold text-[#162B47] transition-colors hover:border-[#18756C] hover:bg-[#18756C] hover:text-white"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#27A59A]/25 bg-white p-6 shadow-2xs sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="font-display text-lg font-bold text-[#162B47] sm:text-xl">
                Compare Battery &amp; Inverter Models
              </h3>
              <p className="mt-1 text-sm text-[#435B78]">
                Check available Eastman and V-Guard models, capacities, voltages and warranty
                details.
              </p>
            </div>
            <Link
              href="/products#brand-catalogue"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#F2B035] px-5 py-2.5 text-sm font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
            >
              <span>View Model Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Interactive Battery Backup Calculator */}
      <BackupCalculatorSection />

      {/* 5. Our Services (4 clean cards) */}
      <section className="bg-[#F4F7FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
                How We Can Help
              </h2>
              <p className="mt-1.5 text-sm text-[#435B78]">
                Sales, installation and service support from our store in Thottiyam.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#18756C] transition-colors hover:text-[#162B47] sm:self-auto"
            >
              <span>See All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl border border-[#27A59A]/20 border-t-2 border-t-[#18756C] bg-white p-6 shadow-2xs transition-all hover:shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0 text-[#18756C]" aria-hidden="true" />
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
      <section className="bg-[#F4F7FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
              Why Choose Masimagam?
            </h2>
            <p className="mt-1.5 text-sm text-[#435B78]">
              Clear advice, reliable brands and direct local support.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl border border-[#162B47]/10 bg-white p-6 shadow-2xs"
                >
                  <div className="flex items-center justify-between border-b border-[#162B47]/10 pb-3">
                    <span className="font-mono text-xs font-semibold text-[#18756C]">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-[#18756C]" aria-hidden="true" />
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
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#0E4D45] via-[#18756C] to-[#135D55] p-7 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center"
          >
            <div>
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

            <a
              href={buildWhatsAppUrl(
                'Hello Masimagam Solar & Batteries, I need help choosing a solar or battery setup.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-xl bg-[#F2B035] px-6 py-3 text-sm font-semibold text-[#0F2038] shadow-sm transition-colors hover:bg-[#E89B2D]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
              <span>Chat on WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};
