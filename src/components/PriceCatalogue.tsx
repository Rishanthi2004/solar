'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpDown,
  BatteryCharging,
  Calendar,
  Info,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BATTERY_CAPACITY_FILTERS,
  filterAndSortPriceItems,
  PRICE_BRANDS,
  PRICE_CATEGORIES,
  PRICE_LIST_ITEMS,
  PRICE_LIST_META,
  PriceBrand,
  PriceCategory,
  PriceListItem,
  PriceSortOrder,
} from '../data/priceListData';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/solarData';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const CATEGORY_PREVIEW_CARDS: {
  category: PriceCategory;
  image: string;
  caption: string;
}[] = [
  {
    category: 'Batteries',
    image: '/images/product_solar_battery_1797587190408.jpg',
    caption: 'Tubular & Semi-Tall',
  },
  {
    category: 'Lithium Batteries',
    image: '/images/about_solar_engineering_1797587188974.jpg',
    caption: 'Lithium-ion Storage',
  },
  {
    category: 'Inverters',
    image: '/images/product_solar_inverter_1797587191754.jpg',
    caption: 'Home & High-VA UPS/Inverters',
  },
  {
    category: 'Solar Panels',
    image: '/images/product_solar_panel_1797587191839.jpg',
    caption: 'Solar PV Modules',
  },
];

function buildProductWhatsAppHref(item: PriceListItem): string {
  const productLabel =
    item.model.toLowerCase().includes(item.brand.toLowerCase())
      ? item.model
      : `${item.brand} ${item.model}`;
  return buildWhatsAppUrl(
    `Hello Masimagam Solar & Batteries, I am interested in ${productLabel}. Please share the latest price and availability.`
  );
}

function buildProductContactHref(item: PriceListItem): string {
  const productLabel =
    item.model.toLowerCase().includes(item.brand.toLowerCase())
      ? item.model
      : `${item.brand} ${item.model}`;
  const systemType =
    item.category === 'Inverters'
      ? 'Solar Inverter'
      : item.category === 'Solar Panels'
        ? 'Solar Panels'
        : 'Solar Battery';

  const params = new URLSearchParams({
    system: systemType,
    message: `Hello Masimagam Solar & Batteries, I am interested in ${productLabel} (${item.specPrimary}). Please share the latest price and availability.`,
  });
  return `/contact?${params.toString()}`;
}

interface ProductRowActionsProps {
  item: PriceListItem;
}

