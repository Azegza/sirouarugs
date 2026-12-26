/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Menu, X, ShoppingBag, Search, ShieldCheck } from 'lucide-react';
import BerberLogo from './BerberLogo';

interface HeaderProps {
  currentLang: 'en' | 'fr' | 'gr';
  setLang: (lang: 'en' | 'fr' | 'gr') => void;
  currentCurrency: 'MAD' | 'EUR' | 'USD';
  setCurrency: (curr: 'MAD' | 'EUR' | 'USD') => void;
  cartCount: number;
  onNavigate: (view: string, productSlug?: string) => void;
  currentView: string;
}

export default function Header({
  currentLang,
  setLang,
  currentCurrency,
  setCurrency,
  cartCount,
  onNavigate,
  currentView
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const translations = {
    en: {
      topAnnounce: 'Fair Trade: 100% of price directly goes to rural Siroua mountains cooperatives',
      searchPlaceholder: 'Search for a rug...',
      home: 'HOME',
      collection: 'COLLECTION',
      makeYours: 'MAKE YOURS',
      addRug: 'ADD A RUG',
      blog: 'BLOG',
      aboutUs: 'ABOUT US',
      cart: 'Cart',
      authenticity: 'Certified Authentic',
    },
    fr: {
      topAnnounce: 'Commerce Équitable : 100% du prix reversé directement aux coopératives du Siroua',
      searchPlaceholder: 'Rechercher un tapis...',
      home: 'ACCUEIL',
      collection: 'COLLECTION',
      makeYours: 'SUR-MESURE',
      addRug: 'SOUMETTRE UN TAPIS',
      blog: 'BLOG',
      aboutUs: 'À PROPOS',
      cart: 'Panier',
      authenticity: 'Garanti Authentique',
    },
    gr: {
      topAnnounce: 'Fairer Handel: 100% des Preises gehen direkt an die ländlichen Kooperativen von Siroua mountains',
      searchPlaceholder: 'Nach einem Teppich suchen...',
      home: 'STARTSEITE',
      collection: 'KOLLEKTION',
      makeYours: 'SELBST GESTALTEN',
      addRug: 'TAPIS HINZUFÜGEN',
      blog: 'BLOG',
      aboutUs: 'ÜBER UNS',
      cart: 'Warenkorb',
      authenticity: 'Zertifiziert Authentisch',
    }
  };

  const t = translations[currentLang];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('collection', searchQuery);
    }
  };

  return (
    <header className="w-full bg-[#FAF9F5] border-b border-[#EAE6DF] sticky top-0 z-50">
      {/* Social and Environmental Impact Banner */}
      <div className="w-full bg-garance text-[#FDFCF7] text-xs py-2 px-4 text-center font-medium tracking-wide flex justify-center items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-safran" />
        <span>{t.topAnnounce}</span>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22">
          {/* Left Container: Logo */}
          <div className="flex items-center space-x-5 lg:space-x-8">
            {/* Logo and Subtitle */}
            <button
              id="header-logo-btn"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 sm:gap-3 hover:text-garance transition-colors focus:outline-none text-left shrink-0"
            >
              <BerberLogo className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-sm shrink-0" />
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-serif font-bold tracking-[0.15em] text-[#1F1C18] leading-none flex items-center">
                  SIR
                  <span className="relative inline-block">
                    O
                    <span className="absolute inset-0 flex items-center justify-center text-[0.45em] leading-none select-none">
                      •
                    </span>
                  </span>
                  UA RUGS
                </span>
                <span className="text-[9px] uppercase tracking-[0.1em] font-medium text-[#7D766C] mt-1.5 leading-none">
                  Authentic Handmade Berber Rugs
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8">
            <button
              id="nav-link-home"
              onClick={() => onNavigate('home')}
              className={`text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentView === 'home' ? 'text-garance' : 'text-[#5C564E] hover:text-garance'
              }`}
            >
              {t.home}
            </button>
            <button
              id="nav-link-collection"
              onClick={() => onNavigate('collection')}
              className={`text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentView === 'collection' ? 'text-safran font-bold' : 'text-[#5C564E] hover:text-garance'
              }`}
            >
              {t.collection}
            </button>
            <button
              id="nav-link-make-yours"
              onClick={() => onNavigate('make-yours')}
              className={`text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentView === 'make-yours' ? 'text-garance' : 'text-[#5C564E] hover:text-garance'
              }`}
            >
              {t.makeYours}
            </button>
            <button
              id="nav-link-blog"
              onClick={() => onNavigate('blog')}
              className={`text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentView === 'blog' ? 'text-garance' : 'text-[#5C564E] hover:text-garance'
              }`}
            >
              {t.blog}
            </button>
            <button
              id="nav-link-add-rug"
              onClick={() => onNavigate('add-rug')}
              className={`text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentView === 'add-rug' ? 'text-garance' : 'text-[#5C564E] hover:text-garance'
              }`}
            >
              {t.addRug}
            </button>
            <button
              id="nav-link-about-us"
              onClick={() => onNavigate('engagement')}
              className={`text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentView === 'engagement' ? 'text-garance' : 'text-[#5C564E] hover:text-garance'
              }`}
            >
              {t.aboutUs}
            </button>
          </nav>

          {/* Right Actions: Search bar, Language Selector Dropdown & Cart Icon (Bucket style) */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Expandable Search bar */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              {isSearchExpanded ? (
                <div className="flex items-center bg-[#F2EFE9] border border-garance rounded-full pl-3 pr-1 py-1 transition-all duration-300 ease-in-out w-48 xl:w-56">
                  <input
                    ref={searchInputRef}
                    id="header-search-input"
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => {
                      if (!searchQuery) {
                        setIsSearchExpanded(false);
                      }
                    }}
                    className="w-full bg-transparent border-none text-xs text-[#2D2A26] placeholder-[#8F877C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-1 text-[#2D2A26] hover:text-garance transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  id="search-expand-btn"
                  onClick={() => {
                    setIsSearchExpanded(true);
                    setTimeout(() => {
                      searchInputRef.current?.focus();
                    }, 100);
                  }}
                  className="p-2.5 text-[#2D2A26] hover:text-garance hover:bg-[#EAE6DF] bg-[#F2EFE9] border border-[#E1DCD4] rounded-full transition-all cursor-pointer"
                  title={currentLang === 'en' ? 'Search' : currentLang === 'fr' ? 'Rechercher' : 'Suchen'}
                >
                  <Search className="w-4 h-4 text-[#2D2A26]" />
                </button>
              )}
            </form>

            {/* Custom Interactive Language Dropdown */}
            <div className="relative">
              <button
                id="lang-dropdown-trigger"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-[#E1DCD4] rounded-full bg-[#F2EFE9] hover:bg-[#EAE6DF] text-xs font-bold text-[#5C564E] transition-all cursor-pointer"
              >
                <span>
                  {currentLang === 'en' ? '🇬🇧 EN' : currentLang === 'fr' ? '🇫🇷 FR' : '🇩🇪 DE'}
                </span>
                <span className="text-[8px] text-[#8F877C]">▼</span>
              </button>
              
              {langMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-38 bg-[#FAF9F5] border border-[#E1DCD4] rounded-xl shadow-lg z-20 py-1.5">
                    <button
                      onClick={() => {
                        setLang('en');
                        setLangMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-[#F2EFE9] text-xs font-bold text-[#5C564E] hover:text-garance transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span className="text-sm">🇬🇧</span>
                      <span>English (EN)</span>
                    </button>
                    <button
                      onClick={() => {
                        setLang('fr');
                        setLangMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-[#F2EFE9] text-xs font-bold text-[#5C564E] hover:text-garance transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span className="text-sm">🇫🇷</span>
                      <span>Français (FR)</span>
                    </button>
                    <button
                      onClick={() => {
                        setLang('gr');
                        setLangMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-[#F2EFE9] text-xs font-bold text-[#5C564E] hover:text-garance transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span className="text-sm">🇩🇪</span>
                      <span>Deutsch (DE)</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Cart Bucket Icon (ShoppingBag) */}
            <button
              id="cart-btn"
              onClick={() => onNavigate('cart')}
              className="relative p-2.5 text-[#2D2A26] hover:text-garance transition-all cursor-pointer bg-[#F2EFE9] hover:bg-[#EAE6DF] border border-[#E1DCD4] rounded-full"
            >
              <ShoppingBag className="w-5 h-5 text-[#2D2A26]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-safran text-white rounded-full text-[9px] w-4.5 h-4.5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile elements trigger */}
          <div className="flex items-center space-x-3 sm:space-x-4 lg:hidden">
            {/* Quick Cart for mobile (ShoppingBag) */}
            <button
              id="mobile-cart-btn"
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-[#2D2A26] hover:text-garance"
            >
              <ShoppingBag className="w-5 h-5 text-[#2D2A26]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-safran text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Language Switcher for mobile */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setLang('en')}
                className={`p-1 px-1.5 rounded text-[10px] font-bold border transition-all ${
                  currentLang === 'en' ? 'bg-garance text-white border-garance' : 'bg-[#F2EFE9] text-[#5C564E] border-[#E1DCD4]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('fr')}
                className={`p-1 px-1.5 rounded text-[10px] font-bold border transition-all ${
                  currentLang === 'fr' ? 'bg-garance text-white border-garance' : 'bg-[#F2EFE9] text-[#5C564E] border-[#E1DCD4]'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang('gr')}
                className={`p-1 px-1.5 rounded text-[10px] font-bold border transition-all ${
                  currentLang === 'gr' ? 'bg-garance text-white border-garance' : 'bg-[#F2EFE9] text-[#5C564E] border-[#E1DCD4]'
                }`}
              >
                DE
              </button>
            </div>

            {/* Menu Icon */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-md text-[#2D2A26] hover:text-garance hover:bg-[#F2EFE9] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="lg:hidden bg-[#FAF9F5] border-t border-[#EAE6DF] px-4 pt-3 pb-6 space-y-4">
          {/* Mobile search bar */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              id="mobile-search-input"
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#F2EFE9] border border-[#E1DCD4] rounded-lg text-xs text-[#2D2A26] placeholder-[#8F877C] focus:outline-none"
            />
            <Search className="w-4 h-4 text-[#8F877C] absolute left-3 top-2.5" />
          </form>

          {/* Links */}
          <div className="flex flex-col space-y-3 pl-2">
            <button
              id="mobile-nav-home"
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="text-left font-bold tracking-wide text-xs text-[#2D2A26] py-2 border-b border-[#EAE6DF]"
            >
              {t.home}
            </button>
            <button
              id="mobile-nav-collection"
              onClick={() => {
                onNavigate('collection');
                setMobileMenuOpen(false);
              }}
              className="text-left font-bold tracking-wide text-xs text-[#2D2A26] py-2 border-b border-[#EAE6DF]"
            >
              {t.collection}
            </button>
            <button
              id="mobile-nav-make-yours"
              onClick={() => {
                onNavigate('make-yours');
                setMobileMenuOpen(false);
              }}
              className="text-left font-bold tracking-wide text-xs text-[#2D2A26] py-2 border-b border-[#EAE6DF]"
            >
              {t.makeYours}
            </button>
            <button
              id="mobile-nav-blog"
              onClick={() => {
                onNavigate('blog');
                setMobileMenuOpen(false);
              }}
              className="text-left font-bold tracking-wide text-xs text-[#2D2A26] py-2 border-b border-[#EAE6DF]"
            >
              {t.blog}
            </button>
            <button
              id="mobile-nav-add-rug"
              onClick={() => {
                onNavigate('add-rug');
                setMobileMenuOpen(false);
              }}
              className="text-left font-bold tracking-wide text-xs text-[#2D2A26] py-2 border-b border-[#EAE6DF]"
            >
              {t.addRug}
            </button>
            <button
              id="mobile-nav-engagement"
              onClick={() => {
                onNavigate('engagement');
                setMobileMenuOpen(false);
              }}
              className="text-left font-bold tracking-wide text-xs text-[#2D2A26] py-2 border-b border-[#EAE6DF]"
            >
              {t.aboutUs}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
