'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BatteryCharging,
  Camera,
  Droplets,
  Network,
  Sprout,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl, SERVICES_LIST, ServiceItem } from '../data/solarData';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const SERVICE_ICONS: Record<ServiceItem['iconKey'], React.ElementType> = {
  sun: Sun,
  battery: BatteryCharging,
  zap: Zap,
  network: Network,
  droplets: Droplets,
  camera: Camera,
  sprout: Sprout,
  wrench: Wrench,
};

export const ServicesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative overflow-hidden bg-[#0F2038] py-12 sm:py-16 lg:py-20">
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
          className="absolute inset-0 bg-gradient-to-br from-[#0F2038]/86 via-[#13333D]/78 to-[#0E4D45]/84"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How We Can Help
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/85">
            Sales, installation and service support for homes, shops, offices and farms.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 [perspective:1200px] sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_LIST.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconKey] ?? Sun;
            const whatsappHref = buildWhatsAppUrl(service.whatsappMessage);
            const quoteParams = new URLSearchParams({
              requirement: service.requirementTypeOption,
              system: service.systemTypeOption,
              message: service.whatsappMessage,
            });

            return (
              <motion.article
                key={service.id}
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
                viewport={{ once: false, amount: 0.18 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.015 }}
                transition={{
                  duration: 0.58,
                  delay: (index % 4) * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: 'center center' }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/25 bg-white/95 shadow-md backdrop-blur-xs transition-shadow duration-200 hover:border-[#F2B035]/60 hover:bg-white hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-[#EEF3F8]">
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={service.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0F2038]/55 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#18756C] shadow-md backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-[#162B47]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#435B78]">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-[#162B47]/8 bg-[#F4F7FA]/75 px-4 py-3">
                  <motion.a
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${service.title} on WhatsApp`}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#162B47] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#203E63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </motion.a>

                  <Link
                    href={`/contact?${quoteParams.toString()}`}
                    aria-label={`Request quote for ${service.title}`}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1 rounded-lg border border-[#162B47]/18 bg-white px-3 py-2 text-xs font-semibold text-[#162B47] transition-colors hover:border-[#27A59A]/60 hover:bg-[#E7F5F3]/60"
                  >
                    <span>Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#18756C]" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
