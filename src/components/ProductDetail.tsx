/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { RugProduct } from '../types';
import { ShieldCheck, Calendar, Eye, Heart, Award, Sparkles, MessageSquare, MapPin, CheckCircle, ArrowLeft, Info, HelpCircle, ShoppingBag, Feather, Flower, User, Sprout } from 'lucide-react';

interface ProductDetailProps {
  product: RugProduct;
  lang: 'en' | 'fr' | 'gr';
  currency: 'MAD' | 'EUR' | 'USD';
  onBack: () => void;
  onAddToCart: (product: RugProduct) => void;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onNavigate?: (view: string, slug?: string) => void;
}

export default function ProductDetail({
  product,
  lang,
  currency,
  onBack,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
  onNavigate
}: ProductDetailProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'process' | 'weaver'>('details');
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [isZoomed, setIsZoomed] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState<Array<{ name: string; rating: number; text: string; date: string }>>([
    { name: "Laurence D.", rating: 5, text: "Magnifique tapis d'une qualité incroyable. La laine est d'une douceur rare et le design réversible noir et blanc s'intègre parfaitement dans mon intérieur moderne. Envoi rapide et certificat d'authenticité fourni. Quel bonheur d'aider une coopérative rurale !", date: "2026-06-15" },
    { name: "Marc-Antoine P.", rating: 5, text: "The weaving is exceptionally tight. Knowing Fatima made this in 45 days makes it feel like an absolute treasure. 100% authentic Moroccan craft.", date: "2026-05-20" }
  ]);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Dynamic injection of JSON-LD Structured Data
  useEffect(() => {
    // Generate JSON-LD schema
    const appUrl = window.location.origin;
    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": lang === 'fr' ? product.title : product.titleEn,
      "image": product.images.map(img => img),
      "description": lang === 'fr' ? product.longDescription : product.longDescriptionEn,
      "sku": product.id,
      "mpn": product.certificateNo,
      "brand": {
        "@type": "Brand",
        "name": "Siroua Rugs - Authentic Handmade Berber Rugs"
      },
      "category": `Berber Rug / Tapis Berbère / ${product.category}`,
      "material": lang === 'fr' ? product.material : product.materialEn,
      "countryOfOrigin": {
        "@type": "Country",
        "name": "Morocco"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": product.rating.toString(),
        "reviewCount": (product.ratingCount + reviews.length).toString(),
        "bestRating": "5",
        "worstRating": "1"
      },
      "offers": {
        "@type": "Offer",
        "url": `${appUrl}/${product.categorySlug}/${product.slug}`,
        "priceCurrency": currency,
        "price": currency === 'MAD' ? product.priceMAD : currency === 'EUR' ? product.priceEUR : product.priceUSD,
        "priceValidUntil": "2027-12-31",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        "seller": {
          "@type": "Organization",
          "name": product.cooperative.name,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": product.cooperative.location,
            "addressCountry": "MA"
          }
        },
        "shippingDetails": {
          "@type": "OfferShippingDetails",
          "shippingRate": {
            "@type": "MonetaryAmount",
            "value": "0",
            "currency": currency
          },
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": {
              "@type": "QuantitativeValue",
              "minValue": 1,
              "maxValue": 2,
              "unitCode": "DAY"
            },
            "transitTime": {
              "@type": "QuantitativeValue",
              "minValue": 5,
              "maxValue": 9,
              "unitCode": "DAY"
            }
          }
        }
      }
    };

    // Create script tag
    const scriptId = `jsonld-product-${product.id}`;
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
    
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    
    scriptTag.text = JSON.stringify(schema);

    // Cleanup script on unmount
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [product, lang, currency, reviews]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)'
    });
  };

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomStyle({});
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewText) return;

    const newReview = {
      name: reviewName,
      rating: reviewRating,
      text: reviewText,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([newReview, ...reviews]);
    setReviewName('');
    setReviewText('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  const getPrice = () => {
    if (currency === 'EUR') return `${product.priceEUR} €`;
    if (currency === 'USD') return `$${product.priceUSD}`;
    return `${product.priceMAD.toLocaleString('fr-MA')} DH`;
  };

  return (
    <div className="bg-[#FAF6F0] py-8 sm:py-12" id={`product-detail-view-${product.id}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs / Back button */}
        <div className="mb-6 flex items-center justify-between">
          <button
            id="pdp-back-btn"
            onClick={onBack}
            className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#5C564E] hover:text-garance transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'fr' ? 'Retour à la collection' : 'Back to collection'}
          </button>
          
          <div className="hidden sm:flex text-xs text-[#8F877C] gap-1.5 items-center">
            <span>Siroua Rugs</span>
            <span>/</span>
            <span className="capitalize">{product.categorySlug.replace('-', ' ')}</span>
            <span>/</span>
            <span className="font-semibold text-[#2D2A26]">{product.title}</span>
          </div>
        </div>

        {/* Core Product Presentation (2 columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Column 1: Multi-Image Gallery with High Zoom */}
          <div className="lg:col-span-7 space-y-4">
            <div 
              id="pdp-main-image-container"
              className="relative overflow-hidden aspect-[4/3] rounded-2xl border border-[#E9E4DC] bg-[#EAE6DF] cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={product.images[activeImageIdx]}
                alt={lang === 'fr' ? product.title : product.titleEn}
                style={zoomStyle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-200"
              />
              
              {/* Floating Artisan Certificate Stamp */}
              <div className="absolute top-4 left-4 z-20 pointer-events-none select-none">
                <div className="bg-[#FAF9F5]/90 backdrop-blur-md border-2 border-dashed border-[#8E4432]/60 rounded-full w-20 h-20 flex flex-col items-center justify-center rotate-[-12deg] shadow-lg p-1 text-center">
                  <div className="border border-[#8E4432]/40 rounded-full w-full h-full flex flex-col items-center justify-center">
                    <span className="text-[7px] text-[#8E4432]/85 uppercase tracking-widest font-black leading-none mb-0.5">ARTISAN</span>
                    <span className="text-[9px] text-[#8E4432] font-mono font-black tracking-tighter leading-none">CERTIFIED</span>
                    <span className="text-[8px] text-[#8E4432]/70 font-mono font-bold mt-0.5">#{product.certificateNo}</span>
                  </div>
                </div>
              </div>

              {!isZoomed && (
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white rounded-full p-2 text-xs flex items-center gap-1.5 shadow-sm">
                  <Eye className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Survolez pour zoomer</span>
                </div>
              )}
            </div>

            {/* Gallery Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  id={`pdp-thumb-${idx}`}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative flex-shrink-0 w-20 sm:w-24 aspect-[4/3] rounded-lg overflow-hidden border-2 bg-[#EAE6DF] transition-all ${
                    activeImageIdx === idx ? 'border-garance scale-95 shadow' : 'border-[#EBE7DF] hover:border-[#8F877C]'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Preview ${idx + 1}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Social Impact / Trust badges in side block */}
            <div className="bg-[#FAF9F5] rounded-xl p-5 border border-[#EBE7DF] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-2.5 text-left">
                <ShieldCheck className="w-5 h-5 text-garance shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wide">
                    {lang === 'fr' ? '100% Équitable' : '100% Fair Trade'}
                  </h4>
                  <p className="text-[11px] text-[#5C564E] leading-relaxed mt-1">
                    {lang === 'fr' ? 'Zéro intermédiaire. Revenu complet versé à l\'artisane.' : 'Zero middlemen. Complete revenue paid to the artisan.'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-left">
                <Award className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wide">
                    {lang === 'fr' ? 'Pièce Certifiée' : 'Certified Masterpiece'}
                  </h4>
                  <p className="text-[11px] text-[#5C564E] leading-relaxed mt-1">
                    {lang === 'fr' ? `Numéro officiel : ${product.certificateNo}` : `Official certificate: ${product.certificateNo}`}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-left">
                <Feather className="w-5 h-5 text-[#8E4432] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wide">
                    {lang === 'fr' ? 'Matériaux Pur Siroua' : 'Pure Siroua Wool'}
                  </h4>
                  <p className="text-[11px] text-[#5C564E] leading-relaxed mt-1">
                    {lang === 'fr' ? 'Laine de brebis élevée à plus de 2500m d\'altitude.' : 'Wool from mountain sheep raised over 2500m high.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Detailed Specs & Dynamic Actions */}
          <div className="lg:col-span-5 text-left flex flex-col h-full">
            
            {/* Header info */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8E4432] flex items-center gap-1 mb-1.5">
                <MapPin className="w-3.5 h-3.5" /> 
                {lang === 'fr' ? 'Tissé à la main à Taznakht, Maroc' : 'Handwoven in Taznakht, Morocco'}
              </span>
              <h1 id="pdp-product-title" className="font-serif text-2xl sm:text-3xl font-black text-[#2D2A26] tracking-tight leading-tight">
                {lang === 'fr' ? product.title : product.titleEn}
              </h1>
              
              {/* Tagline describing the rug */}
              <p className="text-xs text-[#5C564E] font-medium mt-1 leading-relaxed tracking-wide">
                {product.titleEn} - Handwoven {product.category === 'Kilim' ? 'Flatweave' : 'High-Pile'} Wool - {(() => {
                  const match = product.dimensions.match(/(\d+)\s*[xX×]\s*(\d+)/);
                  if (match) {
                    const wIn = Math.round(parseInt(match[1]) / 2.54);
                    const hIn = Math.round(parseInt(match[2]) / 2.54);
                    return `${wIn} × ${hIn} in`;
                  }
                  return '41 × 28 in';
                })()} Area Rug
              </p>
              
              {/* Star Rating and Stock */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center text-[#D97706] text-sm font-semibold">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span className="text-[#2D2A26] ml-1.5">{product.rating}</span>
                </div>
                <span className="text-xs text-[#8F877C] border-l border-[#D6CFC7] pl-3">
                  {product.ratingCount + reviews.length} {lang === 'fr' ? 'avis vérifiés' : 'verified reviews'}
                </span>
              </div>
            </div>

            {/* Custom stock banner */}
            <div className="mt-4 flex items-center gap-2.5 bg-[#FEF2F2] border border-[#FEE2E2] px-3.5 py-2.5 rounded-xl text-xs text-[#991B1B] font-semibold leading-relaxed">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span>
                {lang === 'fr' 
                  ? "Plus que 1 exemplaire en stock — cette œuvre originale est unique, tissée à la main. Les reproductions sont faites sur commande."
                  : "Only 1 in stock — this original is one of a kind, woven by hand. Remakes are made to order."
                }
              </span>
            </div>

            {/* Natural Plant Pigments Badge Row */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              <span className="bg-[#FAF9F5] text-[#15803D] text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#D1FAE5] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
                {lang === 'fr' ? 'Pigments Végétaux Naturels' : '100% Natural Plant Dyes'}
              </span>
              {(lang === 'fr' ? product.dyes : product.dyesEn).map((dye, idx) => (
                <span key={idx} className="bg-white text-[#5C564E] text-[10px] px-2.5 py-1 rounded-full border border-[#E9E4DC] font-mono">
                  🍃 {dye}
                </span>
              ))}
            </div>

            {/* Dedicated Weaving Labor Metric */}
            <div className="mt-4 bg-[#FDFBF7] border border-[#E9E4DC] rounded-xl p-3.5 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#8E4432] shrink-0" />
                <div>
                  <span className="text-gray-400 block text-[9px] uppercase tracking-wider leading-none mb-0.5">{lang === 'fr' ? 'DURÉE DE LABOR' : 'WEAVING LABOR METRIC'}</span>
                  <span className="font-extrabold text-[#2D2A26] flex items-center gap-1">
                    ✦ {Math.round(product.weaveTimeDays / 7) || 4} {lang === 'fr' ? 'semaines de tissage dévoué' : 'weeks of dedicated weaving'}
                  </span>
                </div>
              </div>
              <div className="text-right border-l border-[#E9E4DC] pl-4">
                <span className="text-gray-400 block text-[9px] uppercase tracking-wider leading-none mb-0.5">{lang === 'fr' ? 'EFFORT' : 'SLOW-CRAFT MASTERY'}</span>
                <span className="text-[#8E4432] font-bold uppercase text-[10px] tracking-wide">
                  {lang === 'fr' ? '100% fait main' : '100% Pure Slow Craft'}
                </span>
              </div>
            </div>

            {/* Dual Scale Dimensions Box */}
            <div className="mt-4 bg-[#FAF9F5] border border-[#EBE7DF] rounded-xl p-3.5 text-xs text-[#5C564E] font-mono">
              <span className="text-gray-400 block text-[9px] uppercase tracking-wider leading-none mb-1.5">{lang === 'fr' ? 'CONVERTISSEUR DE TAILLE' : 'DUAL SCALE DIMENSIONS'}</span>
              <div className="flex items-center justify-between bg-white border border-[#E9E4DC] rounded-lg p-2.5">
                <div>
                  <span className="text-[10px] text-[#8F877C] block uppercase leading-none mb-1">{lang === 'fr' ? 'Système Métrique' : 'Metric Scale'}</span>
                  <span className="font-extrabold text-[#2D2A26] text-sm">{product.dimensions} cm</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8F877C] block uppercase leading-none mb-1">{lang === 'fr' ? 'Système Impérial' : 'Imperial Scale'}</span>
                  <span className="font-extrabold text-[#8E4432] text-sm">
                    {(() => {
                      const match = product.dimensions.match(/(\d+)\s*[xX×]\s*(\d+)/);
                      if (match) {
                        const wCm = parseInt(match[1]);
                        const hCm = parseInt(match[2]);
                        const wIn = Math.round(wCm / 2.54);
                        const hIn = Math.round(hCm / 2.54);
                        const wFt = Math.floor(wIn / 12);
                        const wRemIn = wIn % 12;
                        const hFt = Math.floor(hIn / 12);
                        const hRemIn = hIn % 12;
                        return `~${wFt}'${wRemIn}" × ${hFt}'${hRemIn}"`;
                      }
                      return "~3'11\" × 5'10\"";
                    })()}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct-to-Weaver Pricing breakdown */}
            <div className="mt-5 bg-[#FCFAF7] border border-[#E9E4DC] rounded-xl p-4 text-xs">
              <span className="text-gray-400 block text-[9px] uppercase tracking-wider font-mono leading-none mb-2">{lang === 'fr' ? 'TRANSPARENCE DES PRIX' : 'DIRECT-TO-WEAVER PRICING BREAKDOWN'}</span>
              
              <div className="space-y-2 font-mono">
                <div className="flex justify-between text-[#8F877C]">
                  <span>{lang === 'fr' ? 'Estimation galerie traditionnelle' : 'Traditional Gallery Retail'}</span>
                  <span className="line-through">
                    {currency === 'MAD' 
                      ? `${Math.round(product.priceMAD * 1.5).toLocaleString('en-MA')} DH`
                      : currency === 'EUR'
                        ? `${Math.round(product.priceEUR * 1.5)} €`
                        : `$${Math.round(product.priceUSD * 1.5)}`
                    }
                  </span>
                </div>
                
                <div className="flex justify-between font-extrabold text-[#2D2A26]">
                  <span>{lang === 'fr' ? 'Tarif direct coopérative' : 'Direct Cooperative Value'}</span>
                  <span className="text-[#8E4432] text-base">
                    {currency === 'MAD' 
                      ? `${product.priceMAD.toLocaleString('en-MA')} DH`
                      : currency === 'EUR'
                        ? `${product.priceEUR.toLocaleString('en-US')} €`
                        : `$${product.priceUSD.toLocaleString('en-US')}`
                    }
                  </span>
                </div>

                <div className="border-t border-[#E9E4DC] pt-2 flex justify-between text-[10px] font-sans font-bold text-[#15803D]">
                  <span>{lang === 'fr' ? 'Économie acheteur (Direct métier)' : 'Direct Buyer Savings'}</span>
                  <span>
                    {currency === 'MAD' 
                      ? `-${Math.round(product.priceMAD * 0.5).toLocaleString('en-MA')} DH (33%)`
                      : currency === 'EUR'
                        ? `-${Math.round(product.priceEUR * 0.5)} € (33%)`
                        : `-$${Math.round(product.priceUSD * 0.5)} (33%)`
                    }
                  </span>
                </div>

                <div className="bg-[#FAF0E6] text-[#8E4432] p-2.5 rounded-lg text-[10px] font-sans leading-relaxed font-semibold mt-1">
                  {lang === 'fr' 
                    ? "💯 En éliminant les intermédiaires, 100% de la valeur d'achat est directement investie dans la communauté rurale de tisseuses."
                    : "💯 By eliminating high-end middlemen, 100% of the cooperative price goes directly back to support rural weaver communities."
                  }
                </div>
              </div>
            </div>

            {/* At A Glance Bullet List */}
            <div className="mt-5 bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-5 text-xs text-[#5C564E] space-y-3.5 shadow-xs">
              <h3 className="font-bold text-[#2D2A26] uppercase tracking-wider text-[11px] mb-2 border-b border-[#E9E4DC] pb-1.5 flex items-center justify-between">
                <span>At A Glance</span>
                <span className="text-[#8E4432] font-serif italic text-xs lowercase font-normal">Authentic Craft</span>
              </h3>
              <ul className="space-y-2.5 text-left">
                <li className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[#8E4432] font-semibold text-sm shrink-0">✦</span>
                  <span>
                    {lang === 'fr'
                      ? `Tissé à la main sur ~${Math.round(product.weaveTimeDays / 7) || 4} semaines par la Coopérative de femmes Iznaguen à Taznakht`
                      : `Handwoven over ~${Math.round(product.weaveTimeDays / 7) || 4} weeks by the Iznaguen Women’s Cooperative in Taznakht`}
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[#8E4432] font-semibold text-sm shrink-0">✦</span>
                  <span>
                    100% High-Quality Atlas Mountain Wool, naturally dyed with natural plants
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[#8E4432] font-semibold text-sm shrink-0">✦</span>
                  <span>
                    <strong>
                      {(() => {
                        const match = product.dimensions.match(/(\d+)\s*[xX×]\s*(\d+)/);
                        if (match) {
                          const wCm = parseInt(match[1]);
                          const hCm = parseInt(match[2]);
                          const wIn = Math.round(wCm / 2.54);
                          const hIn = Math.round(hCm / 2.54);
                          return `${wIn} × ${hIn} in (${wCm} × ${hCm} cm)`;
                        }
                        return `41 × 28 in (${product.dimensions})`;
                      })()}
                    </strong> — {product.category === 'Kilim' ? 'reversible flatweave Moroccan kilim rug' : `reversible flatweave Moroccan ${product.category.toLowerCase()} rug`}
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[#8E4432] font-semibold text-sm shrink-0">✦</span>
                  <span>
                    Meaningful Amazigh mountain and triangle motifs carrying strength, protection, and guidance from the weaver
                  </span>
                </li>
                <li className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[#8E4432] font-semibold text-sm shrink-0">✦</span>
                  <span>
                    Moroccan Artisan Label & STEP Fair Trade certified
                  </span>
                </li>
              </ul>
            </div>

            {/* Free Shipping Highlight Banner */}
            <div className="mt-4 flex items-center gap-3 bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-xs">
              <span className="text-md">✈</span>
              <span>{lang === 'fr' ? 'Livraison Express Mondiale Gratuite' : 'Free Worldwide Shipping'}</span>
            </div>

            {/* Respected Master Weaver Biography Portal */}
            <div className="mt-4 bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-4">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 bg-[#E9C46A]/20 rounded-full animate-pulse"></div>
                  <img
                    src={product.weaver.portraitUrl}
                    alt={product.weaver.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#8E4432]/60 relative z-10"
                  />
                </div>
                <div className="text-left flex-grow">
                  <span className="text-[9px] uppercase tracking-wider text-[#8F877C] font-black flex items-center gap-0.5">
                    ✦ {lang === 'fr' ? 'Artisane Partenaire Certifiée' : 'Respectfully Crafted By'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-black text-[#2D2A26]">{product.weaver.name}</p>
                    <span className="bg-[#FAF0E6] text-[#8E4432] text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider border border-[#8E4432]/10">
                      Master Weaver
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#5C564E] italic leading-relaxed mt-2.5 border-t border-[#EAE6DF] pt-2.5">
                "{lang === 'fr' ? product.weaver.story : product.weaver.storyEn}"
              </p>
            </div>

            {/* Actions: Add to Cart and Colored Checkout Buttons */}
            <div className="mt-5 space-y-2.5">
              <div className="flex gap-2">
                <button
                  id="pdp-add-to-cart-btn"
                  onClick={() => onAddToCart(product)}
                  disabled={product.stock === 0}
                  className={`flex-grow py-4 rounded-xl font-extrabold uppercase tracking-widest text-xs transition-all duration-300 shadow-md flex items-center justify-center gap-2.5 ${
                    product.stock === 0
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-[#8E4432] text-white hover:bg-[#2D2A26] active:scale-99'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {product.stock === 0 ? (lang === 'fr' ? 'Épuisé' : 'Sold Out') : (lang === 'fr' ? 'Ajouter au Panier' : 'Add to Cart')}
                </button>

                <button
                  id={`pdp-fav-toggle-${product.id}`}
                  onClick={() => onToggleFavorite(product.id)}
                  className={`px-4 rounded-xl border transition-all flex items-center justify-center cursor-pointer shadow-xs ${
                    isFavorite 
                      ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                      : 'bg-white border-[#E9E4DC] text-[#8F877C] hover:border-red-200 hover:text-red-600'
                  }`}
                  title={lang === 'fr' ? 'Ajouter aux favoris' : 'Add to favorites'}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-600' : ''}`} />
                </button>
              </div>

              {product.stock > 0 && (
                <>
                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-[#EAE6DF]"></div>
                    <span className="flex-shrink mx-3 text-[9px] text-[#8F877C] uppercase tracking-widest font-extrabold">Or Checkout Faster</span>
                    <div className="flex-grow border-t border-[#EAE6DF]"></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* Buy with Shop Pay */}
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        if (onNavigate) onNavigate('cart');
                      }}
                      className="w-full py-3 rounded-xl bg-[#5A31F4] hover:bg-[#4922D9] text-white font-black text-xs sm:text-sm tracking-wide flex items-center justify-center gap-1 transition-all shadow-xs active:scale-99"
                    >
                      <span>Buy with</span>
                      <span className="font-sans italic font-extrabold tracking-tight text-white">shop<span className="text-[#96F2D7]">pay</span></span>
                    </button>

                    {/* Buy with PayPal */}
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        if (onNavigate) onNavigate('cart');
                      }}
                      className="w-full py-3 rounded-xl bg-[#FFC439] hover:bg-[#E5AF30] text-[#003087] font-black text-xs sm:text-sm tracking-wide flex items-center justify-center gap-1 transition-all shadow-xs active:scale-99 font-sans"
                    >
                      <span>Buy with</span>
                      <span className="font-extrabold italic text-[#003087]">PayPal</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(product);
                      if (onNavigate) onNavigate('cart');
                    }}
                    className="w-full text-center text-xs text-[#8F877C] underline hover:text-[#2D2A26] pt-1 block font-semibold"
                  >
                    More payment options
                  </button>
                </>
              )}
            </div>

            {/* Custom order size block */}
            <div className="mt-6 bg-[#FDFBF7] border border-[#E9C46A]/40 rounded-xl p-4.5 shadow-xs text-xs text-[#5C564E]">
              <div className="flex items-start gap-2.5">
                <span className="text-[#8E4432] font-semibold text-base">✦</span>
                <div className="space-y-2 text-left">
                  <p className="font-bold text-[#2D2A26] leading-tight">
                    {lang === 'fr' 
                      ? "Vous aimez ce motif mais désirez une autre taille ?" 
                      : "Love this design but need another size?"
                    }
                  </p>
                  <p className="leading-relaxed text-[11px]">
                    {lang === 'fr'
                      ? "Nous pouvons tisser ce modèle d'artisanat berbère sur mesure exclusivement pour vous."
                      : "We can weave it custom for you."
                    }
                  </p>
                  <button
                    onClick={() => {
                      if (onNavigate) onNavigate('make-yours');
                    }}
                    className="bg-white border-2 border-[#8E4432] text-[#8E4432] hover:bg-[#8E4432] hover:text-white px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all shadow-xs w-full text-center"
                  >
                    {lang === 'fr' ? 'Commander ce motif sur mesure' : 'Order This Design in Your Size'}
                  </button>
                  <p className="text-[10px] text-[#8F877C] italic">
                    {lang === 'fr'
                      ? "Tissé sur commande sous 8 semaines environ · Livraison mondiale gratuite"
                      : "Handwoven to order in about 8 weeks · Free worldwide shipping"
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Payment methods list & shipping guarantees */}
            <div className="mt-6 border-t border-[#E9E4DC] pt-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8F877C] mb-2.5">
                {lang === 'fr' ? 'Partenaires Logistiques Officiels' : 'Payment methods & Logistics'}
              </p>
              
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#5C564E] font-bold mb-4">
                <span className="bg-white border border-[#E9E4DC] px-2.5 py-1 rounded shadow-2xs">DHL</span>
                <span className="bg-white border border-[#E9E4DC] px-2.5 py-1 rounded shadow-2xs">Chronopost</span>
                <span className="bg-white border border-[#E9E4DC] px-2.5 py-1 rounded shadow-2xs">Aramex</span>
                <span className="bg-white border border-[#E9E4DC] px-2.5 py-1 rounded shadow-2xs">FedEx</span>
                <span className="bg-white border border-[#E9E4DC] px-2.5 py-1 rounded shadow-2xs">UPS</span>
              </div>

              {/* Guarantees Grid */}
              <div className="grid grid-cols-2 gap-2.5 text-left">
                <div className="bg-white border border-[#E9E4DC] p-2.5 rounded-lg flex items-center gap-2">
                  <span className="text-base text-[#8E4432]">✈</span>
                  <div>
                    <h4 className="text-[10px] font-black text-[#2D2A26] uppercase leading-none">Free shipping</h4>
                    <p className="text-[9px] text-[#8F877C] mt-0.5">Worldwide delivery</p>
                  </div>
                </div>
                
                <div className="bg-white border border-[#E9E4DC] p-2.5 rounded-lg flex items-center gap-2">
                  <span className="text-base text-[#8E4432]">🕐</span>
                  <div>
                    <h4 className="text-[10px] font-black text-[#2D2A26] uppercase leading-none">5–10 days</h4>
                    <p className="text-[9px] text-[#8F877C] mt-0.5">Delivery window</p>
                  </div>
                </div>
                
                <div className="bg-white border border-[#E9E4DC] p-2.5 rounded-lg flex items-center gap-2">
                  <span className="text-base text-[#8E4432]">↺</span>
                  <div>
                    <h4 className="text-[10px] font-black text-[#2D2A26] uppercase leading-none">14-day</h4>
                    <p className="text-[9px] text-[#8F877C] mt-0.5">No-hassle returns</p>
                  </div>
                </div>
                
                <div className="bg-white border border-[#E9E4DC] p-2.5 rounded-lg flex items-center gap-2">
                  <span className="text-base text-[#8E4432]">✦</span>
                  <div>
                    <h4 className="text-[10px] font-black text-[#2D2A26] uppercase leading-none">Fair trade</h4>
                    <p className="text-[9px] text-[#8F877C] mt-0.5">Ethically certified</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Artisan & STEP Fair Trade Labels */}
            <div className="mt-6 space-y-3 border-t border-[#E9E4DC] pt-5">
              {/* Moroccan Artisan Label */}
              <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-4 rounded-xl text-left">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="text-xl">🏷️</span>
                  <div>
                    <h4 className="text-xs font-black text-[#2D2A26] uppercase tracking-wide">
                      Moroccan Artisan Label
                    </h4>
                    <p className="text-[10px] text-[#8F877C] font-semibold leading-none">Certified Handmade in Morocco</p>
                  </div>
                </div>
                <p className="text-xs text-[#5C564E] leading-relaxed">
                  Certified handmade in Morocco — highest artisan quality.
                </p>
              </div>

              {/* STEP Fair Trade Label */}
              <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-4 rounded-xl text-left">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="text-xl">🛡️</span>
                  <div>
                    <h4 className="text-xs font-black text-[#2D2A26] uppercase tracking-wide">
                      STEP Fair Trade Certification
                    </h4>
                    <p className="text-[10px] text-[#0369A1] font-semibold leading-none">Ethically crafted by skilled weavers</p>
                  </div>
                </div>
                <p className="text-xs text-[#5C564E] leading-relaxed">
                  Ethically crafted by skilled weavers, fair wages paid.
                </p>
              </div>
            </div>

            {/* Secure payment text */}
            <p className="text-center text-[10px] text-[#8F877C] mt-4 font-semibold">
              🔒 {lang === 'fr' ? 'Paiement Sécurisé Garanti : Stripe, Paypal ou Virement' : 'Guaranteed Secure Checkout: Stripe, Paypal or Bank Transfer'}
            </p>

            {/* Interactive Tabs Section */}
            <div className="mt-8 border-b border-[#E9E4DC]">
              <div className="flex space-x-6">
                <button
                  id="tab-details"
                  onClick={() => setActiveTab('details')}
                  className={`pb-3 text-xs uppercase tracking-wider font-bold border-b-2 transition-all ${
                    activeTab === 'details' ? 'border-garance text-garance' : 'border-transparent text-[#8F877C] hover:text-[#2D2A26]'
                  }`}
                >
                  {lang === 'fr' ? 'Description & Matières' : 'Description & Materials'}
                </button>
                <button
                  id="tab-process"
                  onClick={() => setActiveTab('process')}
                  className={`pb-3 text-xs uppercase tracking-wider font-bold border-b-2 transition-all ${
                    activeTab === 'process' ? 'border-garance text-garance' : 'border-transparent text-[#8F877C] hover:text-[#2D2A26]'
                  }`}
                >
                  {lang === 'fr' ? 'Procédé Ancestral' : 'Ancestral Process'}
                </button>
                <button
                  id="tab-weaver"
                  onClick={() => setActiveTab('weaver')}
                  className={`pb-3 text-xs uppercase tracking-wider font-bold border-b-2 transition-all ${
                    activeTab === 'weaver' ? 'border-garance text-garance' : 'border-transparent text-[#8F877C] hover:text-[#2D2A26]'
                  }`}
                >
                  {lang === 'fr' ? 'L\'Artisane' : 'The Weaver'}
                </button>
              </div>
            </div>

            {/* Tab Contents */}
            <div className="py-5">
              {activeTab === 'details' && (
                <div className="space-y-4 text-sm text-[#5C564E] leading-relaxed">
                  <p className="font-medium text-[#2D2A26]">
                    {lang === 'fr' ? product.description : product.descriptionEn}
                  </p>
                  <p>{lang === 'fr' ? product.longDescription : product.longDescriptionEn}</p>
                  
                  {/* Bullet points specs */}
                  <div className="grid grid-cols-2 gap-y-3 pt-3 text-xs border-t border-[#E9E4DC] text-[#2D2A26]">
                    <div>
                      <span className="text-[#8F877C] font-medium block uppercase tracking-wider text-[9px]">{lang === 'fr' ? 'Dimensions' : 'Dimensions'}</span>
                      <span className="font-bold">{product.dimensions}</span>
                    </div>
                    <div>
                      <span className="text-[#8F877C] font-medium block uppercase tracking-wider text-[9px]">{lang === 'fr' ? 'Origine' : 'Origin'}</span>
                      <span className="font-bold">{product.origin}</span>
                    </div>
                    <div>
                      <span className="text-[#8F877C] font-medium block uppercase tracking-wider text-[9px]">{lang === 'fr' ? 'Matière Première' : 'Raw Material'}</span>
                      <span className="font-semibold">{lang === 'fr' ? product.material : product.materialEn}</span>
                    </div>
                    <div>
                      <span className="text-[#8F877C] font-medium block uppercase tracking-wider text-[9px]">{lang === 'fr' ? 'Temps de tissage' : 'Weaving time'}</span>
                      <span className="font-bold text-garance">{product.weaveTimeDays} {lang === 'fr' ? 'jours de travail' : 'days of labor'}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'process' && (
                <div className="space-y-4 text-sm text-[#5C564E] leading-relaxed">
                  <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-4 rounded-lg flex gap-3.5">
                    <Award className="w-5 h-5 text-garance shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wide">{lang === 'fr' ? 'Laine des Siroua mountains' : 'Siroua mountains Wool'}</h4>
                      <p className="text-xs text-[#5C564E] mt-1">
                        {lang === 'fr' 
                          ? 'Tissé exclusivement avec la laine du mouton mérinos local élevé sur les sommets volcaniques de l\'Atlas marocain. Cette laine possède une brillance soyeuse et une résistance accrue.'
                          : 'Woven exclusively with local merino sheep wool raised on the volcanic heights of the Moroccan Atlas. This wool features a silky sheen and high structural strength.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-4 rounded-lg flex gap-3.5">
                    <Sparkles className="w-5 h-5 text-garance shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wide">{lang === 'fr' ? 'Teintures 100% Organiques' : '100% Organic Dyes'}</h4>
                      <div className="text-xs text-[#5C564E] mt-1 space-y-1">
                        <p className="font-semibold text-garance">{lang === 'fr' ? 'Ingrédients utilisés :' : 'Used ingredients:'}</p>
                        <ul className="list-disc list-inside space-y-0.5 pl-1.5">
                          {(lang === 'fr' ? product.dyes : product.dyesEn).map((dye, index) => (
                            <li key={index}>{dye}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-4 rounded-lg flex gap-3.5">
                    <Info className="w-5 h-5 text-garance shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wide">{lang === 'fr' ? 'Technique de tissage' : 'Weaving Technique'}</h4>
                      <p className="text-xs text-[#5C564E] mt-1">
                        <span className="font-semibold text-[#2D2A26]">{product.densityKnotM2}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'weaver' && (
                <div className="space-y-4">
                  {/* Weaver & Cooperative Widget Block */}
                  <div className="bg-[#F2EFE9] border border-[#DCD6CC] rounded-xl p-5 flex flex-col sm:flex-row gap-5 items-center">
                    <img
                      src={product.weaver.portraitUrl}
                      alt={product.weaver.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-garance shadow-sm shrink-0"
                    />
                    <div className="text-center sm:text-left flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 justify-center sm:justify-start">
                        <h4 className="font-serif text-xl font-bold text-[#2D2A26]">{product.weaver.name}</h4>
                        <span className="text-xs text-[#8F877C] font-semibold">{product.weaver.age} {lang === 'fr' ? 'ans' : 'years old'}</span>
                      </div>
                      <p className="text-xs font-semibold text-garance uppercase tracking-wider mt-1 flex items-center justify-center sm:justify-start gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {lang === 'fr' ? `Village de ${product.weaver.village}, ${product.weaver.region}` : `Village of ${product.weaver.village}, ${product.weaver.region}`}
                      </p>
                      <p className="text-xs text-[#5C564E] leading-relaxed mt-2.5 italic">
                        "{lang === 'fr' ? product.weaver.story : product.weaver.storyEn}"
                      </p>
                    </div>
                  </div>

                  {/* Cooperative Details Widget */}
                  <div className="bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-4.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.cooperative.logoUrl}
                        alt={product.cooperative.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-[#D6CFC7]"
                      />
                      <div>
                        <h5 className="text-xs font-bold text-[#2D2A26] uppercase tracking-wider">{product.cooperative.name}</h5>
                        <p className="text-[10px] text-[#8F877C] font-semibold">{lang === 'fr' ? 'Économie Sociale et Solidaire' : 'Social & Solidary Economy'}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#5C564E] leading-relaxed mt-3">
                      {lang === 'fr' ? product.cooperative.description : product.cooperative.descriptionEn}
                    </p>
                    <div className="mt-3.5 pt-3 border-t border-[#EAE6DF] flex justify-between text-[10px] text-[#8F877C] font-semibold">
                      <span>{lang === 'fr' ? 'Membres tisseuses' : 'Weaver members'} : {product.cooperative.weaversCount}</span>
                      <span>{lang === 'fr' ? 'Créée en' : 'Founded in'} {product.cooperative.foundingYear}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Customer Reviews & Ratings Simulation Block */}
        <div className="mt-16 bg-[#FAF9F5] border border-[#EBE7DF] rounded-2xl p-6 sm:p-8 text-left">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-[#EAE6DF]">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#2D2A26] tracking-tight">
                {lang === 'fr' ? 'Avis de la communauté' : 'Community Reviews'}
              </h2>
              <p className="text-xs text-[#5C564E] mt-1">
                {lang === 'fr' ? 'Chaque avis correspond à une vente vérifiée fournie de son certificat.' : 'Every review belongs to a verified purchase with official authenticity code.'}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-[#F2EFE9] rounded-xl p-3 border border-[#E1DCD4]">
              <div className="text-center shrink-0">
                <p className="text-2xl font-serif font-bold text-garance">{product.rating}</p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#8F877C]">{lang === 'fr' ? 'Sur 5' : 'Out of 5'}</p>
              </div>
              <div className="text-xs text-[#5C564E]">
                <div className="flex items-center text-[#D97706] mb-0.5">★★★★★</div>
                <p className="font-semibold text-[11px] text-[#2D2A26]">100% {lang === 'fr' ? 'Avis Positifs' : 'Positive Reviews'}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Reviews list */}
            <div className="lg:col-span-7 space-y-6">
              {reviews.map((rev, index) => (
                <div key={index} className="bg-white border border-[#E9E4DC] p-5 rounded-xl shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-xs text-[#2D2A26]">{rev.name}</h4>
                      <p className="text-[10px] text-[#8F877C]">{rev.date}</p>
                    </div>
                    <div className="text-[#D97706] text-xs">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#5C564E] leading-relaxed mt-3 italic">
                    "{rev.text}"
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-[#065F46] text-[10px] uppercase tracking-widest font-bold">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {lang === 'fr' ? 'Achat Vérifié d\'une Pièce Unique' : 'Verified Unique Masterpiece Purchase'}
                  </div>
                </div>
              ))}
            </div>

            {/* Leave a review form */}
            <div className="lg:col-span-5 bg-[#F2EFE9] border border-[#DCD6CC] p-5 rounded-xl text-left">
              <h3 className="font-serif text-lg font-bold text-[#2D2A26] mb-4">
                {lang === 'fr' ? 'Rédiger un avis' : 'Write a review'}
              </h3>
              
              {reviewSuccess ? (
                <div className="bg-[#D1FAE5] border border-[#34D399] p-4 rounded-lg text-[#065F46] text-xs font-semibold">
                  ✓ {lang === 'fr' ? 'Avis transmis avec succès ! Il sera indexé dans les métadonnées SEO.' : 'Review submitted successfully! It will be parsed into SEO microdata.'}
                </div>
              ) : (
                <form onSubmit={handleAddReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5C564E] uppercase tracking-wider mb-1">
                      {lang === 'fr' ? 'Nom complet' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Marie Laroche"
                      className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none focus:ring-1 focus:ring-garance"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C564E] uppercase tracking-wider mb-1">
                      {lang === 'fr' ? 'Note de l\'expérience' : 'Experience Rating'}
                    </label>
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none"
                    >
                      <option value="5">★★★★★ (5/5 Excellent)</option>
                      <option value="4">★★★★☆ (4/5 Bon)</option>
                      <option value="3">★★★☆☆ (3/5 Moyen)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C564E] uppercase tracking-wider mb-1">
                      {lang === 'fr' ? 'Votre commentaire' : 'Your review'}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder={lang === 'fr' ? 'Partagez votre avis sur la matière, les teintures ou le tissage...' : 'Share your opinion on the wool, plant dyes, or weaving quality...'}
                      className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none focus:ring-1 focus:ring-garance"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-garance text-white py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#832e1d] transition-all shadow"
                  >
                    {lang === 'fr' ? 'Publier l\'avis vérifié' : 'Publish verified review'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
