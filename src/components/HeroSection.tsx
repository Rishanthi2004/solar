import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data/solarData';
import { ResilientImage } from './ResilientImage';

const HERO_WORDS = ['Power', 'Your', 'Future.', 'Naturally.'];

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0F2038] pt-16 text-white"
    >
      {/* Parallax Background Imagery */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <ResilientImage
          src="/src/assets/images/hero_solar_architecture_1797587188129.jpg"
          alt="Modern monocrystalline solar panels installed on a sunlit roof surrounded by tropical greenery"
          className="h-full w-full object-cover object-center"
          fallbackTitle="Masimagam Solar & Batteries"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F2038]/92 via-[#162B47]/74 to-[#162B47]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F2038]/82 via-transparent to-[#0F2038]/35"
        />
      </motion.div>

      {/* Ambient Breathing Solar Glow (Amber + Teal echoes of the logo) */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.36, 0.22] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-24 -top-16 z-0 h-[460px] w-[460px] rounded-full bg-[#F2B035]/22 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.28, 0.16] }}
            transition={{ duration: 9, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-24 left-12 z-0 h-[380px] w-[380px] rounded-full bg-[#27A59A]/22 blur-3xl"
          />
        </>
      )}

      {/* Dual Counter-Rotating Solar Orbital Rings */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-32 top-12 z-0 h-[520px] w-[520px] opacity-28 md:-right-16 md:h-[650px] md:w-[650px]"
      >
        <circle
          cx="300"
          cy="300"
          r="245"
          fill="none"
          stroke="#F2B035"
          strokeWidth="1.2"
          strokeDasharray="8 12"
        />
        <circle cx="300" cy="55" r="4" fill="#F2B035" />
      </motion.svg>

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-32 top-12 z-0 h-[520px] w-[520px] opacity-28 md:-right-16 md:h-[650px] md:w-[650px]"
      >
        <circle
          cx="300"
          cy="300"
          r="180"
          fill="none"
          stroke="#3EC0B2"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <circle cx="480" cy="300" r="3.5" fill="#3EC0B2" />
      </motion.svg>

      {/* Main Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 text-sm font-medium tracking-wide text-[#F2B035]"
          >
            {BUSINESS_INFO.tagline} · Thottiyam, Trichy
          </motion.p>

          {/* Word-by-word kinetic headline reveal */}
          <h1 className="text-balance font-display text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-white">
            {HERO_WORDS.map((word, idx) => (
              <span key={word} className="mr-3 inline-block overflow-hidden align-bottom sm:mr-4">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${word === 'Naturally.' ? 'text-[#F2B035]' : ''}`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Discover smarter solar solutions for homes, businesses and agriculture with
            Masimagam Solar &amp; Batteries.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              onClick={() => scrollToSection('solutions')}
              className="group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#F2B035] px-6 py-3 text-sm font-semibold text-[#0F2038] shadow-lg shadow-[#F2B035]/20 transition-colors hover:bg-[#E89B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035]"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              onClick={() => scrollToSection('contact')}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#3EC0B2]/70 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <PhoneCall className="h-4 w-4 text-[#F2B035]" />
              <span>Contact Us</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About Us section"
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium text-white/75 transition-colors hover:text-[#F2B035] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B035]"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
};
