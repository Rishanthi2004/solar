'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BatteryCharging, Cpu, ShieldCheck } from 'lucide-react';
import {
  BATTERY_INVERTER_BRANDS,
  BrandItem,
  buildWhatsAppUrl,
  LITHIUM_BATTERY_BRANDS,
} from '../data/solarData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BrandGroupProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accentClass: string;
  badgeClass: string;
  brands: BrandItem[];
  baseDelay?: number;
}

const BrandGroupCard: React.FC<BrandGroupProps> = ({
  title,
  subtitle,
  icon: Icon,
  accentClass,
  badgeClass,
  brands,
  baseDelay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col justify-between rounded-2xl border border-[#162B47]/12 bg-[#F4F7FA] p-6 sm:p-7"
    >
      <div>
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accentClass}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-[#162B47]">{title}</h3>
            <p className="mt-1 text-sm text-[#435B78]">{subtitle}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {brands.map((brand, idx) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello MASIMAGAM SOLAR AND BATTERY, I would like to enquire about ${brand.name} (${brand.tag}) options.`
            );

            return (
              <motion.a
                key={`${brand.tag}-${brand.name}`}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#162B47]/10 bg-white px-4 py-3.5 shadow-2xs transition-all hover:border-[#27A59A]/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27A59A]"
              >
                <div className="min-w-0">
                  {brand.logoSrc ? (
                    <img
                      src={brand.logoSrc}
                      alt={`${brand.name} logo`}
                      className="h-7 w-auto max-w-[120px] object-contain"
                    />
                  ) : (
                    <p className="font-display text-base font-bold tracking-tight text-[#162B47] transition-colors group-hover:text-[#18756C]">
                      {brand.name}
                    </p>
                  )}
                  <span
                    className={`mt-1.5 inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                  >
                    {brand.name} · {brand.tag}
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F7FA] text-[#162B47] transition-colors group-hover:bg-[#162B47] group-hover:text-white">
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>

      <p className="mt-5 border-t border-[#162B47]/10 pt-4 text-xs text-[#5A708B]">
        Click any brand to enquire on WhatsApp for current ratings and availability.
      </p>
    </motion.div>
  );
};

export const BrandsSection: React.FC = () => {
  return (
    <section id="brands-directory" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#18756C] sm:text-sm">
              Trusted Brands
            </p>
            <h2 className="text-balance mt-1.5 font-display text-2xl font-bold tracking-tight text-[#162B47] sm:mt-2 sm:text-4xl">
              Battery &amp; Inverter Brands
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#27A59A]/25 bg-[#E7F5F3] px-3.5 py-2 text-xs font-semibold text-[#18756C] sm:self-auto">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Multi-brand guidance matched to your load</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <BrandGroupCard
            title="Battery and Inverter Brands"
            subtitle="Tubular batteries, home inverters, and power backup systems."
            icon={BatteryCharging}
            accentClass="bg-[#162B47] text-[#F2B035]"
            badgeClass="bg-[#E7F5F3] text-[#18756C]"
            brands={BATTERY_INVERTER_BRANDS}
          />

          <BrandGroupCard
            title="Lithium Battery Brands"
            subtitle="Compact, fast-charging lithium storage solutions."
            icon={Cpu}
            accentClass="bg-[#18756C] text-white"
            badgeClass="bg-[#F2B035]/18 text-[#9D620C]"
            brands={LITHIUM_BATTERY_BRANDS}
            baseDelay={0.08}
          />
        </div>
      </div>
    </section>
  );
};
