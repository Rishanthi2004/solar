'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BatteryCharging,
  ChevronDown,
  Info,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import {
  BATTERY_CAPACITY_FILTERS,
  CATALOGUE_BRANDS,
  CATALOGUE_CATEGORIES,
  CATALOGUE_ITEMS,
  CatalogueBrand,
  CatalogueCategory,
  CatalogueItem,
  filterCatalogueItems,
  VOLTAGE_FILTERS,
} from '../data/catalogueData';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/solarData';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const CATEGORY_PREVIEW_CARDS: {
  category: CatalogueCategory;
  image: string;
  caption: string;
}[] = [
  {
    category: 'Batteries',
    image: '/images/real-sfsonic-battery.avif',
    caption: 'Tubular & Semi-Tall',
  },
  {
    category: 'Lithium Batteries',
    image: '/images/real-eastman-inverter-lithium.jpg',
    caption: 'Lithium-ion Storage',
  },
  {
    category: 'Inverters',
    image: '/images/real-sunora-inverter.jpg',
    caption: '12V / 24V / 36V / 48V',
  },
  {
    category: 'Solar Panels',
    image: '/images/real-rooftop-solar.webp',
    caption: 'Solar PV Modules',
  },
];

function getFullModelLabel(item: CatalogueItem): string {
  return item.model.toLowerCase().includes(item.brand.toLowerCase())
    ? item.model
    : `${item.brand} ${item.model}`;
}

function buildProductWhatsAppHref(item: CatalogueItem): string {
  const modelLabel = getFullModelLabel(item);
  return buildWhatsAppUrl(
    `Hello Masimagam Solar & Batteries, I would like to know more about ${modelLabel}. Please share the product details and availability.`
  );
}

function buildProductEnquiryHref(item: CatalogueItem): string {
  const modelLabel = getFullModelLabel(item);
  const systemType =
    item.category === 'Inverters'
      ? 'Solar Inverter'
      : item.category === 'Solar Panels'
        ? 'Solar Panels'
        : 'Solar Battery';

  const params = new URLSearchParams({
    system: systemType,
    message: `Hello Masimagam Solar & Batteries, I would like to know more about ${modelLabel}. Please share the product details and availability.`,
  });
  return `/contact?${params.toString()}`;
}

