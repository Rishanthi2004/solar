'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory } from '../data/galleryData';
import { GalleryLightbox } from './GalleryLightbox';

export const GalleryShowcase: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All Photos' | GalleryCategory>(
    'All Photos'
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All Photos') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="bg-[#F4F7FA] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery photos by category"
          className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-[#162B47]/10 bg-white p-1.5 sm:flex-wrap sm:overflow-visible"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const selected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  selected ? 'text-white' : 'text-[#435B78] hover:text-[#162B47]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="gallery-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#18756C]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Photo Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: idx * 0.02 }}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.caption} in lightbox`}
                className="group relative aspect-4/3 w-full cursor-pointer overflow-hidden rounded-2xl bg-[#EEF3F8] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18756C]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F2038]/75 via-[#0F2038]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#162B47] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="inline-block rounded-md bg-[#F2B035] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F2038]">
                    {item.category}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-bold sm:text-base">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
};