const ProductRowActions: React.FC<ProductRowActionsProps> = ({ item }) => (
  <div className="flex items-center justify-end gap-2">
    <a
      href={buildProductWhatsAppHref(item)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${item.brand} ${item.model} on WhatsApp`}
      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#18756C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#135D55]"
    >
      <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
      <span>WhatsApp</span>
    </a>
    <Link
      href={buildProductContactHref(item)}
      className="inline-flex min-h-[36px] items-center whitespace-nowrap rounded-lg border border-[#162B47]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#162B47] transition-colors hover:border-[#27A59A] hover:bg-[#E7F5F3]/50"
    >
      Enquire
    </Link>
  </div>
);

interface SeriesGroupTableProps {
  seriesName: string;
  items: PriceListItem[];
  showSeriesHeading?: boolean;
}

const SeriesGroupTable: React.FC<SeriesGroupTableProps> = ({
  seriesName,
  items,
  showSeriesHeading = true,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#162B47]/10 bg-white shadow-2xs">
      {showSeriesHeading && (
        <div className="flex items-center justify-between border-b border-[#162B47]/10 bg-[#F4F7FA] px-5 py-3">
          <h4 className="font-display text-sm font-bold text-[#162B47] sm:text-base">
            {seriesName}
          </h4>
          <span className="font-mono text-xs text-[#5A708B]">
            {items.length} {items.length === 1 ? 'model' : 'models'}
          </span>
        </div>
      )}

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#162B47]/10 bg-white text-xs font-semibold uppercase tracking-wider text-[#5A708B]">
              <th className="px-5 py-3">Model</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Capacity / Spec</th>
              <th className="px-4 py-3">Warranty</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-5 py-3 text-right">Enquiry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#162B47]/8">
            {items.map((item) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-[#E7F5F3]/35"
              >
                <td className="px-5 py-3.5">
                  <p className="font-mono text-sm font-bold text-[#162B47]">{item.model}</p>
                  {!showSeriesHeading && (
                    <p className="text-xs text-[#5A708B]">{item.series}</p>
                  )}
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-[#435B78]">
                  {item.category}
                </td>
                <td className="px-4 py-3.5">
                  <span className="font-medium text-[#162B47]">{item.specPrimary}</span>
                  {item.specSecondary && (
                    <span className="ml-1.5 text-xs text-[#5A708B]">
                      ({item.specSecondary})
                    </span>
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
                <td className="px-4 py-3.5 text-right">
                  {item.priceDisplay ? (
                    <span className="inline-block rounded-lg bg-[#F2B035]/20 px-3 py-1 font-display text-base font-bold text-[#162B47] tabular-nums">
                      {item.priceDisplay}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#5A708B]">
                      Enquire for Price
                    </span>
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

      {/* Mobile Cards */}
      <div className="divide-y divide-[#162B47]/10 md:hidden">
        {items.map((item) => (
          <div key={item.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-sm font-bold text-[#162B47]">{item.model}</p>
                <p className="mt-0.5 text-xs text-[#5A708B]">
                  {item.category}
                  {!showSeriesHeading ? ` · ${item.series}` : ''}
                </p>
              </div>
              {item.priceDisplay ? (
                <span className="shrink-0 rounded-lg bg-[#F2B035]/22 px-2.5 py-1 font-display text-sm font-bold text-[#162B47] tabular-nums">
                  {item.priceDisplay}
                </span>
              ) : (
                <span className="shrink-0 rounded-md bg-[#F4F7FA] px-2.5 py-1 text-[11px] font-semibold text-[#5A708B]">
                  Enquire for Price
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[#F4F7FA] px-2.5 py-1 font-medium text-[#162B47]">
                {item.specPrimary}
                {item.specSecondary ? ` (${item.specSecondary})` : ''}
              </span>
              {item.warranty && (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#E7F5F3] px-2.5 py-1 font-semibold text-[#18756C]">
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                  <span>{item.warranty}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={buildProductWhatsAppHref(item)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#18756C] px-3 py-2 text-xs font-semibold text-white"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                href={buildProductContactHref(item)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#162B47]/15 bg-[#F4F7FA] px-3.5 py-2 text-xs font-semibold text-[#162B47]"
              >
                Enquire
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PriceCatalogue: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedBrand, setSelectedBrand] = useState<'All' | PriceBrand>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PriceCategory>('All');
  const [selectedCapacity, setSelectedCapacity] = useState<'All' | number>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<PriceSortOrder>('default');

  const filteredItems = useMemo(
    () =>
      filterAndSortPriceItems(PRICE_LIST_ITEMS, {
        brand: selectedBrand,
        category: selectedCategory,
        capacityAh: selectedCapacity,
        search: searchQuery,
        sortOrder,
      }),
    [selectedBrand, selectedCategory, selectedCapacity, searchQuery, sortOrder]
  );

  const eastmanItems = useMemo(
    () => filteredItems.filter((item) => item.brand === 'Eastman'),
    [filteredItems]
  );

  const vguardItems = useMemo(
    () => filteredItems.filter((item) => item.brand === 'V-Guard'),
    [filteredItems]
  );

  const groupBySeries = (items: PriceListItem[]) => {
    const groups = new Map<string, PriceListItem[]>();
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
    searchQuery.trim() !== '' ||
    sortOrder !== 'default';

  const resetAllFilters = () => {
    setSelectedBrand('All');
    setSelectedCategory('All');
    setSelectedCapacity('All');
    setSearchQuery('');
    setSortOrder('default');
  };

  return (
    <section className="bg-[#F4F7FA] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Visual Category Quick-Select Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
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
                className={`group flex items-center gap-3 overflow-hidden rounded-xl border bg-white p-2.5 text-left transition-all sm:p-3 ${
                  active
                    ? 'border-[#18756C] ring-2 ring-[#18756C]/20'
                    : 'border-[#162B47]/10 hover:border-[#27A59A]/60'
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

        {/* Interactive Filter Toolbar */}
        <div className="mt-6 rounded-2xl border border-[#162B47]/10 bg-white p-4 shadow-2xs sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Brand Tabs */}
            <div
              role="tablist"
              aria-label="Filter by brand"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#162B47]/10 bg-[#F4F7FA] p-1.5"
            >
              {(['All', ...PRICE_BRANDS] as const).map((brand) => {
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
                        layoutId="price-brand-pill"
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

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <label htmlFor="price-model-search" className="sr-only">
                Search by model number
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A708B]"
              />
              <input
                id="price-model-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model (e.g. EMSS, OMEGA, JAADOO)..."
                className="min-h-[44px] w-full rounded-xl border border-[#162B47]/15 bg-[#F4F7FA]/60 pl-10 pr-9 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:border-[#18756C] focus:bg-white focus:outline-none"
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

          {/* Category Pills + Capacity Filter + Price Sort */}
          <div className="mt-4 flex flex-col gap-3 border-t border-[#162B47]/10 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0">
              {(['All', ...PRICE_CATEGORIES] as const).map((cat) => {
                const selected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-[#18756C] bg-[#18756C] text-white'
                        : 'border-[#162B47]/12 bg-[#F4F7FA] text-[#435B78] hover:border-[#18756C]/50 hover:text-[#162B47]'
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
                <label htmlFor="price-capacity-filter" className="sr-only">
                  Filter by battery capacity
                </label>
                <BatteryCharging
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#18756C]"
                />
                <select
                  id="price-capacity-filter"
                  value={selectedCapacity}
                  onChange={(e) =>
                    setSelectedCapacity(
                      e.target.value === 'All' ? 'All' : Number(e.target.value)
                    )
                  }
                  className="min-h-[38px] rounded-lg border border-[#162B47]/15 bg-[#F4F7FA] pl-9 pr-3 text-xs font-semibold text-[#162B47] focus:border-[#18756C] focus:outline-none"
                >
                  <option value="All">All Capacities (Ah)</option>
                  {BATTERY_CAPACITY_FILTERS.map((ah) => (
                    <option key={ah} value={ah}>
                      {ah} Ah
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Sort */}
              <div className="relative">
                <label htmlFor="price-sort-select" className="sr-only">
                  Sort by price
                </label>
                <ArrowUpDown
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#18756C]"
                />
                <select
                  id="price-sort-select"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as PriceSortOrder)}
                  className="min-h-[38px] rounded-lg border border-[#162B47]/15 bg-[#F4F7FA] pl-8 pr-3 text-xs font-semibold text-[#162B47] focus:border-[#18756C] focus:outline-none"
                >
                  <option value="default">Sort: By Series</option>
                  <option value="low-to-high">Price: Low to High</option>
                  <option value="high-to-low">Price: High to Low</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#162B47]/15 bg-white px-3 text-xs font-semibold text-[#162B47] transition-colors hover:bg-[#F4F7FA]"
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
            Direct Enquiries:{' '}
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
          <div className="mt-6 rounded-2xl border border-[#162B47]/10 bg-white px-6 py-12 text-center">
            <p className="font-display text-lg font-bold text-[#162B47]">
              No matching models found
            </p>
            <p className="mt-1.5 text-sm text-[#5A708B]">
              Try clearing your search or switching brand, category, or capacity filters.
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
              key={`${selectedBrand}-${selectedCategory}-${selectedCapacity}-${sortOrder}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 space-y-10"
            >
              {/* EASTMAN SECTION */}
              {eastmanItems.length > 0 && (
                <div className="space-y-5">
                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#27A59A]/25 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex items-center gap-4">
                      <img
                        src="/brands/eastman.png"
                        alt="Eastman logo"
                        className="h-11 w-auto object-contain sm:h-12"
                      />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#162B47]">
                          Eastman Price List
                        </h3>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#18756C]">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Eastman price list date: {PRICE_LIST_META.eastmanDate}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {sortOrder === 'default' ? (
                    <div className="space-y-5">
                      {groupBySeries(eastmanItems).map(([seriesName, groupItems]) => (
                        <SeriesGroupTable
                          key={seriesName}
                          seriesName={seriesName}
                          items={groupItems}
                        />
                      ))}
                    </div>
                  ) : (
                    <SeriesGroupTable
                      seriesName="Eastman Sorted Results"
                      items={eastmanItems}
                      showSeriesHeading={false}
                    />
                  )}
                </div>
              )}

              {/* V-GUARD SECTION */}
              {vguardItems.length > 0 && (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#27A59A]/25 bg-white p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-4">
                        <img
                          src="/brands/vguard.png"
                          alt="V-Guard logo"
                          className="h-10 w-auto object-contain sm:h-11"
                        />
                        <div>
                          <h3 className="font-display text-xl font-bold text-[#162B47]">
                            V-Guard Range
                          </h3>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#18756C]">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>
                              V-Guard price list effective date:{' '}
                              {PRICE_LIST_META.vguardEffectiveDate}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-[#F2B035]/35 bg-[#F2B035]/10 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#162B47]">
                        V-Guard Price List Terms
                      </p>
                      <ul className="mt-2 space-y-1 text-xs text-[#2C435E]">
                        {PRICE_LIST_META.vguardTerms.map((term) => (
                          <li key={term} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#18756C]" />
                            <span>{term}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {sortOrder === 'default' ? (
                    <div className="space-y-5">
                      {groupBySeries(vguardItems).map(([seriesName, groupItems]) => (
                        <SeriesGroupTable
                          key={seriesName}
                          seriesName={seriesName}
                          items={groupItems}
                        />
                      ))}
                    </div>
                  ) : (
                    <SeriesGroupTable
                      seriesName="V-Guard Sorted Results"
                      items={vguardItems}
                      showSeriesHeading={false}
                    />
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Global Price & Availability Disclaimer */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#162B47]/12 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E89B2D]" />
            <p className="text-sm leading-relaxed text-[#2C435E]">
              {PRICE_LIST_META.disclaimer}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Hello Masimagam Solar & Batteries, I would like to confirm the latest battery and inverter prices.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#F2B035] px-4 py-2 text-xs font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#0F2038]" />
            <span>Confirm Latest Price</span>
          </a>
        </div>
      </div>
    </section>
  );
};
