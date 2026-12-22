'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/solarData';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/price-list', label: 'Price List' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
] as const;

export const Navbar: React.FC = () => {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const whatsappHref = buildWhatsAppUrl(
    'Hello Masimagam Solar & Batteries, I would like to enquire about solar products and services.'
  );

  const isLightHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'border-b border-[#162B47]/10 bg-white/95 text-[#162B47] shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0F2038]/85 to-transparent text-white'
      }`}
    >
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#18756C] via-[#27A59A] to-[#F2B035]"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B035]"
        >
          <BrandLogo className="h-10 w-10 shrink-0" withDisc={!isLightHeader} />
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-sm font-bold tracking-tight sm:text-base ${
                isLightHeader ? 'text-[#233E63]' : 'text-white'
              }`}
            >
              MASIMAGAM
            </span>
            <span
              className={`mt-0.5 text-[10px] font-bold tracking-[0.08em] sm:text-[11px] ${
                isLightHeader ? 'text-[#D4881C]' : 'text-[#F2B035]'
              }`}
            >
              SOLAR AND BATTERY
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B035] ${
                  isLightHeader
                    ? isActive
                      ? 'font-semibold text-[#18756C]'
                      : 'text-[#435B78] hover:text-[#162B47]'
                    : isActive
                      ? 'font-semibold text-[#F2B035]'
                      : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                      isLightHeader ? 'bg-[#18756C]' : 'bg-[#F2B035]'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035] sm:inline-flex ${
              isLightHeader
                ? 'bg-[#18756C] text-white hover:bg-[#135D55]'
                : 'bg-[#F2B035] text-[#0F2038] hover:bg-[#E89B2D]'
            }`}
          >
            <WhatsAppIcon
              className={`h-4 w-4 ${isLightHeader ? 'text-[#25D366]' : 'text-[#0F2038]'}`}
            />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035] lg:hidden ${
              isLightHeader
                ? 'text-[#162B47] hover:bg-[#162B47]/8'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-[#162B47]/10 bg-white px-4 pb-5 pt-3 text-[#162B47] shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E7F5F3] font-semibold text-[#18756C]'
                        : 'text-[#435B78] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-[#18756C]">Current</span>}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-[#162B47]/10 pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#18756C] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Enquiry ({BUSINESS_INFO.phoneDisplay})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
