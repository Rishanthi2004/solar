'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { buildWhatsAppUrl, SolarProduct } from '../data/solarData';
import { ResilientImage } from './ResilientImage';
import { SystemDiagramVisual } from './SystemDiagramVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: SolarProduct;
  index?: number;
  onViewDetails: (product: SolarProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index = 0,
  onViewDetails,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl(
    `Hello MASIMAGAM SOLAR AND BATTERY, I would like to enquire about ${product.name} (${product.category}).`
  );

  return (
    <motion.article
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
      className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#162B47]/10 bg-white transition-shadow duration-200 hover:border-[#27A59A]/45 hover:shadow-lg sm:rounded-2xl"
    >
      <button
        type="button"
        onClick={() => onViewDetails(product)}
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
            <span className="font-semibold text-[#18756C]">{product.category}</span>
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
          onClick={() => onViewDetails(product)}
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
};
