'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Building,
  Headset,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/solarData';

const PILLAR_ICONS = [
  ShieldCheck,
  Layers,
  Building,
  Sprout,
  MessageSquareText,
  Headset,
];

export const WhyChooseUsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-choose-us" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
            Why Customers Visit Us
          </h2>
          <p className="mt-1.5 text-sm text-[#435B78]">
            Straightforward product advice and support from our store in Thottiyam.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
          {WHY_CHOOSE_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? ShieldCheck;
            return (
              <motion.div
                key={pillar.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl border border-[#162B47]/10 bg-[#F4F7FA] p-3.5 transition-shadow duration-200 hover:border-[#27A59A]/45 hover:bg-white hover:shadow-md sm:rounded-2xl sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#162B47] text-[#F2B035] sm:h-11 sm:w-11 sm:rounded-xl"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.div>
                  <span className="font-mono text-[11px] font-medium text-[#5A708B] tabular-nums sm:text-xs">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-sm font-bold leading-snug text-[#162B47] sm:mt-4 sm:text-lg">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-snug text-[#435B78] sm:mt-1.5 sm:text-sm">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
