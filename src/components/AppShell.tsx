'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { Footer } from './Footer';
import { ScrollProgressBar } from './MotionPrimitives';
import { Navbar } from './Navbar';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F4F7FA] text-[#162B47]">
        <ScrollProgressBar />
        <Navbar />
        <motion.main
          key={pathname}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          {children}
        </motion.main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
};
