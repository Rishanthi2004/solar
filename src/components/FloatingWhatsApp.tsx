'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildWhatsAppUrl } from '../data/solarData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={buildWhatsAppUrl(
        'Hello MASIMAGAM SOLAR AND BATTERY, I would like to enquire about solar systems, batteries, and services.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MASIMAGAM SOLAR AND BATTERY on WhatsApp"
      title="Chat on WhatsApp"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.08, y: -2 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full drop-shadow-[0_6px_14px_rgba(15,32,56,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <WhatsAppIcon variant="badge" className="h-14 w-14" />
    </motion.a>
  );
};
