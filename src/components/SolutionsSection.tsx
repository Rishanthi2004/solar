import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Factory, Home, Sprout } from 'lucide-react';
import { SOLAR_SOLUTIONS, SolarSolution } from '../data/solarData';
import { ResilientImage } from './ResilientImage';
import { SystemDiagramVisual } from './SystemDiagramVisual';

interface SolutionsSectionProps {
  onEnquireSolution: (requirementType: string, systemType: string, note: string) => void;
}

const SOLUTION_ICONS: Record<string, React.ElementType> = {
  residential: Home,
  commercial: Building2,
  agricultural: Sprout,
  industrial: Factory,
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onEnquireSolution }) => {
  const [activeId, setActiveId] = useState<string>(SOLAR_SOLUTIONS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeSolution: SolarSolution =
    SOLAR_SOLUTIONS.find((s) => s.id === activeId) ?? SOLAR_SOLUTIONS[0];

  const handleEnquire = (solution: SolarSolution) => {
    onEnquireSolution(
      solution.requirementType,
      solution.systemType,
      `Interested in ${solution.title}. Please share sizing and product options.`
    );
  };

  return (
    <section id="solutions" className="bg-[#0E3A2A] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Sliding Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#F2B705]">
              Solar Solutions
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for Every Setting
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Solar solution sectors"
            className="flex flex-wrap gap-1.5 rounded-xl bg-white/10 p-1.5 backdrop-blur-xs"
          >
            {SOLAR_SOLUTIONS.map((solution) => {
              const Icon = SOLUTION_ICONS[solution.id] ?? Home;
              const isSelected = solution.id === activeId;
              return (
                <button
                  key={solution.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(solution.id)}
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] sm:text-sm ${
                    isSelected ? 'text-[#082319]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="solution-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#F2B705]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{solution.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Spotlight Card */}
        <div className="mt-9 overflow-hidden rounded-2xl border border-white/12 bg-[#134C37]/55">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-stretch lg:grid-cols-12"
            >
              {/* Imagery / Visual Panel */}
              <div className="relative min-h-[260px] overflow-hidden bg-[#082319] lg:col-span-6 lg:min-h-[380px]">
                {activeSolution.image ? (
                  <motion.div
                    initial={shouldReduceMotion ? false : { scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={activeSolution.image}
                      alt={activeSolution.title}
                      className="h-full w-full object-cover"
                      fallbackTitle={activeSolution.title}
                    />
                  </motion.div>
                ) : (
                  <SystemDiagramVisual
                    variant={activeSolution.diagramType ?? 'industrial'}
                    className="h-full min-h-[300px]"
                  />
                )}
              </div>

              {/* Concise Details Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeSolution.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                    {activeSolution.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {activeSolution.benefits.map((benefit, idx) => (
                      <motion.li
                        key={benefit}
                        initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.08 + idx * 0.06 }}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B705]" />
                        <span>{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <p className="mt-6 border-t border-white/12 pt-4 text-xs text-white/75 sm:text-sm">
                    <span className="font-semibold text-[#F2B705]">Applications: </span>
                    {activeSolution.applications.join(' · ')}
                  </p>
                </div>

                <div className="mt-7">
                  <motion.button
                    type="button"
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => handleEnquire(activeSolution)}
                    className="group inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#082319] transition-colors hover:bg-[#DDA400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                  >
                    <span>Enquire About {activeSolution.shortLabel} Solar</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
