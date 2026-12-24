'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Instagram, MapPin, Phone, User } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/solarData';

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/products#brand-catalogue', label: 'Model Catalogue' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/solutions', label: 'Solar Solutions' },
  { href: '/battery-calculator', label: 'Battery Calculator' },
  { href: '/contact', label: 'Contact' },
];

export const Footer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="bg-[#0F2038] text-white">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#18756C] via-[#27A59A] to-[#F2B035]"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandLogo className="h-11 w-11 shrink-0" withDisc />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  MASIMAGAM
                </span>
                <span className="mt-0.5 text-[11px] font-bold tracking-[0.08em] text-[#F2B035]">
                  SOLAR AND BATTERY
                </span>
              </div>
            </Link>
            <p className="mt-3 text-xs font-medium tracking-wide text-[#3EC0B2]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-pretty mt-3 max-w-md text-sm leading-relaxed text-white/75">
              Solar panels, batteries, UPS systems, CCTV and solar pump sets in Thottiyam and
              nearby towns.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello Masimagam Solar & Batteries, I would like to know more about your solar and battery solutions.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F2B035] px-4 py-2 text-xs font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Instagram className="h-4 w-4 text-[#F2B035]" />
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-3"
          >
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F2B035]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4"
          >
            <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <User className="h-4 w-4 shrink-0 text-[#3EC0B2]" />
                <span>{BUSINESS_INFO.contactPerson}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F2B035]" />
                <a href={BUSINESS_INFO.phoneHref} className="font-mono hover:text-[#F2B035]">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                <div>
                  <span>{BUSINESS_INFO.address}</span>
                  <p className="mt-1">
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#F2B035] hover:underline"
                    >
                      Get Directions on Google Maps
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F2B035]" />
                <span>{BUSINESS_INFO.hoursFull}</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
};
