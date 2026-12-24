'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  BatteryCharging,
  Calculator,
  ChevronDown,
  Clock,
  Info,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/solarData';
import {
  BatteryVoltage,
  calculateBackupTime,
  validatePositiveNumber,
  VOLTAGE_OPTIONS,
} from '../utils/backupCalculator';
import { WhatsAppIcon } from './WhatsAppIcon';

const CAPACITY_PRESETS = [100, 150, 180, 200];
const LOAD_PRESETS = [250, 300, 500, 1000];

const DEFAULT_CAPACITY = '150';
const DEFAULT_VOLTAGE: BatteryVoltage = 12;
const DEFAULT_LOAD = '300';

export const BackupCalculatorSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [capacityInput, setCapacityInput] = useState<string>(DEFAULT_CAPACITY);
  const [voltage, setVoltage] = useState<BatteryVoltage>(DEFAULT_VOLTAGE);
  const [loadInput, setLoadInput] = useState<string>(DEFAULT_LOAD);

  const capacityCheck = useMemo(
    () => validatePositiveNumber(capacityInput, 'Battery Capacity', 'Ah', 10000),
    [capacityInput]
  );

  const loadCheck = useMemo(
    () => validatePositiveNumber(loadInput, 'Total Electrical Load', 'Watts', 100000),
    [loadInput]
  );

  const calculation = useMemo(() => {
    if (capacityCheck.value === null || loadCheck.value === null) {
      return null;
    }
    return calculateBackupTime(capacityCheck.value, voltage, loadCheck.value);
  }, [capacityCheck.value, loadCheck.value, voltage]);

  const activeVoltageMeta =
    VOLTAGE_OPTIONS.find((item) => item.value === voltage) ?? VOLTAGE_OPTIONS[0];

  const handleReset = () => {
    setCapacityInput(DEFAULT_CAPACITY);
    setVoltage(DEFAULT_VOLTAGE);
    setLoadInput(DEFAULT_LOAD);
  };

  const blockInvalidKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (['-', '+', 'e', 'E'].includes(e.key)) {
      e.preventDefault();
    }
  };

  const whatsappMessage = calculation
    ? `Hello MASIMAGAM SOLAR AND BATTERY, I calculated my battery backup requirement:\n• Battery Capacity: ${calculation.capacityAh} Ah\n• Battery Voltage: ${calculation.voltage}V (${activeVoltageMeta.configNote})\n• Total Electrical Load: ${calculation.loadWatts} Watts\n• Estimated Backup Time: ${calculation.formattedTime}\nPlease suggest a suitable battery and inverter configuration.`
    : 'Hello MASIMAGAM SOLAR AND BATTERY, please help me choose a suitable battery capacity and inverter for my backup load.';

  return (
    <section id="calculator" className="overflow-x-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
              Battery Backup Calculator
            </h2>
            <p className="mt-1.5 text-sm text-[#435B78]">
              Estimate backup duration based on battery capacity, voltage, and connected load.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#162B47]/10 bg-[#F4F7FA] px-3.5 py-2 font-mono text-xs text-[#233E63] sm:self-auto"
          >
            <Calculator className="h-4 w-4 text-[#18756C]" />
            <span>(Ah × V × 0.8) ÷ Watts</span>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Customer Input Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -72, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#162B47]/12 bg-[#F4F7FA] p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div className="space-y-6">
              {/* 1. Battery Capacity (Ah) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="calc-capacity-ah"
                    className="text-xs font-semibold uppercase tracking-wide text-[#162B47]"
                  >
                    1. Battery Capacity (Ah)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CAPACITY_PRESETS.map((preset) => {
                      const active = Number(capacityInput) === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCapacityInput(String(preset))}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#162B47] text-white'
                              : 'border border-[#162B47]/15 bg-white text-[#435B78] hover:border-[#27A59A] hover:text-[#162B47]'
                          }`}
                        >
                          {preset} Ah
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative mt-2">
                  <BatteryCharging
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#18756C]"
                  />
                  <input
                    id="calc-capacity-ah"
                    type="number"
                    min="1"
                    step="any"
                    inputMode="decimal"
                    value={capacityInput}
                    onKeyDown={blockInvalidKeys}
                    onChange={(e) => setCapacityInput(e.target.value)}
                    aria-invalid={Boolean(capacityCheck.error)}
                    placeholder="e.g. 150"
                    className={`min-h-[48px] w-full rounded-xl border bg-white pl-10 pr-14 font-mono text-sm font-medium text-[#162B47] placeholder:text-[#6E839B] focus:outline-none ${
                      capacityCheck.error
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#162B47]/15 focus:border-[#27A59A]'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-semibold text-[#5A708B]">
                    Ah
                  </span>
                </div>

                {capacityCheck.error && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{capacityCheck.error}</span>
                  </p>
                )}
              </div>

              {/* 2. Battery Voltage Dropdown (12V, 24V, 48V) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="calc-voltage-select"
                    className="text-xs font-semibold uppercase tracking-wide text-[#162B47]"
                  >
                    2. Battery Voltage
                  </label>
                  <span className="text-xs font-medium text-[#18756C]">
                    {activeVoltageMeta.configNote}
                  </span>
                </div>

                <div className="relative mt-2">
                  <Zap
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#18756C]"
                  />
                  <select
                    id="calc-voltage-select"
                    value={voltage}
                    onChange={(e) => setVoltage(Number(e.target.value) as BatteryVoltage)}
                    className="min-h-[48px] w-full appearance-none rounded-xl border border-[#162B47]/15 bg-white pl-10 pr-10 font-mono text-sm font-semibold text-[#162B47] transition-colors focus:border-[#27A59A] focus:outline-none"
                  >
                    {VOLTAGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label} ({opt.configNote})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A708B]"
                  />
                </div>
              </div>

              {/* 3. Total Electrical Load (Watts) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="calc-load-watts"
                    className="text-xs font-semibold uppercase tracking-wide text-[#162B47]"
                  >
                    3. Total Electrical Load (Watts)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {LOAD_PRESETS.map((preset) => {
                      const active = Number(loadInput) === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setLoadInput(String(preset))}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#162B47] text-white'
                              : 'border border-[#162B47]/15 bg-white text-[#435B78] hover:border-[#27A59A] hover:text-[#162B47]'
                          }`}
                        >
                          {preset} W
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative mt-2">
                  <Zap
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E89B2D]"
                  />
                  <input
                    id="calc-load-watts"
                    type="number"
                    min="1"
                    step="any"
                    inputMode="decimal"
                    value={loadInput}
                    onKeyDown={blockInvalidKeys}
                    onChange={(e) => setLoadInput(e.target.value)}
                    aria-invalid={Boolean(loadCheck.error)}
                    placeholder="e.g. 300"
                    className={`min-h-[48px] w-full rounded-xl border bg-white pl-10 pr-16 font-mono text-sm font-medium text-[#162B47] placeholder:text-[#6E839B] focus:outline-none ${
                      loadCheck.error
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#162B47]/15 focus:border-[#27A59A]'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-semibold text-[#5A708B]">
                    Watts
                  </span>
                </div>

                {loadCheck.error && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{loadCheck.error}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#162B47]/10 pt-5">
              <p className="text-xs text-[#5A708B]">
                Backup time recalculates automatically as you type or switch voltage.
              </p>
              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onClick={handleReset}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#162B47]/20 bg-white px-4 py-2 text-xs font-semibold text-[#162B47] transition-colors hover:border-[#27A59A] hover:bg-[#E7F5F3]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27A59A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right: Premium Result Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 72, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.58, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#27A59A]/25 bg-gradient-to-br from-[#162B47] via-[#183353] to-[#0F2038] p-6 text-white shadow-lg sm:p-8">
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.18, 1], opacity: [0.15, 0.3, 0.15] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#27A59A]/25 blur-2xl"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-[#3EC0B2]">
                    <Clock className="h-4 w-4" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                      Estimated Backup Time
                    </span>
                  </div>
                  <motion.div
                    animate={shouldReduceMotion ? undefined : { scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F2B035] backdrop-blur-xs"
                  >
                    <BatteryCharging className="h-4 w-4" />
                  </motion.div>
                </div>

                {calculation ? (
                  <div className="mt-4" aria-live="polite">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={calculation.formattedTime}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="font-display text-3xl font-bold tracking-tight text-[#F2B035] tabular-nums sm:text-4xl"
                      >
                        {calculation.formattedTime}
                      </motion.div>
                    </AnimatePresence>

                    <p className="mt-1 font-mono text-xs text-[#3EC0B2]">
                      = {Number(calculation.rawHours.toFixed(2))} Hours (exact formula output)
                    </p>

                    {/* Selected Inputs & Formula Breakdown */}
                    <dl className="mt-5 space-y-2.5 rounded-xl border border-white/12 bg-white/8 p-4 text-xs backdrop-blur-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-white/70">Battery Capacity</dt>
                        <dd className="font-mono font-semibold text-white">
                          {calculation.capacityAh} Ah
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-white/70">Battery Voltage</dt>
                        <dd className="font-mono font-semibold text-white">
                          {calculation.voltage} V ({activeVoltageMeta.configNote})
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-white/70">Connected Load</dt>
                        <dd className="font-mono font-semibold text-white">
                          {calculation.loadWatts} Watts
                        </dd>
                      </div>
                      <div className="border-t border-white/12 pt-2.5">
                        <dt className="text-[11px] uppercase tracking-wider text-white/60">
                          Calculation Formula
                        </dt>
                        <dd className="mt-1 font-mono text-xs font-medium text-[#F2B035]">
                          ({calculation.capacityAh} × {calculation.voltage} × 0.8) ÷{' '}
                          {calculation.loadWatts} = {Number(calculation.rawHours.toFixed(2))} Hours
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div
                    className="mt-4 rounded-xl border border-white/15 bg-white/8 p-5 backdrop-blur-xs"
                    aria-live="polite"
                  >
                    <p className="font-display text-xl font-semibold text-white">
                      Enter valid positive values
                    </p>
                    <p className="mt-1.5 text-sm text-white/75">
                      Battery Capacity (Ah) and Total Electrical Load (Watts) must be greater than
                      zero to compute backup time.
                    </p>
                  </div>
                )}

                <div className="mt-5 space-y-2 rounded-xl border border-[#F2B035]/25 bg-[#0F2038]/70 p-4 text-xs leading-relaxed text-white/80">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B035]" />
                    <p>
                      This is an approximate battery backup calculation. Actual backup time may
                      vary depending on battery condition, inverter efficiency, battery
                      configuration and connected electrical load.
                    </p>
                  </div>
                  <p className="pl-6.5 text-[11px] text-[#3EC0B2]">
                    Ensure battery voltage and capacity are compatible with the selected battery
                    configuration.
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 border-t border-white/15 pt-5">
                <motion.a
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#F2B035] px-5 py-3 text-sm font-semibold text-[#0F2038] shadow-sm transition-colors hover:bg-[#E89B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
                  <span>Enquire Suitable Battery on WhatsApp</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
