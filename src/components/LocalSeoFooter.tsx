/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Instagram, 
  Facebook, 
  Share2, 
  Compass, 
  Youtube, 
  MessageCircle, 
  Send, 
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Truck
} from 'lucide-react';

interface LocalSeoFooterProps {
  lang: 'en' | 'fr' | 'gr';
  onNavigate: (view: string) => void;
}

export default function LocalSeoFooter({ lang, onNavigate }: LocalSeoFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showShowroom, setShowShowroom] = useState(false);

  // Inject LocalBusiness (Store) structured schema for local SEO
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Store",
      "name": "Siroua Rugs - Showroom Casablanca",
      "image": "https://sirouarugs.com/taznakht_rug_floor.png",
      "@id": "https://sirouarugs.com/#showroom-casablanca",
      "url": "https://sirouarugs.com",
      "telephone": "+212666020024",
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "45 Rue de la Garonne, Quartier Gauthier",
        "addressLocality": "Casablanca",
        "postalCode": "20250",
        "addressCountry": "MA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "33.5898",
        "longitude": "-7.6256"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "10:00",
          "closes": "19:30"
        }
      ],
      "sameAs": [
        "https://www.instagram.com/sirouarugs",
        "https://www.facebook.com/sirouarugs"
      ]
    };

    const scriptId = 'jsonld-local-seo';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;

    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    scriptTag.text = JSON.stringify(schema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, []);

  const translations = {
    en: {
      communityText: "Join our community for early access, exclusive offers, and member discounts →",
      emailPlaceholder: "Email address",
      subscribe: "Subscribe",
      navTitle: "Navigation",
      home: "Home",
      acquireRugs: "Acquire Rugs",
      makeYours: "Make Yours",
      aboutUs: "About us",
      contactUs: "Contact us",
      blog: "Blog",
      custService: "Customer Service",
      faq: "FAQ",
      shippingReturns: "Shipping & Returns",
      privacyPolicy: "Privacy Policy",
      whatsAppPrompt: "Questions? Reach us on WhatsApp.",
      collectionsTitle: "Collections",
      allRugs: "All Moroccan Rugs",
      kilimRugs: "Moroccan Kilim Rugs",
      runners: "Moroccan Rug Runners",
      smallRugs: "Small Moroccan Rugs",
      beniOurain: "Beni Ourain Rugs",
      tagsTitle: "Berber Rugs & Tags",
      followUs: "Follow us",
      paySecurely: "Pay Securely",
      paymentMethods: "Payment methods",
      shippingMethods: "Our Shipping methods",
      copyright: "© 2026 Siroua Rugs. Handcrafted fair trade cooperatives of Taznakht & Siroua Mountains.",
      successSub: "Thank you! You have been subscribed for exclusive access.",
      toggleShowroomOpen: "Show Casablanca Showroom Map & Details",
      toggleShowroomClose: "Hide Casablanca Showroom Map",
      showroomLabel: "Our Gauthier Showroom",
      showroomAddress: "45 Rue de la Garonne, Casablanca, Morocco",
      hqAddress: "Taznakht, Morocco",
      tagBerber: "Berber Rugs",
      tagMoroccan: "Moroccan rugs",
      tagTaznakht: "Taznakht Rugs",
      tagSiroua: "Siroua Rugs",
      tagCustom: "Custom Moroccan Rugs",
      tagWool: "Moroccan Wool Rugs",
      tagAzilal: "Azilal Rugs",
      certifiedLabel: "Moroccan Artisan Label — Certified Handmade in Morocco",
      certifiedSub: "Certified handmade in Morocco — highest artisan quality.",
      fairTradeLabel: "STEP Fair Trade Certification — Ethically crafted by skilled weavers",
      fairTradeSub: "Ethically crafted by skilled weavers, fair wages paid."
    },
    fr: {
      communityText: "Rejoignez notre communauté pour un accès anticipé, des offres exclusives et des remises membres →",
      emailPlaceholder: "Adresse e-mail",
      subscribe: "S'abonner",
      navTitle: "Navigation",
      home: "Accueil",
      acquireRugs: "Acquérir des Tapis",
      makeYours: "Créer le Vôtre",
      aboutUs: "À propos de nous",
      contactUs: "Contactez-nous",
      blog: "Journal de Tissage",
      custService: "Service Client",
      faq: "FAQ",
      shippingReturns: "Livraison & Retours",
      privacyPolicy: "Politique de Confidentialité",
      whatsAppPrompt: "Des questions ? Écrivez-nous sur WhatsApp.",
      collectionsTitle: "Collections",
      allRugs: "Tous les Tapis Marocains",
      kilimRugs: "Tapis Kilim Marocains",
      runners: "Tapis Couloirs Marocains",
      smallRugs: "Petits Tapis Marocains",
      beniOurain: "Tapis Beni Ourain",
      tagsTitle: "Tapis Berbères & Mots-clés",
      followUs: "Suivez-nous",
      paySecurely: "Paiement Sécurisé",
      paymentMethods: "Moyens de paiement",
      shippingMethods: "Nos modes d'expédition",
      copyright: "© 2026 Siroua Rugs. Coopératives d'artisanat solidaire de Taznakht et du Siroua.",
      successSub: "Merci ! Vous êtes inscrit pour bénéficier des accès privilégiés.",
      toggleShowroomOpen: "Afficher la carte du Showroom de Casablanca",
      toggleShowroomClose: "Masquer la carte du Showroom",
      showroomLabel: "Notre Showroom Gauthier",
      showroomAddress: "45 Rue de la Garonne, Casablanca, Maroc",
      hqAddress: "Taznakht, Maroc",
      tagBerber: "Tapis Berbères",
      tagMoroccan: "Tapis Marocains",
      tagTaznakht: "Tapis Taznakht",
      tagSiroua: "Tapis Siroua",
      tagCustom: "Tapis sur Mesure",
      tagWool: "Tapis en Laine Pure",
      tagAzilal: "Tapis Azilal",
      certifiedLabel: "Label Artisanat du Maroc — Fait Main Certifié",
      certifiedSub: "Certifié fait main au Maroc — qualité artisanale supérieure.",
      fairTradeLabel: "Certification STEP Fair Trade — Tissage Éthique",
      fairTradeSub: "Tissé de manière éthique par des artisanes qualifiées, salaires équitables."
    },
    gr: {
      communityText: "Γίνετε μέλος της κοινότητάς μας για πρόωρη πρόσβαση, αποκλειστικές προσφορές και εκπτώσεις μελών →",
      emailPlaceholder: "Διεύθυνση email",
      subscribe: "Εγγραφή",
      navTitle: "Πλοήγηση",
      home: "Αρχική",
      acquireRugs: "Απόκτηση Χαλιών",
      makeYours: "Φτιάξτε το Δικό Σας",
      aboutUs: "Σχετικά με εμάς",
      contactUs: "Επικοινωνία",
      blog: "Ιστολόγιο",
      custService: "Εξυπηρέτηση Πελατών",
      faq: "Συχνές Ερωτήσεις",
      shippingReturns: "Αποστολή & Επιστροφές",
      privacyPolicy: "Πολιτική Απορρήτου",
      whatsAppPrompt: "Έχετε ερωτήσεις; Επικοινωνήστε στο WhatsApp.",
      collectionsTitle: "Συλλογές",
      allRugs: "Όλα τα Μαροκινά Χαλιά",
      kilimRugs: "Μαροκινά Χαλιά Kilim",
      runners: "Μαροκινά Χαλιά Διαδρόμου",
      smallRugs: "Μικρά Μαροκινά Χαλιά",
      beniOurain: "Χαλιά Beni Ourain",
      tagsTitle: "Βερβερικά Χαλιά & Ετικέτες",
      followUs: "Ακολουθήστε μας",
      paySecurely: "Ασφαλής Πληρωμή",
      paymentMethods: "Τρόποι πληρωμής",
      shippingMethods: "Οι τρόποι αποστολής μας",
      copyright: "© 2026 Siroua Rugs. Χειροποίητα χαλιά από τους συνεταιρισμούς του Taznakht και του Siroua.",
      successSub: "Σας ευχαριστούμε! Εγγραφήκατε με επιτυχία.",
      toggleShowroomOpen: "Εμφάνιση Χάρτη Έκθεσης Καζαμπλάνκας",
      toggleShowroomClose: "Απόκρυψη Χάρτη Έκθεσης",
      showroomLabel: "Έκθεση Gauthier",
      showroomAddress: "45 Rue de la Garonne, Καζαμπλάνκα, Μαρόκο",
      hqAddress: "Taznakht, Μαρόκο",
      tagBerber: "Βερβερικά Χαλιά",
      tagMoroccan: "Μαροκινά Χαλιά",
      tagTaznakht: "Χαλιά Taznakht",
      tagSiroua: "Χαλιά Siroua",
      tagCustom: "Εξατομικευμένα Χαλιά",
      tagWool: "Μάλλινα Μαροκινά Χαλιά",
      tagAzilal: "Χαλιά Azilal",
      certifiedLabel: "Moroccan Artisan Label — Πιστοποιημένο Χειροποίητο",
      certifiedSub: "Πιστοποιημένο χειροποίητο στο Μαρόκο — ύψιστη ποιότητα.",
      fairTradeLabel: "STEP Fair Trade Certification — Ηθική Χειροτεχνία",
      fairTradeSub: "Ηθικά κατασκευασμένο από έμπειρες υφάντρες, δίκαιες αμοιβές."
    }
  };

  const t = translations[lang] || translations.en;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  // WhatsApp Link Helper
  const getWhatsAppLink = () => {
    const text = lang === 'fr' 
      ? "Bonjour! J'ai une question concernant vos magnifiques tapis berbères authentiques."
      : lang === 'gr'
        ? "Hallo! Ich habe eine Frage zu Ihren wunderschönen authentischen Berberteppichen."
        : "Hello! I have a question about your beautiful authentic Berber rugs.";
    return `https://wa.me/212666020024?text=${encodeURIComponent(text)}`;
  };

  return (
    <footer className="bg-[#1C1917] text-[#EDEAE4] pt-12 pb-8 border-t border-[#37322E] text-left font-sans" id="store-official-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Newsletter / Community Banner Row */}
        <div className="border-b border-[#322C28] pb-10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <h4 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#E9C46A] leading-snug">
                {t.communityText}
              </h4>
            </div>
            <div className="lg:col-span-5 w-full">
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6EE7B7] bg-[#1F2937]/50 p-3.5 rounded-xl border border-[#059669]/30">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{t.successSub}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 w-full">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="flex-grow bg-[#26221F] border border-[#3A342E] rounded-xl px-4 py-3 text-xs text-[#EDEAE4] placeholder-[#8F877C] focus:outline-none focus:border-[#E9C46A] focus:ring-1 focus:ring-[#E9C46A]"
                  />
                  <button
                    type="submit"
                    className="bg-[#8E4432] hover:bg-[#A0523F] text-white text-xs font-extrabold uppercase tracking-widest px-6 py-3 rounded-xl transition-all shadow-md shrink-0 flex items-center gap-1.5 active:scale-95"
                  >
                    <Send className="w-3 h-3" />
                    <span>{t.subscribe}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 2. Main Store Grid (5 Columns) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 text-xs text-[#C6BEB5] pb-10 border-b border-[#322C28]">
          
          {/* Column 1: Navigation */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-[#E9C46A] border-b border-[#322C28] pb-1.5 font-sans">
              {t.navTitle}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button 
                  onClick={() => onNavigate('home')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.home}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('collection')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.acquireRugs}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('make-yours')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.makeYours}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('cooperatives')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.aboutUs}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('footer-contact-details');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.contactUs}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('blog')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.blog}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Collections */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-[#E9C46A] border-b border-[#322C28] pb-1.5 font-sans">
              {t.collectionsTitle}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button 
                  onClick={() => onNavigate('collection')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.allRugs}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('collection')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.kilimRugs}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('collection')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.runners}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('collection')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.smallRugs}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('collection')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.beniOurain}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service & WhatsApp */}
          <div className="space-y-3.5 col-span-2 md:col-span-1">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-[#E9C46A] border-b border-[#322C28] pb-1.5 font-sans">
              {t.custService}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button 
                  onClick={() => onNavigate('engagement')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.faq}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('engagement')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.shippingReturns}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('engagement')} 
                  className="hover:text-white hover:underline transition-colors block text-left"
                >
                  {t.privacyPolicy}
                </button>
              </li>
            </ul>
            
            {/* WhatsApp Callout Widget inside Grid */}
            <div className="pt-2">
              <a 
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5 p-3 rounded-xl bg-[#128C7E]/10 border border-[#128C7E]/20 hover:border-[#25D366]/40 transition-all text-[#EDEAE4]"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-[#25D366] tracking-wider">
                  <MessageCircle className="w-4 h-4 shrink-0 fill-[#25D366]/10" />
                  <span>Support Online</span>
                </div>
                <p className="text-[11px] font-medium text-[#C6BEB5] group-hover:text-white leading-snug">
                  {t.whatsAppPrompt}
                </p>
              </a>
            </div>
          </div>

          {/* Column 4: Berber Rugs & Tags (SEO/Keywords) */}
          <div className="space-y-3.5 col-span-2 md:col-span-1">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-[#E9C46A] border-b border-[#322C28] pb-1.5 font-sans">
              {t.tagsTitle}
            </h4>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagBerber}
              </button>
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagMoroccan}
              </button>
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagTaznakht}
              </button>
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagSiroua}
              </button>
              <button 
                onClick={() => onNavigate('make-yours')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagCustom}
              </button>
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagWool}
              </button>
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-[#26221F] border border-[#322C28] hover:border-[#8E4432] text-[10px] px-2.5 py-1 rounded transition-all text-[#C6BEB5] hover:text-white"
              >
                {t.tagAzilal}
              </button>
            </div>
          </div>

          {/* Column 5: Contact Info & Cooperative Social Channels */}
          <div className="space-y-4" id="footer-contact-details">
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#E9C46A] border-b border-[#322C28] pb-1.5 font-sans">
                {t.contactUs}
              </h4>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2.5 text-[#C6BEB5]">
                  <MapPin className="w-4 h-4 text-[#8E4432] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">{t.hqAddress}</p>
                    <p className="text-[10px] text-[#8F877C] mt-0.5">High Atlas Cooperatives</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-[#C6BEB5]">
                  <Phone className="w-4 h-4 text-[#8E4432] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">
                      <a href="tel:+212666020024" className="hover:underline hover:text-[#E9C46A]">+212 666 020 024</a>
                    </p>
                    <p className="text-[10px] text-[#8F877C] mt-0.5">Direct Line (Call & WhatsApp)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Backlinks */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#8F877C] block">
                {t.followUs}
              </span>
              <div className="flex items-center gap-2">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-[#26221F] rounded-full text-[#A69E94] hover:text-[#E9C46A] hover:bg-[#322C28] transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-[#26221F] rounded-full text-[#A69E94] hover:text-[#E9C46A] hover:bg-[#322C28] transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-[#26221F] rounded-full text-[#A69E94] hover:text-[#E9C46A] hover:bg-[#322C28] transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a 
                  href={getWhatsAppLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-[#26221F] rounded-full text-[#A69E94] hover:text-[#25D366] hover:bg-[#322C28] transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* 3. Toggleable Casablanca Showroom segment (Local Business SEO) */}
        <div className="border-b border-[#322C28] py-4.5">
          <button 
            onClick={() => setShowShowroom(!showShowroom)}
            className="w-full flex items-center justify-between py-2 text-xs text-[#A69E94] hover:text-[#E9C46A] transition-colors focus:outline-none group font-medium"
          >
            <span className="flex items-center gap-2 font-bold uppercase tracking-wider text-[10px]">
              <Compass className="w-4 h-4 text-[#8E4432] group-hover:rotate-12 transition-transform" />
              {showShowroom ? t.toggleShowroomClose : t.toggleShowroomOpen}
            </span>
            {showShowroom ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showShowroom && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 pb-4 animate-fadeIn">
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide">
                    {t.showroomLabel}
                  </h4>
                  <p className="text-xs text-[#A69E94]">
                    {t.showroomAddress}
                  </p>
                  <p className="text-[10px] text-[#8C8377] italic font-mono">
                    GPS Coordinates: 33.5898° N, 7.6256° W
                  </p>
                </div>
                <div className="space-y-2 text-xs text-[#C6BEB5]">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#8E4432] shrink-0" />
                    <span>Monday - Saturday: 10:00 - 19:30</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#8E4432] shrink-0" />
                    <span className="text-[#8F877C]">Sunday: By exclusive appointment</span>
                  </p>
                </div>
                <p className="text-[10px] text-[#8F877C] leading-relaxed italic">
                  * Our showroom displays over 120 unique rugs handwoven in Taznakht and Siroua mountains.
                </p>
              </div>

              <div className="lg:col-span-7 bg-[#26221F] p-4.5 rounded-2xl border border-[#37322E]">
                {/* Beautiful Custom Interactive Vector Map Representation (Visual Map) */}
                <div className="relative w-full aspect-video bg-[#1C1917] rounded-xl overflow-hidden border border-[#322C28] p-3 flex flex-col justify-between">
                  {/* Decorative road grids */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none">
                    <div className="w-full h-full border-t border-b border-[#A69E94] border-dashed my-6"></div>
                    <div className="w-full h-full border-l border-r border-[#A69E94] border-dashed mx-20 absolute top-0"></div>
                    <div className="w-16 h-16 border border-[#A69E94] border-solid absolute top-6 left-1/3 rounded-full"></div>
                    <div className="w-0.5 h-full bg-[#E9C46A] absolute left-1/2 -rotate-12"></div>
                    <div className="w-full h-0.5 bg-[#E9C46A] absolute top-1/2 rotate-12"></div>
                  </div>

                  <div className="relative z-10 flex flex-col justify-between h-full text-[9px] font-mono text-[#8C8377] uppercase">
                    <div className="flex justify-between">
                      <span>← Bd d'Anfa</span>
                      <span>Parc de la Ligue Arabe →</span>
                    </div>

                    <div className="flex justify-center items-center">
                      <div className="relative flex flex-col items-center">
                        <div className="absolute w-7 h-7 bg-[#8E4432]/30 rounded-full animate-ping"></div>
                        <div className="w-8 h-8 bg-[#8E4432] text-[#E9C46A] rounded-full flex items-center justify-center shadow-lg border border-[#E9C46A] relative z-10">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div className="bg-[#1C1917] border border-[#E9C46A] text-[9px] font-bold py-1 px-2.5 rounded mt-1.5 shadow text-[#EDEAE4] text-center shrink-0">
                          Showroom Casablanca 🏷️
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span>📍 Rue de la Garonne</span>
                      <span>Bd Zerktouni ↓</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex justify-end">
                  <a
                    href="https://maps.google.com/?q=33.5898,-7.6256"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8E4432] hover:bg-[#A0523F] text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3.5 rounded transition-all shrink-0 flex items-center gap-1.5"
                  >
                    <Share2 className="w-3 h-3" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. Payment, Shipping & Trust Badges Row */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start text-xs border-b border-[#322C28] pb-8">
          
          {/* Trust Guarantees: Payments */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#E9C46A] font-bold uppercase tracking-wider text-[10px]">
              <CreditCard className="w-4 h-4 text-[#8E4432]" />
              <span>{t.paySecurely}</span>
            </div>
            <p className="text-[11px] text-[#A69E94] leading-relaxed">
              {t.paymentMethods}: Shop Pay, PayPal, Visa, Mastercard, Apple Pay, Stripe, Bank Transfer.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="bg-[#26221F] border border-[#322C28] px-2 py-0.5 rounded text-[9px] text-[#EDEAE4] font-bold">Shop Pay</span>
              <span className="bg-[#26221F] border border-[#322C28] px-2 py-0.5 rounded text-[9px] text-[#EDEAE4] font-bold">PayPal</span>
              <span className="bg-[#26221F] border border-[#322C28] px-2 py-0.5 rounded text-[9px] text-[#EDEAE4] font-bold">Stripe</span>
              <span className="bg-[#26221F] border border-[#322C28] px-2 py-0.5 rounded text-[9px] text-[#EDEAE4] font-bold">Apple Pay</span>
              <span className="bg-[#26221F] border border-[#322C28] px-2 py-0.5 rounded text-[9px] text-[#EDEAE4] font-bold">Bank Wire</span>
            </div>
          </div>

          {/* Trust Guarantees: Shipping Partners */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#E9C46A] font-bold uppercase tracking-wider text-[10px]">
              <Truck className="w-4 h-4 text-[#8E4432]" />
              <span>{t.shippingMethods}</span>
            </div>
            <p className="text-[11px] text-[#A69E94] leading-relaxed">
              Express door-to-door worldwide shipping with fully-insured premier couriers:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="bg-white text-black font-extrabold px-2 py-0.5 rounded text-[9px]">DHL</span>
              <span className="bg-white text-black font-extrabold px-2 py-0.5 rounded text-[9px]">Chronopost</span>
              <span className="bg-white text-black font-extrabold px-2 py-0.5 rounded text-[9px]">Aramex</span>
              <span className="bg-white text-black font-extrabold px-2 py-0.5 rounded text-[9px]">FedEx</span>
              <span className="bg-white text-black font-extrabold px-2 py-0.5 rounded text-[9px]">UPS</span>
            </div>
          </div>

          {/* Trust Labels & Certificates */}
          <div className="space-y-3.5">
            <div className="bg-[#26221F] border border-[#322C28] p-3 rounded-xl text-left">
              <h5 className="text-[10px] font-black text-white uppercase tracking-wide mb-1 flex items-center gap-1.5">
                <span className="text-[#E9C46A]">🏷️</span> {t.certifiedLabel}
              </h5>
              <p className="text-[10px] text-[#A69E94] leading-relaxed">
                {t.certifiedSub}
              </p>
            </div>
            <div className="bg-[#26221F] border border-[#322C28] p-3 rounded-xl text-left">
              <h5 className="text-[10px] font-black text-white uppercase tracking-wide mb-1 flex items-center gap-1.5">
                <span className="text-[#E9C46A]">✦</span> {t.fairTradeLabel}
              </h5>
              <p className="text-[10px] text-[#A69E94] leading-relaxed">
                {t.fairTradeSub}
              </p>
            </div>
          </div>

        </div>

        {/* 5. Copyright Bar */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#8F877C]">
          <p className="text-center md:text-left leading-relaxed">
            {t.copyright}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center">
            <button onClick={() => onNavigate('engagement')} className="hover:underline hover:text-[#EDEAE4]">Ethical Charter</button>
            <span>•</span>
            <button onClick={() => onNavigate('collection')} className="hover:underline hover:text-[#EDEAE4]">Authenticity Record</button>
            <span>•</span>
            <button onClick={() => onNavigate('engagement')} className="hover:underline hover:text-[#EDEAE4]">Fair Trade</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
