'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES,
  ProductCategory,
  SOLAR_PRODUCTS,
  SolarProduct,
} from '../data/solarData';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import { SystemDiagramVisual } from './SystemDiagramVisual';

export const ProductsSection: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<SolarProduct | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (categoryParam && PRODUCT_CATEGORIES.includes(categoryParam as ProductCategory)) {
      setSelectedCategory(categoryParam as ProductCategory);
    }
  }, [categoryParam]);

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

  const handleRequestQuote = (product: SolarProduct) => {
    setActiveProduct(null);
    const params = new URLSearchParams({
      system: product.systemTypeOption,
      message: `Hello Masimagam Solar & Batteries, I would like to know more about ${product.name} (${product.category}). Please share the product details and availability.`,
    });
    router.push(`/contact?${params.toString()}`);
  };

  return (
    <section id="products" className="bg-[#F4F7FA] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-[#162B47] sm:text-3xl">
              Take a Look at What We Offer
            </h2>
            <p className="mt-1.5 text-sm text-[#5A708B]">
              Pick a category or search below. Click any product to see details or message us on WhatsApp.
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
              className="min-h-[44px] w-full rounded-xl border border-[#162B47]/15 bg-white pl-10 pr-9 text-sm text-[#162B47] placeholder:text-[#6E839B] focus:border-[#27A59A] focus:outline-none"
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

        <div
          role="tablist"
          aria-label="Filter products by category"
          className="no-scrollbar mt-6 flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-[#162B47]/10 bg-white p-1.5 sm:flex-wrap sm:overflow-visible"
        >
          {(['All', ...PRODUCT_CATEGORIES] as const).map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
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
                <span className="relative z-10">{category === 'All' ? 'All Categories' : category}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#162B47]/10 bg-white px-6 py-12 text-center">
              <p className="font-display text-lg font-semibold text-[#162B47]">
                No matching products found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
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
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onViewDetails={setActiveProduct}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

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
                    onClick={() => handleRequestQuote(activeProduct)}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-lg bg-[#F2B035] px-5 py-2.5 text-sm font-semibold text-[#0F2038] transition-colors hover:bg-[#E89B2D]"
                  >
                    Request Quote
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Masimagam Solar & Batteries, I would like to know more about ${activeProduct.name} (${activeProduct.category}). Please share the product details and availability.`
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
