import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/solarData';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 110) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < window.innerHeight * 0.75) {
        setActiveId(offsets[0].id);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    'Hello Masimagam Solar & Batteries, I would like to enquire about solar products and solutions.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#162B47]/10 bg-white/95 text-[#162B47] shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0F2038]/80 to-transparent text-white'
      }`}
    >
      {/* Subtle top brand ribbon matching the business card corner accents */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#2C5B96] via-[#27A59A] to-[#E89B2D]"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Logo Mark + Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B035]"
        >
          <BrandLogo className="h-10 w-10 shrink-0" withDisc={!scrolled && !mobileOpen} />
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-sm font-bold tracking-tight sm:text-base ${
                scrolled || mobileOpen ? 'text-[#233E63]' : 'text-white'
              }`}
            >
              MASIMAGAM
            </span>
            <span
              className={`mt-0.5 text-[10px] font-bold tracking-[0.08em] sm:text-[11px] ${
                scrolled || mobileOpen ? 'text-[#D4881C]' : 'text-[#F2B035]'
              }`}
            >
              SOLAR &amp; BATTERY
            </span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B035] ${
                  scrolled
                    ? isActive
                      ? 'text-[#162B47]'
                      : 'text-[#435B78] hover:text-[#162B47]'
                    : isActive
                      ? 'text-[#F2B035]'
                      : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                      scrolled ? 'bg-[#27A59A]' : 'bg-[#F2B035]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035] sm:inline-flex ${
              scrolled
                ? 'bg-[#162B47] text-white hover:bg-[#203E63]'
                : 'bg-[#F2B035] text-[#0F2038] hover:bg-[#E89B2D]'
            }`}
          >
            <WhatsAppIcon
              className={`h-4 w-4 ${scrolled ? 'text-[#25D366]' : 'text-[#0F2038]'}`}
            />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035] lg:hidden ${
              scrolled || mobileOpen
                ? 'text-[#162B47] hover:bg-[#162B47]/8'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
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
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E7F5F3] font-semibold text-[#162B47]'
                        : 'text-[#435B78] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-[#18756C]">Current</span>}
                  </a>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-[#162B47]/10 pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#162B47] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
