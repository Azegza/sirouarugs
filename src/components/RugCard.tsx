/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RugProduct } from '../types';
import { Heart } from 'lucide-react';

interface RugCardProps {
  key?: any;
  product: RugProduct;
  lang: 'en' | 'fr' | 'gr';
  currency: 'MAD' | 'EUR' | 'USD';
  onViewDetails: (slug: string) => void;
  onAddToCart: (product: RugProduct) => void;
  minimal?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (productId: string) => void;
}

export default function RugCard({
  product,
  lang,
  currency,
  onViewDetails,
  onAddToCart,
  minimal = false,
  isFavorite = false,
  onToggleFavorite
}: RugCardProps) {
  
  // Format price based on preferred currency
  const getFormattedPrice = () => {
    switch (currency) {
      case 'EUR':
        return `${product.priceEUR.toLocaleString('en-US', { minimumFractionDigits: 0 })} €`;
      case 'USD':
        return `$${product.priceUSD.toLocaleString('en-US', { minimumFractionDigits: 0 })}`;
      case 'MAD':
      default:
        return `${product.priceMAD.toLocaleString('en-MA', { minimumFractionDigits: 0 })} DH`;
    }
  };

  const isOutOfStock = product.stock === 0;

  const translations = {
    en: {
      viewStory: 'View Details',
      soldOut: 'Acquired'
    },
    fr: {
      viewStory: 'En savoir plus',
      soldOut: 'Acquis'
    },
    gr: {
      viewStory: 'Details ansehen',
      soldOut: 'Ausverkauft'
    }
  };

  const t = translations[lang] || translations.en;

  // Premium, clean solid-white card layout
  return (
    <article 
      className="group bg-white border border-[#EAEAE9] rounded-xl overflow-hidden hover:shadow-lg hover:border-[#8E4432]/40 transition-all duration-500 flex flex-col h-full relative text-left cursor-pointer"
      id={`rug-card-${product.id}`}
      onClick={() => onViewDetails(product.slug)}
    >
      {/* Product Image Section */}
      <div className="relative overflow-hidden aspect-[4/3] bg-[#F5F5F3]">
        <img
          src={product.images[0]}
          alt={lang === 'fr' ? product.title : product.titleEn}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
        />
        {/* Subtle warm overlay */}
        <div className="absolute inset-0 bg-[#8E4432]/2 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>

        {/* Favorite toggle floating */}
        {onToggleFavorite && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product.id);
            }}
            className="absolute top-3.5 right-3.5 z-20 p-2 bg-white/80 hover:bg-white text-[#8F877C] hover:text-rose-600 rounded-full shadow-xs transition-all cursor-pointer active:scale-90 border border-neutral-100"
            aria-label="Toggle Favorite"
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-600 text-rose-600' : ''}`} />
          </button>
        )}
      </div>

      {/* Details Section */}
      <div className="p-4.5 flex flex-col flex-grow">
        {/* Category & Dimensions */}
        <div className="text-[9px] tracking-[0.15em] uppercase text-[#8F877C] font-semibold mb-1.5 flex items-center justify-between">
          <span>{product.category}</span>
          <span className="font-mono">{product.dimensions} cm</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-base font-bold text-[#2D2A26] line-clamp-1 group-hover:text-[#8E4432] transition-colors leading-tight mb-1">
          {lang === 'fr' ? product.title : product.titleEn}
        </h3>

        {/* Origin & Cooperative */}
        <p className="text-xs text-[#8F877C] font-normal leading-relaxed mb-4">
          {product.origin.split(',')[0]} • {product.cooperative.name}
        </p>

        {/* Price & View CTA */}
        <div className="flex items-center justify-between mt-auto pt-3.5 border-t border-[#F2F2F1]">
          <span className="text-base font-serif font-bold text-[#8E4432]">
            {isOutOfStock ? (
              <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">{t.soldOut}</span>
            ) : (
              getFormattedPrice()
            )}
          </span>
          
          <span className="text-[10px] uppercase tracking-wider font-bold text-[#8F877C] group-hover:text-[#8E4432] group-hover:underline transition-all">
            {t.viewStory}
          </span>
        </div>
      </div>
    </article>
  );
}
