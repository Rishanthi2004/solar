import React from 'react';
import { Clock, Instagram, MapPin, Phone, Star, User, Video } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES,
  ProductCategory,
} from '../data/solarData';

interface FooterProps {
  onSelectProductCategory: (category: ProductCategory) => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'how-it-works', label: 'How Solar Works' },
  { id: 'contact', label: 'Contact & Enquiry' },
];

export const Footer: React.FC<FooterProps> = ({ onSelectProductCategory }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0F2038] text-white">
      {/* Decorative tri-tone accent ribbon echoing the business card */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#2C5B96] via-[#27A59A] to-[#F2B035]"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-11 w-11 shrink-0" withDisc />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  MASIMAGAM
                </span>
                <span className="mt-0.5 text-[11px] font-bold tracking-[0.08em] text-[#F2B035]">
                  SOLAR &amp; BATTERY
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs font-medium tracking-wide text-[#3EC0B2]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              {BUSINESS_INFO.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello Masimagam Solar & Batteries, I would like to know more about your solar solutions.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F2B035] px-4 py-2 text-xs font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
                <span>WhatsApp</span>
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
              <a
                href={BUSINESS_INFO.facebookVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Video className="h-4 w-4 text-[#F2B035]" />
                <span>Facebook Video</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="transition-colors hover:text-[#F2B035]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProductCategory(category);
                      scrollToSection('products');
                    }}
                    className="text-left transition-colors hover:text-[#F2B035]"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <User className="h-4 w-4 shrink-0 text-[#3EC0B2]" />
                <span>{BUSINESS_INFO.contactPerson}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                <div>
                  <span>{BUSINESS_INFO.address}</span>
                  <p className="mt-0.5 text-xs text-white/60">{BUSINESS_INFO.addressNote}</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F2B035]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono hover:text-[#F2B035]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F2B035]" />
                <span>{BUSINESS_INFO.hoursFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Star className="h-4 w-4 shrink-0 fill-[#F2B035] text-[#F2B035]" />
                <span>
                  {BUSINESS_INFO.rating} · {BUSINESS_INFO.ratingSource}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Thottiyam, Trichy, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
};
