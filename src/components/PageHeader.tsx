'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2038] via-[#162B47] to-[#133A42] pb-12 pt-28 text-white sm:pb-16 sm:pt-32">
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -14, 0], scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }
        }
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none -right-24 -top-16 absolute h-72 w-72 rounded-full bg-[#27A59A]/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 12, 0], scale: [1, 1.1, 1], opacity: [0.45, 0.75, 0.45] }
        }
        transition={{ duration: 8.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none -bottom-24 left-12 absolute h-64 w-64 rounded-full bg-[#F2B035]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.nav
          aria-label="Breadcrumb"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-4 flex items-center gap-1.5 text-xs text-white/70"
        >
          <Link href="/" className="transition-colors hover:text-[#F2B035]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/40" />
          <span className="font-medium text-[#F2B035]">{breadcrumb}</span>
        </motion.nav>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.04 }}
          className="text-xs font-semibold uppercase tracking-[0.08em] text-[#3EC0B2] sm:text-sm"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
};
