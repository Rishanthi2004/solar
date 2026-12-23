'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/solarData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      {/* 1. Instagram Floating Button */}
      <motion.a
        href={BUSINESS_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        title="Follow us on Instagram"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 10 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 1, scale: 1, y: [0, -4, 0] }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.08, y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 },
                y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full drop-shadow-[0_6px_14px_rgba(15,32,56,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d62976] sm:h-13 sm:w-13"
      >
        <span
          role="tooltip"
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-[#162B47] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          Follow us on Instagram
        </span>

        <span
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center rounded-full border-[3px] border-white"
          style={{
            background:
              'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
            aria-hidden="true"
          >
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.5" cy="6.5" r="1.1" fill="#FFFFFF" stroke="none" />
          </svg>
        </span>
      </motion.a>

      {/* 2. WhatsApp Floating Button */}
      <motion.a
        href={buildWhatsAppUrl(
          'Hello Masimagam Solar & Batteries, I would like to enquire about solar systems, batteries, and services.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 10 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 1, scale: 1, y: [0, -4, 0] }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.08, y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 0.3, delay: 0.08 },
                scale: { duration: 0.3, delay: 0.08 },
                y: { duration: 3.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="group relative inline-flex h-13 w-13 items-center justify-center rounded-full drop-shadow-[0_6px_14px_rgba(15,32,56,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-14 sm:w-14"
      >
        <span
          role="tooltip"
          className="pointer-events-none absolute right-15 hidden whitespace-nowrap rounded-lg bg-[#162B47] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          Chat with us on WhatsApp
        </span>

        <WhatsAppIcon variant="badge" className="h-13 w-13 sm:h-14 sm:w-14" />
      </motion.a>
    </div>
  );
};
