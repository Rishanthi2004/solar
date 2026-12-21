'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BatteryCharging, Cpu, Home, Sun, Zap } from 'lucide-react';
import { HOW_SOLAR_STAGES } from '../data/solarData';

const STAGE_ICONS = [Sun, Zap, Cpu, Home];

export const HowSolarWorksSection: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [flowMode, setFlowMode] = useState<'daytime' | 'backup'>('daytime');
  const shouldReduceMotion = useReducedMotion();

  const activeStage = HOW_SOLAR_STAGES[activeStageIdx];

  return (
    <section id="how-it-works" className="bg-[#F4F7FA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Flow Mode Switch */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-[#162B47] sm:text-4xl">
              How a Solar System Works
            </h2>
            <p className="mt-1.5 text-sm text-[#435B78]">
              From sunlight on your roof to running fans, lights and pumps.
            </p>
          </div>

          <div className="inline-flex shrink-0 rounded-xl border border-[#162B47]/12 bg-white p-1">
            {[
              { id: 'daytime' as const, label: 'Daytime Solar', icon: Sun, iconColor: 'text-[#F2B035]' },
              { id: 'backup' as const, label: 'Battery Backup', icon: BatteryCharging, iconColor: 'text-[#27A59A]' },
            ].map((mode) => {
              const Icon = mode.icon;
              const selected = flowMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setFlowMode(mode.id)}
                  className={`relative inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selected ? 'text-white' : 'text-[#435B78] hover:text-[#162B47]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="solar-flow-mode-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#162B47]"
                    />
                  )}
                  <Icon className={`relative z-10 h-4 w-4 ${mode.iconColor}`} />
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Process Cards */}
        <div className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-4">
          {HOW_SOLAR_STAGES.map((stage, index) => {
            const Icon = STAGE_ICONS[index] ?? Sun;
            const isActive = index === activeStageIdx;

            return (
              <div key={stage.id} className="relative flex flex-col">
                <motion.button
                  type="button"
                  onClick={() => setActiveStageIdx(index)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27A59A] sm:p-6 ${
                    isActive
                      ? 'border-[#27A59A] bg-white shadow-md'
                      : 'border-[#162B47]/10 bg-white/85 hover:border-[#162B47]/25 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#5A708B] tabular-nums">
                        {stage.step}
                      </span>
                      <motion.div
                        animate={
                          !shouldReduceMotion && index === 0
                            ? { rotate: 360 }
                            : !shouldReduceMotion && isActive
                              ? { scale: [1, 1.08, 1] }
                              : undefined
                        }
                        transition={
                          index === 0
                            ? { duration: 18, repeat: Infinity, ease: 'linear' }
                            : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                        }
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-[#162B47] text-[#F2B035]'
                            : 'bg-[#E7F5F3] text-[#18756C]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </motion.div>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[#162B47]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#435B78]">
                      {stage.shortDesc}
                    </p>
                  </div>
                </motion.button>

                {/* Multi-Pulse Energy Connector (Desktop) */}
                {index < HOW_SOLAR_STAGES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 top-1/2 z-10 hidden h-2 w-5 -translate-y-1/2 items-center justify-center md:flex"
                  >
                    <div className="h-0.5 w-full bg-[#27A59A]/35" />
                    {!shouldReduceMotion && (
                      <motion.span
                        animate={{ x: [-8, 8], opacity: [0, 1, 0], scale: [0.7, 1.15, 0.7] }}
                        transition={{
                          duration: 1.15,
                          repeat: Infinity,
                          delay: index * 0.25,
                          ease: 'easeInOut',
                        }}
                        className="absolute h-2.5 w-2.5 rounded-full bg-[#F2B035]"
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Stage Detail & Live Animated Energy Stream */}
        <div className="mt-7 rounded-2xl border border-[#162B47]/10 bg-white p-5 sm:p-7">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${flowMode}-${activeStage.id}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="font-mono text-xs font-medium text-[#18756C]">
                    STEP {activeStage.step} · {activeStage.title.toUpperCase()}
                  </p>
                  <p className="mt-2 text-base font-medium leading-relaxed text-[#162B47]">
                    {flowMode === 'backup' && activeStage.id === 'inverter'
                      ? 'During evenings or outages, the inverter draws stored energy from your solar batteries to keep essential appliances running.'
                      : activeStage.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#162B47] p-4 text-white">
                <div className="flex items-center justify-between text-xs text-white/75">
                  <span>{flowMode === 'daytime' ? 'Live Solar Stream' : 'Stored Backup Stream'}</span>
                  <span className="font-mono text-[#F2B035]">
                    {flowMode === 'daytime' ? 'Sun → Inverter → Load' : 'Battery → Inverter → Load'}
                  </span>
                </div>
                <svg viewBox="0 0 320 44" className="mt-2.5 h-11 w-full" aria-hidden="true">
                  <line
                    x1="18"
                    y1="22"
                    x2="302"
                    y2="22"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {!shouldReduceMotion && (
                    <>
                      <motion.circle
                        cy="22"
                        r="5"
                        fill="#F2B035"
                        animate={{ cx: [18, 160, 302], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }}
                      />
                      <motion.circle
                        cy="22"
                        r="3.5"
                        fill="#3EC0B2"
                        animate={{ cx: [18, 160, 302], opacity: [0.2, 0.9, 0.2] }}
                        transition={{ duration: 1.9, delay: 0.95, repeat: Infinity, ease: 'linear' }}
                      />
                    </>
                  )}
                  <circle cx="18" cy="22" r="7" fill="#F2B035" />
                  <circle cx="160" cy="22" r="7" fill="#27A59A" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="302" cy="22" r="7" fill="#FFFFFF" />
                </svg>
                <div className="flex items-center justify-between text-[11px] font-medium text-white/80">
                  <span>{flowMode === 'daytime' ? 'Solar Panels' : 'Battery Bank'}</span>
                  <span>Inverter</span>
                  <span>Home / Business</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