const ProductRowActions: React.FC<{ item: CatalogueItem }> = ({ item }) => (
  <div className="flex items-center justify-end gap-2">
    <a
      href={buildProductWhatsAppHref(item)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${getFullModelLabel(item)} on WhatsApp`}
      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#18756C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#135D55]"
    >
      <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
      <span>WhatsApp</span>
    </a>
    <Link
      href={buildProductEnquiryHref(item)}
      className="inline-flex min-h-[36px] items-center whitespace-nowrap rounded-lg border border-[#162B47]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#162B47] transition-colors hover:border-[#27A59A] hover:bg-[#E7F5F3]/50"
    >
      Enquire
    </Link>
  </div>
);

interface SeriesTableProps {
  seriesName: string;
  items: CatalogueItem[];
  defaultMobileOpen?: boolean;
  forceMobileOpen?: boolean;
}

const SeriesGroupTable: React.FC<SeriesTableProps> = ({
  seriesName,
  items,
  defaultMobileOpen = false,
  forceMobileOpen = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(defaultMobileOpen);
  const isMobileExpanded = forceMobileOpen || mobileOpen;

  return (
    <div className="overflow-hidden rounded-xl border border-[#162B47]/10 bg-white shadow-2xs sm:rounded-2xl">
      {/* Desktop Static Series Header */}
      <div className="hidden items-center justify-between border-b border-[#162B47]/10 bg-[#F4F7FA] px-5 py-3 md:flex">
        <h4 className="font-display text-base font-bold text-[#162B47]">{seriesName}</h4>
        <span className="font-mono text-xs text-[#5A708B]">
          {items.length} {items.length === 1 ? 'model' : 'models'}
        </span>
      </div>

      {/* Mobile Collapsible Accordion Header */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={isMobileExpanded}
        className="flex w-full items-center justify-between bg-[#F4F7FA] px-3.5 py-2.5 text-left md:hidden"
      >
        <div className="flex min-w-0 items-center gap-2">
          <h4 className="truncate font-display text-sm font-bold text-[#162B47]">
            {seriesName}
          </h4>
          <span className="shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#5A708B]">
            {items.length}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#18756C] transition-transform duration-200 ${
            isMobileExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#162B47]/10 bg-white text-xs font-semibold uppercase tracking-wider text-[#5A708B]">
              <th className="px-5 py-3">Product &amp; Model</th>
              <th className="px-4 py-3">Category / Type</th>
              <th className="px-4 py-3">Capacity / VA</th>
              <th className="px-4 py-3">Voltage</th>
              <th className="px-4 py-3">Warranty</th>
              <th className="px-5 py-3 text-right">Enquiry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#162B47]/8">
            {items.map((item) => (
              <tr key={item.id} className="transition-colors hover:bg-[#E7F5F3]/35">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#162B47]/10 bg-[#EEF3F8]">
                      <ResilientImage
                        src={item.image}
                        alt={getFullModelLabel(item)}
                        className="h-full w-full object-cover"
                        fallbackTitle={item.model}
                      />
                    </div>
                    <div>
                      <p className="font-mono text-sm font-bold text-[#162B47]">{item.model}</p>
                      <p className="text-xs text-[#5A708B]">{item.series}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-[#435B78]">
                  <span className="font-semibold text-[#162B47]">{item.category}</span>
                  {item.specPrimary && !item.specPrimary.endsWith('VA') && (
                    <span className="ml-1.5 text-[#5A708B]">· {item.specPrimary}</span>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  {item.capacityDisplay ? (
                    <span className="rounded-md bg-[#F2B035]/18 px-2.5 py-1 font-mono text-xs font-bold text-[#162B47]">
                      {item.capacityDisplay}
                    </span>
                  ) : item.specPrimary && item.specPrimary.endsWith('VA') ? (
                    <span className="rounded-md bg-[#F2B035]/18 px-2.5 py-1 font-mono text-xs font-bold text-[#162B47]">
                      {item.specPrimary}
                    </span>
                  ) : (
                    <span className="text-xs text-[#5A708B]">—</span>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  {item.voltage ? (
                    <span className="rounded-md bg-[#F4F7FA] px-2.5 py-1 font-mono text-xs font-semibold text-[#162B47]">
                      {item.voltage}
                    </span>
                  ) : (
                    <span className="text-xs text-[#5A708B]">—</span>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  {item.warranty ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#E7F5F3] px-2.5 py-1 text-xs font-semibold text-[#18756C]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.warranty}</span>
                    </span>
                  ) : (
                    <span className="text-xs text-[#5A708B]">Confirm on enquiry</span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <ProductRowActions item={item} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Compact Mobile Rows (Accordion Body) */}
      {isMobileExpanded && (
        <div className="divide-y divide-[#162B47]/8 border-t border-[#162B47]/10 md:hidden">
          {items.map((item) => {
            const capOrVa =
              item.capacityDisplay ||
              (item.specPrimary && item.specPrimary.endsWith('VA') ? item.specPrimary : null);

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2.5 px-3.5 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-xs font-bold text-[#162B47]">
                    {item.model}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                    {capOrVa && (
                      <span className="rounded bg-[#F2B035]/20 px-1.5 py-0.5 font-mono font-bold text-[#162B47]">
                        {capOrVa}
                      </span>
                    )}
                    {item.voltage && (
                      <span className="rounded bg-[#F4F7FA] px-1.5 py-0.5 font-mono font-semibold text-[#162B47]">
                        {item.voltage}
                      </span>
                    )}
                    {item.specPrimary && !item.specPrimary.endsWith('VA') && (
                      <span className="text-[#5A708B]">{item.specPrimary}</span>
                    )}
                    {item.warranty && (
                      <span className="rounded bg-[#E7F5F3] px-1.5 py-0.5 font-semibold text-[#18756C]">
                        {item.warranty}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={buildProductWhatsAppHref(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${getFullModelLabel(item)} on WhatsApp`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#18756C] px-2.5 text-[11px] font-semibold text-white"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>Ask</span>
                  </a>
                  <Link
                    href={buildProductEnquiryHref(item)}
                    className="inline-flex h-8 items-center rounded-lg border border-[#162B47]/15 bg-[#F4F7FA] px-2 text-[11px] font-semibold text-[#162B47]"
                  >
                    Quote
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const BrandCatalogue: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedBrand, setSelectedBrand] = useState<'All' | CatalogueBrand>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CatalogueCategory>('All');
  const [selectedCapacity, setSelectedCapacity] = useState<'All' | number>('All');
  const [selectedVoltage, setSelectedVoltage] = useState<'All' | string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () =>
      filterCatalogueItems(CATALOGUE_ITEMS, {
        brand: selectedBrand,
        category: selectedCategory,
        capacityAh: selectedCapacity,
        voltage: selectedVoltage,
        search: searchQuery,
      }),
    [selectedBrand, selectedCategory, selectedCapacity, selectedVoltage, searchQuery]
  );

  const eastmanItems = useMemo(
    () => filteredItems.filter((item) => item.brand === 'Eastman'),
    [filteredItems]
  );

  const vguardItems = useMemo(
    () => filteredItems.filter((item) => item.brand === 'V-Guard'),
    [filteredItems]
  );

  const groupBySeries = (items: CatalogueItem[]) => {
    const groups = new Map<string, CatalogueItem[]>();
    for (const item of items) {
      const existing = groups.get(item.series) ?? [];
      existing.push(item);
      groups.set(item.series, existing);
    }
    return Array.from(groups.entries());
  };

  const hasActiveFilters =
    selectedBrand !== 'All' ||
    selectedCategory !== 'All' ||
    selectedCapacity !== 'All' ||
    selectedVoltage !== 'All' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedBrand('All');
    setSelectedCategory('All');
    setSelectedCapacity('All');
    setSelectedVoltage('All');
    setSearchQuery('');
  };

  return (
    <section id="brand-catalogue" className="border-t border-[#162B47]/10 bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
            Eastman &amp; V-Guard Model Catalogue
          </h2>
          <p className="mt-1.5 text-sm text-[#435B78]">
            Compare model numbers, capacities, voltages and warranty details. Message us on
            WhatsApp for current availability.
          </p>
        </div>

        {/* Category Quick-Select Photo Cards */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {CATEGORY_PREVIEW_CARDS.map((card) => {
            const active = selectedCategory === card.category;
            return (
              <button
                key={card.category}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) =>
                    prev === card.category ? 'All' : card.category
                  )
                }
                className={`group flex items-center gap-3 overflow-hidden rounded-xl border bg-[#F4F7FA] p-2.5 text-left transition-all sm:p-3 ${
                  active
                    ? 'border-[#18756C] bg-white ring-2 ring-[#18756C]/20'
                    : 'border-[#162B47]/10 hover:border-[#27A59A]/60 hover:bg-white'
                }`}
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#EEF3F8] sm:h-14 sm:w-14">
                  <ResilientImage
                    src={card.image}
                    alt={card.category}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    fallbackTitle={card.category}
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold text-[#162B47] sm:text-sm">
                    {card.category}
                  </p>
                  <p className="truncate text-[11px] text-[#5A708B]">{card.caption}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Filter Toolbar */}
        <div className="mt-6 rounded-2xl border border-[#162B47]/10 bg-[#F4F7FA] p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Brand Tabs */}
            <div
              role="tablist"
              aria-label="Select brand"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#162B47]/10 bg-white p-1.5"
            >
              {(['All', ...CATALOGUE_BRANDS] as const).map((brand) => {
                const selected = selectedBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedBrand(brand)}
                    className={`relative min-h-[40px] shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      selected ? 'text-white' : 'text-[#435B78] hover:text-[#162B47]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="catalogue-brand-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#162B47]"
                      />
                    )}
                    <span className="relative z-10">
                      {brand === 'All' ? 'All Brands' : brand}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search by Model Number */}
            <div className="relative w-full lg:w-80">
              <label htmlFor="catalogue-model-search" className="sr-only">
                Search by model number
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A708B]"
              />
              <input
                id="catalogue-model-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model (e.g. EMSS, OMEGA, JAADOO)..."
                className="min-h-[44px] w-full rounded-xl border border-[#162B47]/15 bg-white pl-10 pr-9 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:border-[#18756C] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear model search"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5A708B] hover:bg-[#F4F7FA] hover:text-[#162B47]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Pills + Capacity Filter + Voltage Filter */}
          <div className="mt-4 flex flex-col gap-3 border-t border-[#162B47]/10 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0">
              {(['All', ...CATALOGUE_CATEGORIES] as const).map((cat) => {
                const selected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-[#18756C] bg-[#18756C] text-white'
                        : 'border-[#162B47]/12 bg-white text-[#435B78] hover:border-[#18756C]/50 hover:text-[#162B47]'
                    }`}
                  >
                    {cat === 'All' ? 'All Categories' : cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Battery Capacity Filter */}
              <div className="relative">
                <label htmlFor="catalogue-capacity-filter" className="sr-only">
                  Filter by battery capacity
                </label>
                <BatteryCharging
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#18756C]"
                />
                <select
                  id="catalogue-capacity-filter"
                  value={selectedCapacity}
                  onChange={(e) =>
                    setSelectedCapacity(
                      e.target.value === 'All' ? 'All' : Number(e.target.value)
                    )
                  }
                  className="min-h-[38px] rounded-lg border border-[#162B47]/15 bg-white pl-9 pr-3 text-xs font-semibold text-[#162B47] focus:border-[#18756C] focus:outline-none"
                >
                  <option value="All">All Capacities (Ah)</option>
                  {BATTERY_CAPACITY_FILTERS.map((ah) => (
                    <option key={ah} value={ah}>
                      {ah} Ah
                    </option>
                  ))}
                </select>
              </div>

              {/* Voltage Filter */}
              <div className="relative">
                <label htmlFor="catalogue-voltage-filter" className="sr-only">
                  Filter by voltage
                </label>
                <Zap
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#E89B2D]"
                />
                <select
                  id="catalogue-voltage-filter"
                  value={selectedVoltage}
                  onChange={(e) => setSelectedVoltage(e.target.value)}
                  className="min-h-[38px] rounded-lg border border-[#162B47]/15 bg-white pl-8 pr-3 text-xs font-semibold text-[#162B47] focus:border-[#18756C] focus:outline-none"
                >
                  <option value="All">All Voltages</option>
                  {VOLTAGE_FILTERS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#162B47]/15 bg-white px-3 text-xs font-semibold text-[#162B47] transition-colors hover:bg-[#E7F5F3]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A708B]">
          <p>
            Showing <span className="font-semibold text-[#162B47]">{filteredItems.length}</span>{' '}
            {filteredItems.length === 1 ? 'model' : 'models'}
          </p>
          <p>
            Call for details:{' '}
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-mono font-semibold text-[#18756C] hover:underline"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#162B47]/10 bg-[#F4F7FA] px-6 py-12 text-center">
            <p className="font-display text-lg font-bold text-[#162B47]">
              No matching models found
            </p>
            <p className="mt-1.5 text-sm text-[#5A708B]">
              Try clearing your search or changing brand, category, capacity, or voltage filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#162B47] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#203E63]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedBrand}-${selectedCategory}-${selectedCapacity}-${selectedVoltage}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 space-y-10"
            >
              {/* EASTMAN SECTION */}
              {eastmanItems.length > 0 && (
                <div className="space-y-3 md:space-y-5">
                  <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#27A59A]/25 bg-[#F4F7FA] p-3.5 sm:flex-row sm:items-center sm:rounded-2xl sm:p-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img
                        src="/brands/eastman.png"
                        alt="Eastman logo"
                        className="h-9 w-auto object-contain sm:h-12"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#162B47] sm:text-xl">
                          Eastman Products
                        </h3>
                        <p className="mt-0.5 hidden text-xs text-[#435B78] sm:block">
                          Batteries (City Max, Smart, Dawn, Regular, Special), Solar Panels &amp;
                          Inverters (Wattrix, Sino Spark, Omega, Sino)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 md:space-y-5">
                    {groupBySeries(eastmanItems).map(([seriesName, groupItems], idx) => (
                      <SeriesGroupTable
                        key={seriesName}
                        seriesName={seriesName}
                        items={groupItems}
                        defaultMobileOpen={idx === 0}
                        forceMobileOpen={hasActiveFilters}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* V-GUARD SECTION */}
              {vguardItems.length > 0 && (
                <div className="space-y-3 md:space-y-5">
                  <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#27A59A]/25 bg-[#F4F7FA] p-3.5 sm:flex-row sm:items-center sm:rounded-2xl sm:p-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img
                        src="/brands/vguard.png"
                        alt="V-Guard logo"
                        className="h-8 w-auto object-contain sm:h-11"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#162B47] sm:text-xl">
                          V-Guard Products
                        </h3>
                        <p className="mt-0.5 hidden text-xs text-[#435B78] sm:block">
                          Inverters (Jaadoo, Mili, HKVA Smart), Tubular Batteries &amp; LI-ENERGY
                          Lithium-ion
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 md:space-y-5">
                    {groupBySeries(vguardItems).map(([seriesName, groupItems], idx) => (
                      <SeriesGroupTable
                        key={seriesName}
                        seriesName={seriesName}
                        items={groupItems}
                        defaultMobileOpen={idx === 0}
                        forceMobileOpen={hasActiveFilters}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Enquiry CTA Note (No Prices) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#162B47]/12 bg-[#F4F7FA] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#18756C]" />
            <p className="text-sm leading-relaxed text-[#2C435E]">
              Need current availability or help choosing the right capacity and voltage? Contact us
              directly on WhatsApp or visit our store in Thottiyam.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Hello Masimagam Solar & Batteries, I would like to know more about your Eastman and V-Guard battery and inverter models. Please share product details and availability.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#F2B035] px-4 py-2 text-xs font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
