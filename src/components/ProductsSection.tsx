import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, Search, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES,
  ProductCategory,
  SOLAR_PRODUCTS,
  SolarProduct,
} from '../data/solarData';
import { ResilientImage } from './ResilientImage';
import { SystemDiagramVisual } from './SystemDiagramVisual';

interface ProductsSectionProps {
  selectedCategory: 'All' | ProductCategory;
  onCategoryChange: (category: 'All' | ProductCategory) => void;
  onEnquireProduct: (product: SolarProduct) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  selectedCategory,
  onCategoryChange,
  onEnquireProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFiltering, setIsFiltering] = useState(false);
  const [activeProduct, setActiveProduct] = useState<SolarProduct | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleCategorySelect = (category: 'All' | ProductCategory) => {
    if (category === selectedCategory) return;
    if (!shouldReduceMotion) {
      setIsFiltering(true);
      setTimeout(() => setIsFiltering(false), 140);
    }
    onCategoryChange(category);
  };

  useEffect(() => {
    if (!activeProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SOLAR_PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    onCategoryChange('All');
  };

  return (
    <section id="products" className="bg-[#F4F7FA] py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#18756C] sm:text-sm">
              Products
            </p>
            <h2 className="text-balance mt-1.5 font-display text-2xl font-bold tracking-tight text-[#162B47] sm:mt-2 sm:text-4xl">
              Solar Equipment
            </h2>
            <p className="mt-1.5 hidden text-sm text-[#5A708B] sm:block">
              Sample specifications shown — enquire for exact models and pricing.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="product-search" className="sr-only">
              Search solar products
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A708B]"
            />
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="min-h-[42px] w-full rounded-xl border border-[#162B47]/15 bg-white pl-10 pr-9 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:border-[#27A59A] focus:outline-none sm:min-h-[44px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5A708B] hover:bg-[#F4F7FA] hover:text-[#162B47]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs: single scrollable row on mobile, wrapped on desktop */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="no-scrollbar mt-4 flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-[#162B47]/10 bg-white p-1.5 sm:mt-7 sm:flex-wrap sm:overflow-visible"
        >
          {(['All', ...PRODUCT_CATEGORIES] as const).map((category) => {
            const isSelected = selectedCategory === category;
            const mobileLabel =
              category === 'All'
                ? 'All'
                : category === 'On-grid Solar Systems'
                  ? 'On-Grid'
                  : category === 'Off-grid Solar Systems'
                    ? 'Off-Grid'
                    : category === 'Solar Water Pump Sets'
                      ? 'Pump Sets'
                      : category;
            const desktopLabel = category === 'All' ? 'All Categories' : category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategorySelect(category)}
                className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-[40px] sm:px-3.5 sm:py-2 sm:text-sm ${
                  isSelected ? 'text-white' : 'text-[#435B78] hover:text-[#162B47]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="product-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#162B47]"
                  />
                )}
                <span className="relative z-10 sm:hidden">{mobileLabel}</span>
                <span className="relative z-10 hidden sm:inline">{desktopLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid: compact 2-column on mobile, 3-column on desktop */}
        <div className="mt-5 sm:mt-8">
          {isFiltering ? (
            <div
              aria-live="polite"
              className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3"
            >
              {[1, 2, 3, 4].map((slot) => (
                <div
                  key={slot}
                  className="h-[230px] animate-pulse rounded-xl border border-[#162B47]/10 bg-white p-3 sm:h-[380px] sm:rounded-2xl sm:p-5"
                >
                  <div className="aspect-square w-full rounded-lg bg-[#E7F5F3] sm:aspect-4/3 sm:rounded-xl" />
                  <div className="mt-3 h-4 w-3/4 rounded bg-[#E7F5F3] sm:mt-5 sm:h-5" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#162B47]/10 bg-white px-6 py-10 text-center sm:py-12">
              <p className="font-display text-base font-semibold text-[#162B47] sm:text-lg">
                No matching solar products found
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#162B47] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#203E63]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => {
                  const whatsappHref = buildWhatsAppUrl(
                    `Hello Masimagam Solar & Batteries, I would like to enquire about ${product.name} (${product.category}).`
                  );

                  return (
                    <motion.article
                      key={product.id}
                      layout
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                      transition={{
                        duration: 0.32,
                        delay: index * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#162B47]/10 bg-white transition-shadow duration-200 hover:shadow-lg sm:rounded-2xl"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#27A59A]"
                      >
                        <div className="relative aspect-square w-full overflow-hidden bg-[#EEF3F8] sm:aspect-4/3">
                          {product.image ? (
                            <ResilientImage
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              fallbackTitle={product.name}
                            />
                          ) : (
                            <SystemDiagramVisual
                              variant={product.diagramType ?? 'ongrid'}
                              className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          )}
                        </div>

                        <div className="p-3 sm:p-6">
                          <div className="hidden items-center gap-2 text-xs text-[#5A708B] sm:flex">
                            <span className="font-medium text-[#18756C]">
                              {product.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Sample</span>
                          </div>

                          <h3 className="line-clamp-2 font-display text-xs font-bold leading-snug text-[#162B47] sm:mt-1.5 sm:text-xl">
                            {product.name}
                          </h3>
                          <p className="mt-1.5 hidden text-sm leading-relaxed text-[#435B78] sm:block">
                            {product.shortDescription}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 border-t border-[#162B47]/8 bg-[#F4F7FA]/75 p-2 sm:gap-2.5 sm:px-6 sm:py-3.5">
                        <motion.button
                          type="button"
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                          onClick={() => setActiveProduct(product)}
                          className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-[#162B47]/18 bg-white px-2 py-1.5 text-[11px] font-semibold text-[#162B47] transition-colors hover:border-[#27A59A]/60 hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27A59A] sm:min-h-[42px] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
                        >
                          <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          <span className="sm:hidden">Details</span>
                          <span className="hidden sm:inline">View Details</span>
                        </motion.button>

                        <motion.a
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Enquire about ${product.name} on WhatsApp`}
                          className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#162B47] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#203E63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B035] sm:min-h-[42px] sm:flex-1 sm:px-3.5 sm:py-2"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                          <span className="hidden sm:inline">WhatsApp</span>
                        </motion.a>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Product Details Modal */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2038]/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-[#162B47] shadow-sm transition-colors hover:bg-[#F4F7FA]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-16/10 w-full overflow-hidden bg-[#EEF3F8]">
                {activeProduct.image ? (
                  <ResilientImage
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="h-full w-full object-cover"
                    fallbackTitle={activeProduct.name}
                  />
                ) : (
                  <SystemDiagramVisual
                    variant={activeProduct.diagramType ?? 'ongrid'}
                    className="h-full w-full"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A708B]">
                  <span className="font-semibold text-[#18756C]">{activeProduct.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProduct.specNote}</span>
                </div>

                <h3
                  id="product-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#162B47]"
                >
                  {activeProduct.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#435B78]">
                  {activeProduct.fullDescription}
                </p>

                <div className="mt-5 rounded-xl border border-[#162B47]/10 bg-[#F4F7FA] p-4 sm:p-5">
                  <dl className="divide-y divide-[#162B47]/10 text-sm">
                    {activeProduct.sampleSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col justify-between gap-1 py-2 sm:flex-row sm:items-center"
                      >
                        <dt className="text-[#5A708B]">{spec.label}</dt>
                        <dd className="font-medium text-[#162B47]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <p className="mt-4 text-xs text-[#5A708B]">
                  <span className="font-semibold text-[#162B47]">Applications: </span>
                  {activeProduct.applications.join(' · ')}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      const prod = activeProduct;
                      setActiveProduct(null);
                      onEnquireProduct(prod);
                    }}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-lg bg-[#F2B035] px-5 py-2.5 text-sm font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
                  >
                    Request Quote
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Masimagam Solar & Batteries, please share available options and pricing for ${activeProduct.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#162B47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#203E63]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
