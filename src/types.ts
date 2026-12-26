/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Weaver {
  id: string;
  name: string;
  age: number;
  story: string;
  storyEn: string;
  portraitUrl: string;
  village: string;
  region: string;
}

export interface Cooperative {
  id: string;
  name: string;
  location: string;
  foundingYear: number;
  description: string;
  descriptionEn: string;
  weaversCount: number;
  logoUrl: string;
  certifiedBy: string; // e.g. "Ministère de l'Artisanat Marocain"
}

export interface RugProduct {
  id: string;
  title: string;
  titleEn: string;
  titleAr: string;
  slug: string;
  priceMAD: number;
  priceEUR: number;
  priceUSD: number;
  category: string;
  categorySlug: string;
  dimensions: string; // e.g. "120x180 cm"
  origin: string; // e.g. "Taznakht, Jbel Siroua"
  material: string; // e.g. "100% Laine de mouton du Siroua"
  materialEn: string;
  dyes: string[]; // e.g. ["Garance (rouge)", "Indigo (bleu)", "Pelures de grenade (jaune)"]
  dyesEn: string[];
  description: string;
  descriptionEn: string;
  descriptionAr: string;
  longDescription: string;
  longDescriptionEn: string;
  images: string[];
  rating: number;
  ratingCount: number;
  stock: number;
  weaver: Weaver;
  cooperative: Cooperative;
  certificateNo: string; // Authentic certificate number
  weaveTimeDays: number; // Time taken to weave by hand
  densityKnotM2: string; // Knot density or weave type
}

export interface CartItem {
  product: RugProduct;
  quantity: number;
}

export interface MarketFilters {
  category: string;
  priceRange: [number, number];
  materials: string[];
  dimensions: string[];
  searchQuery: string;
}
