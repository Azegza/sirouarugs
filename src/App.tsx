/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RugProduct, CartItem } from './types';
import { PRODUCTS, WEAVERS, COOPERATIVES } from './data/berberRugsData';
import Header from './components/Header';
import MarketplaceHome from './components/MarketplaceHome';
import ProductDetail from './components/ProductDetail';
import AddRug from './components/AddRug';
import LocalSeoFooter from './components/LocalSeoFooter';
import RugCard from './components/RugCard';
import { ShieldCheck, MapPin, Truck, Award, ShoppingBag, Heart, User, Check, Trash2, Filter, Info, Eye, ArrowRight, Sparkles, BookOpen, Clock, Calendar, Hammer, Layers, Scissors, Flame, MessageCircle } from 'lucide-react';

export default function App() {
  // Global App States - English is default, FR & GR supported
  const [currentLang, setCurrentLang] = useState<'en' | 'fr' | 'gr'>('en');
  const [currentCurrency, setCurrentCurrency] = useState<'MAD' | 'EUR' | 'USD'>('MAD');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentView, setCurrentView] = useState<string>('home'); // home, collection, cooperatives, engagement, pdp, cart, make-yours, blog
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>('');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false);
  
  // Custom Make Yours State
  const [customStyle, setCustomStyle] = useState<string>('Taznakht');
  const [customWidth, setCustomWidth] = useState<number>(1.5);
  const [customLength, setCustomLength] = useState<number>(2.0);
  const [customMaterial, setCustomMaterial] = useState<string>('Siroua Wool');
  const [customDyes, setCustomDyes] = useState<string[]>(['Saffron Yellow', 'Madder Red']);
  const [customSubmitted, setCustomSubmitted] = useState<boolean>(false);

  // Blog State
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const [products, setProducts] = useState<RugProduct[]>(() => {
    const stored = localStorage.getItem('siroua_marketplace_products');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored products', e);
      }
    }
    return PRODUCTS;
  });

  const handleAddRug = (newRug: RugProduct) => {
    const updatedProducts = [newRug, ...products];
    setProducts(updatedProducts);
    localStorage.setItem('siroua_marketplace_products', JSON.stringify(updatedProducts));
    setCurrentView('collection');
  };

  // Filtering states for collection browser
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(15000); // MAD max price limit
  const [filterMaterial, setFilterMaterial] = useState<string>('All');

  // Checkout states
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'complete'>('cart');

  // --- Sizing & Price Calculator for Custom Rug ---
  const calculateCustomPrice = () => {
    const area = customWidth * customLength;
    let basePricePerM2 = 2500; // MAD
    if (customStyle === 'Zanafi') basePricePerM2 = 2800;
    if (customStyle === 'Kilim') basePricePerM2 = 1900;
    
    // Material factor
    const materialFactor = customMaterial.includes('Premium') ? 1.2 : 1.0;
    
    // Dyes factor
    const dyesFactor = 1 + (customDyes.length * 0.05);

    return Math.round(area * basePricePerM2 * materialFactor * dyesFactor);
  };

  const convertPrice = (priceMAD: number) => {
    if (currentCurrency === 'EUR') {
      return `${Math.round(priceMAD * 0.09)} €`;
    }
    if (currentCurrency === 'USD') {
      return `$${Math.round(priceMAD * 0.10)}`;
    }
    return `${priceMAD.toLocaleString('fr-MA')} DH`;
  };

  // --- Dynamic URL Parsing (Semantic Router) ---
  useEffect(() => {
    const parseUrl = () => {
      const path = window.location.pathname;
      if (path === '/' || path === '/index.html' || path === '') {
        setCurrentView('home');
      } else if (path === '/collection') {
        setCurrentView('collection');
      } else if (path === '/cooperatives') {
        setCurrentView('cooperatives');
      } else if (path === '/engagement') {
        setCurrentView('engagement');
      } else if (path === '/cart') {
        setCurrentView('cart');
      } else if (path === '/make-yours') {
        setCurrentView('make-yours');
      } else if (path === '/blog') {
        setCurrentView('blog');
      } else {
        // Check if path matches /:category-slug/:product-slug (e.g. /tapis-zanafi/tapis-zanafi-reversible-noir-et-blanc)
        const parts = path.split('/').filter(Boolean);
        if (parts.length === 2) {
          const productSlug = parts[1];
          const found = products.find(p => p.slug === productSlug);
          if (found) {
            setSelectedProductSlug(productSlug);
            setCurrentView('pdp');
          } else {
            setCurrentView('home');
          }
        } else if (parts.length === 1) {
          // Check if category page
          const catMap = ['tapis-taznakht', 'tapis-zanafi', 'kilim', 'tapis-boujad', 'tapis-azilal'];
          if (catMap.includes(parts[0])) {
            const catLabel = parts[0].replace('tapis-', '').charAt(0).toUpperCase() + parts[0].replace('tapis-', '').slice(1);
            setFilterCategory(catLabel);
            setCurrentView('collection');
          } else {
            setCurrentView('home');
          }
        } else {
          setCurrentView('home');
        }
      }
    };

    // Parse URL on mount
    parseUrl();

    // Listen to browser back/forward buttons (Popstate)
    const handlePopstate = () => {
      parseUrl();
    };
    window.addEventListener('popstate', handlePopstate);

    // Read Cart from LocalStorage
    const savedCart = localStorage.getItem('sirouarugs_cart') || localStorage.getItem('anaruz_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }

    // Read Favorites from LocalStorage
    const savedFavorites = localStorage.getItem('sirouarugs_favorites') || localStorage.getItem('anaruz_favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error('Failed to parse favorites', e);
      }
    }

    return () => {
      window.removeEventListener('popstate', handlePopstate);
    };
  }, []);

  // --- Sync Favorites with LocalStorage ---
  const handleToggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const updated = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('sirouarugs_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const navigateTo = (view: string, productSlug?: string) => {
    setCurrentView(view);
    if (productSlug) {
      setSelectedProductSlug(productSlug);
      window.history.pushState({}, '', `/details/${productSlug}`);
    } else {
      window.history.pushState({}, '', view === 'home' ? '/' : `/${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Cart operations ---
  const addToCart = (product: RugProduct) => {
    setCart(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      let updated;
      if (exists) {
        updated = prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prev, { product, quantity: 1 }];
      }
      localStorage.setItem('sirouarugs_cart', JSON.stringify(updated));
      return updated;
    });
    navigateTo('cart');
    setCheckoutStep('cart');
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.id !== productId);
      localStorage.setItem('sirouarugs_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('sirouarugs_cart');
    localStorage.removeItem('anaruz_cart');
  };

  const getCartTotal = () => {
    const totalMAD = cart.reduce((acc, item) => acc + (item.product.priceMAD * item.quantity), 0);
    return convertPrice(totalMAD);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('complete');
  };

  // Active PDP Product finder
  const activeProduct = products.find(p => p.slug === selectedProductSlug) || products[0];

  // --- Dynamic Translation Dictionary for General App Elements ---
  const appTranslations = {
    en: {
      galTitle: 'The Berber Rug Gallery',
      galSub: 'Explore our exclusive collection of certified unique rugs handwoven in South-Eastern Morocco.',
      filTitle: 'Search Filters',
      filReset: 'Reset Filters',
      filTribe: 'Origin / Tribe',
      filMaterial: 'Raw Material',
      filBudget: 'Maximum Budget',
      filKeywords: 'Keywords',
      filAllTribes: 'All tribes',
      filAllMaterials: 'All materials',
      filSearchPlaceholder: 'Ex: Black & white, saffron, large...',
      favoriteOnly: 'Only my favorites',
      billingCurr: 'Billing Currency',
      coopTag: 'Certified Authentic',
      coopCertDesc: 'Every rug in our gallery is officially inspected and certified of rural cooperative origin by the Ministry of Handicrafts.',
      noProducts: 'No masterpieces match your current filters.',
      resetAll: 'Reset all filters',
      customTitle: 'The Bespoke Weaving Workshop',
      customSub: 'Collaborate directly with the master spinners and weavers of Siroua mountains to design your perfect customized Berber rug.',
      styleSel: '1. Select Weaving Style & Tribe',
      dimSel: '2. Specify Sizing (Meters)',
      matSel: '3. Choose Wool Quality',
      dyeSel: '4. Select Natural Plant Pigments',
      estPrice: 'Estimated Cost',
      subOrder: 'Submit Custom Request',
      orderSuccess: 'Bespoke Order Simulated Successfully!',
      orderSuccessDesc: 'Our cooperative coordinators have received your design. We will email you with high-resolution yarn swatches, custom layout mockups, and an invoice to begin weaving within 48 hours.',
      widthLabel: 'Width (meters)',
      lengthLabel: 'Length (meters)',
      blogTitle: 'The Weaving Diary',
      blogSub: 'Sagas of remote Atlas villages, raw wool ceremonies, and the sacred grammar of Berber symbols.',
      readMore: 'Read Article',
      backToDiary: 'Back to Weaving Diary',
      mins: 'min read',
      comments: 'Cooperative Journal'
    },
    fr: {
      galTitle: 'La Galerie des Tapis Berbères',
      galSub: "Explorez notre sélection exclusive d'œuvres uniques tissées dans le Sud-Est marocain.",
      filTitle: 'Filtres de recherche',
      filReset: 'Réinitialiser',
      filTribe: 'Origine / Tribu',
      filMaterial: 'Matière Première',
      filBudget: 'Budget maximum',
      filKeywords: 'Mots clés',
      filAllTribes: 'Toutes les tribus',
      filAllMaterials: 'Tous les types de laine',
      filSearchPlaceholder: 'Ex: Noir et blanc, garance, grand...',
      favoriteOnly: 'Uniquement mes favoris',
      billingCurr: 'Devise de facturation',
      coopTag: "🔒 Certificat de l'État",
      coopCertDesc: "Chaque tapis de notre collection fait l'objet d'un examen approfondi par un expert d'État marocain pour certifier son origine rurale authentique.",
      noProducts: 'Aucune pièce ne correspond précisément à vos critères actuels.',
      resetAll: 'Réinitialiser tous les filtres',
      customTitle: 'L\'Atelier de Tissage Sur-Mesure',
      customSub: 'Collaborez directement avec les fileuses et tisseuses de Siroua mountains pour concevoir votre tapis berbère idéal.',
      styleSel: '1. Sélectionner le Style de Tissage',
      dimSel: '2. Spécifier les Dimensions (mètres)',
      matSel: '3. Choisir la Qualité de Laine',
      dyeSel: '4. Sélectionner les Pigments Végétaux',
      estPrice: 'Coût Estimatif',
      subOrder: 'Soumettre la Demande Créative',
      orderSuccess: 'Demande de Sur-Mesure Envoyée !',
      orderSuccessDesc: "Les coordinatrices de notre coopérative ont bien reçu vos choix. Nous vous contacterons sous 48h avec des échantillons de laine teintée en photo haute définition et un plan de tissage pour validation.",
      widthLabel: 'Largeur (mètres)',
      lengthLabel: 'Longueur (mètres)',
      blogTitle: 'Le Journal des Tisseuses',
      blogSub: 'Récits des villages reculés de l\'Atlas, rituels de lavage de la laine et grammaire secrète des symboles berbères.',
      readMore: 'Lire l\'article',
      backToDiary: 'Retour au Journal',
      mins: 'min de lecture',
      comments: 'Chronique des Coopératives'
    },
    gr: {
      galTitle: 'Die Galerie der Berberteppiche',
      galSub: 'Entdecken Sie unsere exklusive Kollektion zertifizierter Unikate, handgewebt im südöstlichen Marokko.',
      filTitle: 'Suchfilter',
      filReset: 'Filter zurücksetzen',
      filTribe: 'Herkunft / Stamm',
      filMaterial: 'Rohmaterial',
      filBudget: 'Maximales Budget',
      filKeywords: 'Schlüsselwörter',
      filAllTribes: 'Alle Stämme',
      filAllMaterials: 'Alle Wollarten',
      filSearchPlaceholder: 'Z.B. Schwarz-Weiß, Safran, groß...',
      favoriteOnly: 'Nur Favoriten',
      billingCurr: 'Abrechnungswährung',
      coopTag: '🔒 Zertifiziert Authentisch',
      coopCertDesc: 'Jeder Teppich in unserer Galerie wird vom marokkanischen Handwerksministerium offiziell geprüft und auf seine authentische ländliche Herkunft zertifiziert.',
      noProducts: 'Kein Meisterwerk entspricht den ausgewählten Filtern.',
      resetAll: 'Alle Filter zurücksetzen',
      customTitle: 'Die Manufaktur für maßgeschneiderte Teppiche',
      customSub: 'Arbeiten Sie direkt mit den erfahrenen Weberinnen der Siroua mountains zusammen, um Ihr eigenes ideales Teppich-Unikat zu entwerfen.',
      styleSel: '1. Webstil wählen',
      dimSel: '2. Maße festlegen (Meter)',
      matSel: '3. Wollqualität wählen',
      dyeSel: '4. Natürliche Pflanzenfarben wählen',
      estPrice: 'Geschätzter Preis',
      subOrder: 'Webentwurf einreichen',
      orderSuccess: 'Ihr Entwurf wurde erfolgreich übermittelt!',
      orderSuccessDesc: 'Die Koordinatorinnen unserer Kooperative haben Ihre Auswahl erhalten. Wir kontaktieren Sie innerhalb von 48 Stunden mit hochauflösenden Fotos der gefärbten Wollproben und einem Webplan zur Freigabe.',
      widthLabel: 'Breite (Meter)',
      lengthLabel: 'Länge (Meter)',
      blogTitle: 'Das Tagebuch der Weberinnen',
      blogSub: 'Geschichten aus den entlegenen Dörfern des Atlas, Rituale der Wollwaschung und die geheime Grammatik der Berber-Symbole.',
      readMore: 'Artikel lesen',
      backToDiary: 'Zurück zum Tagebuch',
      mins: 'Min. Lesezeit',
      comments: 'Chronik der Kooperativen'
    }
  };

  const text = appTranslations[currentLang] || appTranslations.en;

  // --- Rich Translated Blog Articles ---
  const blogArticles = [
    {
      id: 'art-1',
      title: 'The Sacred Wash of Mountain Merino Wool',
      titleFr: 'Le Rituel de Lavage de la Laine Mérinos de Montagne',
      titleGr: 'Das heilige Waschritual der Berg-Merinowolle',
      excerpt: 'Discover the ancient stream water ceremony held during the first spring shearings in Siroua mountains villages.',
      excerptFr: 'Découvrez la cérémonie ancestrale au fil de l\'eau fraîche lors de la tonte printanière dans les sommets du Siroua.',
      excerptGr: 'Erfahren Sie mehr über die uralte Zeremonie an den Bergquellen während der ersten Frühjahrsschur im Siroua mountains.',
      content: `In the deep valleys of Siroua mountains, wool is not merely material; it possesses a living soul. Following the spring shearing of the unique Siroua merino sheep, families pack the white fleece on mules and descend to the clear volcanic streams of the Atlas. 

This journey is celebrated as a communal ritual. The weavers plunge the wool into freezing spring waters while chanting Tamazight poems to bless the fiber. No chemical detergents are ever used; the river water itself, rich in minerals, combined with hand-beating over granite blocks, purges any impurities. 

The wool is then laid out on wide solar beds to dry under the southern Marrakesh sun. This direct solar drying sets a beautiful, lustrous base that allows natural plant pigments to bind deeply with the fiber for centuries.`,
      contentFr: `Dans les vallées secrètes de Siroua mountains, la laine n'est pas une simple ressource ; elle possède une âme vivante. Après la tonte printanière des moutons mérinos du Siroua, les familles chargent la toison blanche sur des mulets et descendent vers les torrents volcaniques de l'Atlas.

Ce voyage est célébré comme un rituel communautaire. Les tisseuses plongent la laine dans l'eau glacée en chantant des poèmes Tamazight pour bénir la fibre. Aucun détergent chimique n'est toléré ; l'eau de rivière pure et le battage à la main sur des pierres polies éliminent les impuretés.

La laine est ensuite étalée sous le soleil brûlant du Sud pour sécher naturellement. Ce séchage solaire direct prépare une fibre brillante et soyeuse qui fixera profondément les pigments végétaux.`,
      contentGr: `Στις βαθιές κοιλάδες του Siroua mountains, το μαλλί δεν είναι απλώς υλικό· έχει ζωντανή ψυχή. Μετά το ανοιξιάτικο κούρεμα των προβάτων μερίνο, οι οικογένειες φορτώνουν το λευκό μαλλί σε μουλάρια και κατεβαίνουν στα καθαρά ηφαιστειακά ρυάκια του Άτλαντα.

Αυτό το ταξίδι γιορτάζεται ως κοινοτικό τελετουργικό. Οι υφάντρες βυθίζουν το μαλλί στα παγωμένα νερά τραγουδώντας ποιήματα Tamazight για να ευλογήσουν τις ίνες. Δεν χρησιμοποιούνται ποτέ χημικά απορρυπαντικά· το ίδιο το νερό του ποταμού, πλούσιο σε μέταλλα, καθαρίζει κάθε ακαθαρσία.

Στη συνέχεια, το μαλλί απλώνεται κάτω από τον ήλιο για να στεγνώσει. Αυτό το άμεσο στέγνωμα στον ήλιο δημιουργεί μια όμορφη, λαμπερή βάση που επιτρέπει στις φυσικές φυτικές βαφές να δεθούν βαθιά με την ίνα για αιώνες.`,
      date: 'June 14, 2026',
      author: 'Fatima Ait Ouaouzguit',
      category: 'Craft / Artisanat',
      readTime: 4,
      image: '/taznakht_weaving_hero.png'
    },
    {
      id: 'art-2',
      title: 'Deciphering the Sacred Geometry of Berber Knots',
      titleFr: 'Décoder la Géométrie Sacrée des Nœuds Berbères',
      titleGr: 'Die Entschlüsselung der heiligen Geometrie der Berberknoten',
      excerpt: 'Explore how ancient weaver mothers projected their personal joys, hopes, and prayers onto flat-weaves.',
      excerptFr: 'Explorez comment les mères tisseuses projetaient leurs joies, leurs espoirs et leurs prières sur la trame.',
      excerptGr: 'Erkunden Sie, wie die Weberinnen ihre Freuden, Hoffnungen und Gebete auf den Webstühlen verewigten.',
      content: `To the untrained eye, a Berber rug is a collection of charming geometric lines. To the tribes, it is an active text, an oral history recorded in knots. Lacking written manuscripts, rural women of Siroua mountains used the loom as a blank canvas to project their innermost life journeys.

The diamond represents the eye of protection and fertility of the womb. The chevron indicates running water, the absolute source of life and crops in these semi-arid peaks. The zigzag symbolises lightning and rain, a prayer for natural abundance.

When you purchase a genuine Taznakht or Zanafi masterpiece, you are not buying home decor. You are acquiring an intimate diary, written row by row in dyed organic yarn, preserve-coded across generations.`,
      contentFr: `Le losange représente l'œil protecteur et la fertilité du foyer. Le chevron symbolise l'eau courante, source absolue de vie et de récolte dans ces sommets semi-arides. Le zigzag évoque la foudre et la pluie bienfaitrice.

En achetant un tapis Taznakht ou Zanafi authentique, vous n'achetez pas un simple objet de décoration. Vous acquérez un journal intime, écrit rangée par rangée avec de la laine colorée par des plantes locales.`,
      contentGr: `Για το απαίδευτο μάτι, ένα χαλί των Βερβερίνων είναι μια συλλογή από όμορφες γεωμετρικές γραμμές. Για τις φυλές, είναι ένα ζωντανό κείμενο, μια προφορική ιστορία καταγεγραμμένη σε κόμπους. Μη έχοντας γραπτά κείμενα, οι γυναίκες του Siroua mountains χρησιμοποιούσαν τον αργαλειό ως λευκό καμβά για να αποτυπώσουν τη ζωή τους.

Ο ρόμβος αντιπροσωπεύει το μάτι της προστασίας και τη γονιμότητα της μήτρας. Το ζιγκ-ζαγκ δείχνει το τρεχούμενο νερό, την απόλυτη πηγή ζωής και σοδειάς σε αυτές τις ημιάγονες κορυφές.

Όταν αγοράζετε ένα αυθεντικό αριστούργημα Taznakht ή Zanafi, δεν αγοράζετε απλώς διακόσμηση σπιτιού. Αποκτάτε ένα προσωπικό ημερολόγιο, γραμμένο σειρά-σειρά με οργανικά βαμμένα νήματα, κωδικοποιημένο ανά τους αιώνες.`,
      date: 'May 28, 2026',
      author: 'Khadija of Taznakht',
      category: 'Symbols / Symbolique',
      readTime: 5,
      image: '/taznakht_weaving_hero_from_prototype.png'
    }
  ];

  /*
    } un tapis Taznakht ou Zanafi authentique, vous n'achetez pas un simple objet de décoration. Vous acquérez un journal intime, écrit rangée par rangée avec de la laine colorée par des plantes locales.`,
      contentGr: `Για το απαίδευτο μάτι, ένα χαλί των Βερβερίνων είναι μια συλλογή από όμορφες γεωμετρικές γραμμές. Για τις φυλές, είναι ένα ζωντανό κείμενο, μια προφορική ιστορία καταγεγραμμένη σε κόμπους. Μη έχοντας γραπτά κείμενα, οι γυναίκες του Jbel Siroua χρησιμοποιούσαν τον αργαλειό ως λευκό καμβά για να αποτυπώσουν τη ζωή τους.

Ο ρόμβος αντιπροσωπεύει το μάτι της προστασίας και τη γονιμότητα της μήτρας. Το ζιγκ-ζαγκ δείχνει το τρεχούμενο νερό, την απόλυτη πηγή ζωής και σοδειάς σε αυτές τις ημιάγονες κορυφές.

Όταν αγοράζετε ένα αυθεντικό αριστούργημα Taznakht ή Zanafi, δεν αγοράζετε απλώς διακόσμηση σπιτιού. Αποκτάτε ένα προσωπικό ημερολόγιο, γραμμένο σειρά-σειρά με οργανικά βαμμένα νήματα, κωδικοποιημένο ανά τους αιώνες.`,
      date: 'May 28, 2026',
      author: 'Khadija of Taznakht',
      category: 'Symbols / Symbolique',
      readTime: 5,
      image: '/taznakht_weaving_hero_from_prototype.png'
    }
  */

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col justify-between text-[#2D2A26] font-sans">
      
      {/* Header component */}
      <Header
        currentLang={currentLang}
        setLang={setCurrentLang}
        currentCurrency={currentCurrency}
        setCurrency={setCurrentCurrency}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onNavigate={navigateTo}
        currentView={currentView}
      />

      {/* Main Container with subtle motion effects */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* VIEW: HOME */}
          {currentView === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <MarketplaceHome
                products={products}
                lang={currentLang}
                currency={currentCurrency}
                onNavigate={navigateTo}
                onAddToCart={addToCart}
                onViewProduct={(slug) => navigateTo('pdp', slug)}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            </motion.div>
          )}

          {/* VIEW: PDP (PRODUCT DETAIL PAGE) */}
          {currentView === 'pdp' && (
            <motion.div
              key={`pdp-view-${activeProduct.id}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetail
                product={activeProduct}
                lang={currentLang}
                currency={currentCurrency}
                onBack={() => navigateTo('collection')}
                onAddToCart={addToCart}
                isFavorite={favorites.includes(activeProduct.id)}
                onToggleFavorite={handleToggleFavorite}
                onNavigate={navigateTo}
              />
            </motion.div>
          )}

          {/* VIEW: ADD RUG / UPLOAD OWN MASTERPIECE */}
          {currentView === 'add-rug' && (
            <motion.div
              key="add-rug-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AddRug
                lang={currentLang}
                onAddRug={handleAddRug}
                onCancel={() => navigateTo('collection')}
              />
            </motion.div>
          )}

          {/* VIEW: ALL COLLECTION (GRID BROWSER WITH SIDEBAR FILTERS) */}
          {currentView === 'collection' && (
            <motion.div
              key="collection-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="text-left mb-8 pb-4 border-b border-[#DCD6CC] space-y-2">
                <h1 className="font-serif text-3xl font-semibold text-[#2D2A26] tracking-tight">
                  {text.galTitle}
                </h1>
                <p className="text-xs sm:text-sm text-[#5C564E]">
                  {text.galSub}
                </p>
              </div>

              {/* Main Collection Grid Layout (Sidebar filters + Cards) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                
                {/* Sidebar Filter Controls */}
                <aside className="lg:col-span-3 bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-5 space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EAE6DF]">
                    <h3 className="text-xs uppercase tracking-wider font-bold text-[#2D2A26] flex items-center gap-1.5">
                      <Filter className="w-4 h-4 text-[#8E4432]" />
                      {text.filTitle}
                    </h3>
                    <button
                      onClick={() => {
                        setFilterCategory('All');
                        setSearchQuery('');
                        setPriceRange(15000);
                        setFilterMaterial('All');
                        setShowOnlyFavorites(false);
                      }}
                      className="text-[10px] text-[#8E4432] font-semibold hover:underline cursor-pointer"
                    >
                      {text.filReset}
                    </button>
                  </div>

                  {/* Filter: Category */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-[#5C564E] uppercase tracking-wider">
                      {text.filTribe}
                    </label>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#E1DCD4] bg-white text-[#2D2A26] focus:outline-none focus:ring-1 focus:ring-[#8E4432]"
                    >
                      <option value="All">{text.filAllAll || 'Toutes les catégories'}</option>
                      <option value="Taznakht">Taznakht Rugs</option>
                      <option value="Zanafi">Zanafi Rugs</option>
                      <option value="Kilim">Siroua Kilims</option>
                      <option value="Boujad">Boujad Rugs</option>
                      <option value="Azilal">Azilal Rugs</option>
                    </select>
                  </div>

                  {/* Filter: Sizing/Material */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-[#5C564E] uppercase tracking-wider">
                      {text.filMaterial}
                    </label>
                    <select
                      value={filterMaterial}
                      onChange={(e) => setFilterMaterial(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#E1DCD4] bg-white text-[#2D2A26] focus:outline-none focus:ring-1 focus:ring-[#8E4432]"
                    >
                      <option value="All">{text.filAllMaterials}</option>
                      <option value="Siroua">Siroua wool</option>
                      <option value="filée">Hand-spun wool</option>
                    </select>
                  </div>

                  {/* Filter: Search Query Input */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-[#5C564E] uppercase tracking-wider">
                      {text.filKeywords}
                    </label>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={text.filSearchPlaceholder}
                      className="w-full text-xs p-2.5 rounded-lg border border-[#E1DCD4] bg-white text-[#2D2A26] placeholder-[#8F877C] focus:outline-none focus:ring-1 focus:ring-[#8E4432]"
                    />
                  </div>

                  {/* Filter: Price range */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <label className="text-[11px] font-bold text-[#5C564E] uppercase tracking-wider">
                        {text.filBudget}
                      </label>
                      <span className="text-xs font-bold text-[#8E4432] font-mono">
                        {convertPrice(priceRange)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5000"
                      max="15000"
                      step="500"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-[#8E4432] h-1.5 bg-[#EAE6DF] rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#8F877C]">
                      <span>5,000 DH</span>
                      <span>15,000 DH</span>
                    </div>
                  </div>

                  {/* DELIVERABLE: Dynamic Favorites Toggle filter inside collection */}
                  <div className="space-y-2 pt-2 border-t border-[#EAE6DF]">
                    <label className="block text-[11px] font-bold text-[#5C564E] uppercase tracking-wider">
                      {currentLang === 'fr' ? 'Mes Favoris' : currentLang === 'gr' ? 'Αγαπημένα' : 'My Favorites'}
                    </label>
                    <button
                      onClick={() => setShowOnlyFavorites(prev => !prev)}
                      className={`w-full flex items-center justify-between p-2.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        showOnlyFavorites
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : 'bg-white text-[#5C564E] border-[#E1DCD4] hover:bg-[#FAF9F5]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Heart className={`w-4 h-4 ${showOnlyFavorites ? 'fill-red-600 text-red-600' : 'text-[#8F877C]'}`} />
                        {text.favoriteOnly}
                      </span>
                      <span className="bg-[#FAF6F0] px-2 py-0.5 rounded-full text-[10px] text-[#5C564E] border border-[#E9E4DC]">
                        {favorites.length}
                      </span>
                    </button>
                  </div>

                  {/* DELIVERABLE: Dynamic Billing Currency selector inside collection */}
                  <div className="space-y-2 pt-2 border-t border-[#EAE6DF]">
                    <label className="block text-[11px] font-bold text-[#5C564E] uppercase tracking-wider">
                      {text.billingCurr}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['MAD', 'EUR', 'USD'] as const).map(curr => (
                        <button
                          key={curr}
                          onClick={() => setCurrentCurrency(curr)}
                          className={`px-2 py-1.5 text-[10px] font-bold border rounded-lg transition-all cursor-pointer ${
                            currentCurrency === curr
                              ? 'bg-[#8E4432] text-white border-[#8E4432]'
                              : 'bg-white text-[#5C564E] border-[#E1DCD4] hover:bg-[#FAF9F5]'
                          }`}
                        >
                          {curr}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Value Cert banner */}
                  <div className="p-3 bg-[#8E4432]/5 rounded-lg border border-[#8E4432]/10 space-y-1">
                    <p className="text-[10px] font-bold text-[#8E4432] uppercase tracking-wider">{text.coopTag}</p>
                    <p className="text-[10px] text-[#5C564E] leading-relaxed">{text.coopCertDesc}</p>
                  </div>
                </aside>

                {/* Collection Products Grid */}
                <div className="lg:col-span-9">
                  {products.filter(p => {
                    const matchCat = filterCategory === 'All' || p.category === filterCategory;
                    const matchMat = filterMaterial === 'All' || p.material.toLowerCase().includes(filterMaterial.toLowerCase());
                    const matchSearch = searchQuery === '' || 
                      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      p.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      p.origin.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchPrice = p.priceMAD <= priceRange;
                    const matchFav = !showOnlyFavorites || favorites.includes(p.id);
                    return matchCat && matchMat && matchSearch && matchPrice && matchFav;
                  }).length === 0 ? (
                    <div className="text-center py-20 bg-[#FAF9F5] rounded-xl border border-[#E9E4DC] p-8">
                      <p className="text-sm text-[#8F877C]">{text.noProducts}</p>
                      <button
                        onClick={() => {
                          setFilterCategory('All');
                          setSearchQuery('');
                          setPriceRange(15000);
                          setFilterMaterial('All');
                          setShowOnlyFavorites(false);
                        }}
                        className="mt-4 bg-[#8E4432] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-lg shadow cursor-pointer"
                      >
                        {text.resetAll}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {products.filter(p => {
                        const matchCat = filterCategory === 'All' || p.category === filterCategory;
                        const matchMat = filterMaterial === 'All' || p.material.toLowerCase().includes(filterMaterial.toLowerCase());
                        const matchSearch = searchQuery === '' || 
                          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.origin.toLowerCase().includes(searchQuery.toLowerCase());
                        const matchPrice = p.priceMAD <= priceRange;
                        const matchFav = !showOnlyFavorites || favorites.includes(p.id);
                        return matchCat && matchMat && matchSearch && matchPrice && matchFav;
                      }).map(product => (
                        <RugCard
                          key={product.id}
                          product={product}
                          lang={currentLang}
                          currency={currentCurrency}
                          onViewDetails={(slug) => navigateTo('pdp', slug)}
                          onAddToCart={addToCart}
                          isFavorite={favorites.includes(product.id)}
                          onToggleFavorite={handleToggleFavorite}
                        />
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* VIEW: COOPERATIVES SHOWCASE */}
          {currentView === 'cooperatives' && (
            <motion.div
              key="cooperatives-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left"
            >
              <div className="max-w-3xl mb-12 space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E4432]">
                  {currentLang === 'gr' ? 'ΑΥΘΕΝΤΙΚΗ ΧΕΙΡΟΤΕΧΝΙΑ ΤΟΥ ΣΙΡΟΥΑ' : 'ARTISANAT DU SUD-EST MAROCAIN'}
                </span>
                <h1 className="font-serif text-3.5xl font-semibold text-[#2D2A26] tracking-tight">
                  {currentLang === 'gr' ? 'Οι Συνεταιρισμοί & οι Θρυλικές Υφάντρες μας' : currentLang === 'fr' ? 'Nos Coopératives & Artisanes de Légende' : 'Our Cooperatives & Legendary Weavers'}
                </h1>
                <p className="text-sm text-[#5C564E] leading-relaxed">
                  {currentLang === 'gr' 
                    ? 'Κάθε κομμάτι Siroua Rugs είναι χειροποίητο σε απομονωμένα εργαστήρια του βουνού. Συνεργαζόμαστε απευθείας με αυτοδιαχειριζόμενους συνεταιρισμούς.'
                    : currentLang === 'fr'
                    ? 'Chaque pièce de Siroua Rugs est tissée à la main dans des ateliers de montagne isolés. Nous travaillons main dans la main avec des coopératives autogérées.'
                    : 'Each Siroua Rug is woven by hand in isolated mountain workshops. We partner directly with self-managed cooperatives.'}
                </p>
              </div>

              {/* Cooperatives Display */}
              <div className="space-y-16">
                {Object.values(COOPERATIVES).map((coop, index) => (
                  <div key={coop.id} className="bg-[#FAF9F5] border border-[#E9E4DC] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    {/* Coop Visual Image */}
                    <div className={`lg:col-span-5 relative rounded-xl overflow-hidden aspect-video lg:aspect-[4/5] bg-gray-200 border border-[#C6BEB5] ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                      <img
                        src={coop.logoUrl}
                        alt={coop.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
                        <div className="text-white">
                          <p className="text-[10px] uppercase tracking-widest font-bold text-[#E9C46A]">{coop.location}</p>
                          <p className="font-serif text-lg font-bold">{coop.name}</p>
                        </div>
                      </div>
                    </div>

                    {/* Coop Narrative & Stats */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="space-y-2">
                        <span className="text-xs font-mono font-semibold text-[#8E4432] uppercase bg-[#8E4432]/10 px-2.5 py-1 rounded-full">
                          {currentLang === 'gr' ? `Έτος Ίδρυσης ${coop.foundingYear}` : `Création en ${coop.foundingYear}`}
                        </span>
                        <h2 className="font-serif text-2xl font-bold text-[#2D2A26]">{coop.name}</h2>
                        <p className="text-xs text-[#8F877C] font-semibold flex items-center gap-1">
                          🛡️ {currentLang === 'gr' ? 'Πιστοποίηση από:' : 'Certifié par :'} {coop.certifiedBy}
                        </p>
                      </div>

                      <p className="text-sm text-[#5C564E] leading-relaxed">
                        {currentLang === 'fr' ? coop.description : coop.descriptionEn}
                      </p>

                      {/* Associated Weavers Section inside the Cooperative card */}
                      <div className="pt-6 border-t border-[#EAE6DF] space-y-4">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-[#2D2A26]">
                          {currentLang === 'gr' ? 'Πορτρέτα Υφαντριών του Συνεταιρισμού:' : 'Portraits de tisseuses de la coopérative :'}
                        </h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {Object.values(WEAVERS).filter(w => w.region.includes('Taznakht') && coop.id.includes('elbaraka') || w.region.includes('Siroua') && coop.id.includes('tithar')).map(weaver => (
                            <div key={weaver.id} className="bg-white border border-[#E9E4DC] p-4 rounded-xl flex gap-3.5 items-center">
                              <img
                                src={weaver.portraitUrl}
                                alt={weaver.name}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-full object-cover border border-[#8E4432] shrink-0"
                              />
                              <div className="text-left">
                                <h5 className="font-bold text-xs text-[#2D2A26]">{weaver.name}</h5>
                                <p className="text-[10px] text-[#8F877C]">{weaver.age} {currentLang === 'gr' ? 'ετών' : 'ans'} • {weaver.village}</p>
                                <button
                                  onClick={() => {
                                    setFilterCategory('All');
                                    setSearchQuery(weaver.name.split(' ')[0]);
                                    navigateTo('collection');
                                  }}
                                  className="text-[9px] text-[#8E4432] font-semibold hover:underline flex items-center gap-0.5 mt-0.5 cursor-pointer"
                                >
                                  {currentLang === 'gr' ? 'Δείτε τα έργα της' : 'Voir ses créations'} <ArrowRight className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: MAKE YOURS (CUSTOM ORDER ENGINE) */}
          {currentView === 'make-yours' && (
            <motion.div
              key="make-yours-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left"
            >
              <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E4432] bg-[#8E4432]/10 px-3.5 py-1 rounded-full">
                  {currentLang === 'gr' ? 'ΣΧΕΔΙΑΣΤΕ ΤΟ ΔΙΚΟ ΣΑΣ' : 'ARTISANAT DU SIROUA SUR-MESURE'}
                </span>
                <h1 className="font-serif text-3xl sm:text-4.5xl font-semibold text-[#2D2A26] tracking-tight">
                  {text.customTitle}
                </h1>
                <p className="text-xs sm:text-sm text-[#5C564E] leading-relaxed">
                  {text.customSub}
                </p>
              </div>

              {customSubmitted ? (
                <div className="max-w-xl mx-auto bg-white border border-[#E9E4DC] p-8 rounded-2xl text-center space-y-5 shadow-lg">
                  <div className="w-14 h-14 bg-[#D1FAE5] text-[#065F46] rounded-full flex items-center justify-center mx-auto text-2xl">✓</div>
                  <h2 className="font-serif text-2xl font-bold text-[#2D2A26]">{text.orderSuccess}</h2>
                  <p className="text-sm text-[#5C564E] leading-relaxed">
                    {text.orderSuccessDesc}
                  </p>
                  
                  <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-5 rounded-xl text-left text-xs text-[#5C564E] space-y-2">
                    <p className="font-bold text-[#2D2A26] uppercase tracking-wide">📐 Custom Specifications :</p>
                    <p><strong>Style:</strong> {customStyle}</p>
                    <p><strong>Dimensions:</strong> {customWidth}m × {customLength}m ({customWidth * customLength} m²)</p>
                    <p><strong>Wool Quality:</strong> {customMaterial}</p>
                    <p><strong>Organic Pigments:</strong> {customDyes.join(', ')}</p>
                    <p className="text-[#8E4432] font-serif font-bold text-sm border-t border-[#EAE6DF] pt-2 mt-1">
                      {text.estPrice}: {convertPrice(calculateCustomPrice())}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setCustomSubmitted(false);
                      navigateTo('home');
                    }}
                    className="w-full bg-[#2D2A26] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#8E4432] transition-all cursor-pointer"
                  >
                    {currentLang === 'gr' ? 'Επιστροφή στην Αρχική' : 'Retourner à l\'accueil'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Customization Controls Form (Col 7) */}
                  <div className="lg:col-span-7 bg-[#FAF9F5] border border-[#E9E4DC] rounded-2xl p-6 sm:p-8 space-y-8">
                    
                    {/* Style choice */}
                    <div className="space-y-3">
                      <h3 className="text-xs uppercase font-bold text-[#2D2A26] tracking-wider flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#8E4432]" />
                        {text.styleSel}
                      </h3>
                      <div className="grid grid-cols-3 gap-3">
                        {['Taznakht', 'Zanafi', 'Kilim'].map(style => (
                          <button
                            key={style}
                            onClick={() => setCustomStyle(style)}
                            className={`p-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                              customStyle === style
                                ? 'bg-[#8E4432] text-white border-[#8E4432] shadow-sm'
                                : 'bg-white text-[#5C564E] border-[#E1DCD4] hover:border-[#8E4432]/40'
                            }`}
                          >
                            {style === 'Kilim' ? 'Siroua Kilim' : `Tapis ${style}`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Dimensions sliders */}
                    <div className="space-y-4">
                      <h3 className="text-xs uppercase font-bold text-[#2D2A26] tracking-wider flex items-center gap-2">
                        <Scissors className="w-4 h-4 text-[#8E4432]" />
                        {text.dimSel}
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Width */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>{text.widthLabel}</span>
                            <span className="text-[#8E4432] font-mono">
                              {customWidth} m ({Math.round(customWidth * 39.37)} in / {(customWidth * 3.28084).toFixed(1)} ft)
                            </span>
                          </div>
                          <input
                            type="range"
                            min="1.0"
                            max="4.0"
                            step="0.5"
                            value={customWidth}
                            onChange={(e) => setCustomWidth(Number(e.target.value))}
                            className="w-full accent-[#8E4432] h-1.5 bg-[#EAE6DF] rounded-lg appearance-none cursor-pointer"
                          />
                        </div>

                        {/* Length */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>{text.lengthLabel}</span>
                            <span className="text-[#8E4432] font-mono">
                              {customLength} m ({Math.round(customLength * 39.37)} in / {(customLength * 3.28084).toFixed(1)} ft)
                            </span>
                          </div>
                          <input
                            type="range"
                            min="1.5"
                            max="6.0"
                            step="0.5"
                            value={customLength}
                            onChange={(e) => setCustomLength(Number(e.target.value))}
                            className="w-full accent-[#8E4432] h-1.5 bg-[#EAE6DF] rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Materials selection */}
                    <div className="space-y-3">
                      <h3 className="text-xs uppercase font-bold text-[#2D2A26] tracking-wider flex items-center gap-2">
                        <Hammer className="w-4 h-4 text-[#8E4432]" />
                        {text.matSel}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          { id: 'Siroua Wool', label: '100% Raw Siroua Wool', labelFr: 'Laine Mérinos du Siroua' },
                          { id: 'Premium Spun', label: 'Premium Spun & Carded', labelFr: 'Laine Filée main d\'Exception' }
                        ].map(mat => (
                          <button
                            key={mat.id}
                            onClick={() => setCustomMaterial(mat.id)}
                            className={`p-3 text-left text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                              customMaterial === mat.id
                                ? 'bg-[#8E4432] text-white border-[#8E4432] shadow-sm'
                                : 'bg-white text-[#5C564E] border-[#E1DCD4] hover:border-[#8E4432]/40'
                            }`}
                          >
                            {currentLang === 'fr' ? mat.labelFr : mat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Organic Dyes selection */}
                    <div className="space-y-3">
                      <h3 className="text-xs uppercase font-bold text-[#2D2A26] tracking-wider flex items-center gap-2">
                        <Flame className="w-4 h-4 text-[#8E4432]" />
                        {text.dyeSel}
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { id: 'Saffron Yellow', name: 'Saffron Yellow', nameFr: 'Jaune Safran' },
                          { id: 'Madder Red', name: 'Madder Red', nameFr: 'Rouge Garance' },
                          { id: 'Indigo Blue', name: 'Indigo Blue', nameFr: 'Bleu Indigo' },
                          { id: 'Pomegranate Yellow', name: 'Pomegranate Yellow', nameFr: 'Pelures de Grenade' }
                        ].map(dye => {
                          const isSelected = customDyes.includes(dye.id);
                          return (
                            <button
                              key={dye.id}
                              onClick={() => {
                                setCustomDyes(prev => 
                                  prev.includes(dye.id) 
                                    ? prev.filter(d => d !== dye.id)
                                    : [...prev, dye.id]
                                );
                              }}
                              className={`p-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#8E4432] text-white border-[#8E4432] shadow-sm'
                                  : 'bg-white text-[#5C564E] border-[#E1DCD4] hover:border-[#8E4432]/40'
                              }`}
                            >
                              {currentLang === 'fr' ? dye.nameFr : dye.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Real-time Custom Pricing Display Board (Col 5) */}
                  <div className="lg:col-span-5 bg-white border border-[#DCD6CC] rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-sm">
                    <div className="space-y-4">
                      <div className="border-b border-[#EAE6DF] pb-4 text-center sm:text-left">
                        <span className="text-[10px] font-bold text-[#8E4432] uppercase tracking-[0.15em] bg-[#8E4432]/10 px-2.5 py-1 rounded-full inline-block mb-2">
                          {currentLang === 'gr' ? 'ΕΚΤΙΜΗΣΗ ΚΟΣΤΟΥΣ' : 'PRIX CONSTRUCTEUR'}
                        </span>
                        <h4 className="font-serif text-2xl font-bold text-[#2D2A26]">{text.estPrice}</h4>
                        <p className="text-2xl sm:text-3.5xl font-serif font-bold text-[#8E4432] mt-2">
                          {convertPrice(calculateCustomPrice())}
                        </p>
                      </div>

                      <div className="space-y-3.5 text-xs text-[#5C564E]">
                        <div className="flex justify-between">
                          <span>{currentLang === 'fr' ? 'Superficie Totale' : 'Total Area'}</span>
                          <span className="font-bold text-[#2D2A26]">
                            {customWidth * customLength} m² ({(customWidth * customLength * 10.7639).toFixed(1)} ft²)
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>{currentLang === 'fr' ? 'Temps estimé de tissage' : 'Estimated weaving time'}</span>
                          <span className="font-bold text-[#2D2A26]">{Math.round((customWidth * customLength) * 12)} {currentLang === 'fr' ? 'jours' : 'days'}</span>
                        </div>
                        <div className="flex justify-between items-center text-emerald-700 font-bold">
                          <span className="flex items-center gap-1">
                            <Truck className="w-3.5 h-3.5" />
                            {currentLang === 'fr' ? 'Livraison DHL incluse' : 'DHL Worldwide Delivery'}
                          </span>
                          <span>{currentLang === 'fr' ? 'GRATUITE' : 'FREE'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-6 border-t border-[#EAE6DF]">
                      <button
                        onClick={() => setCustomSubmitted(true)}
                        className="w-full bg-[#8E4432] text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#733526] transition-all shadow-md active:translate-y-px cursor-pointer"
                      >
                        {text.subOrder}
                      </button>
                      <p className="text-[10px] text-[#8F877C] text-center leading-relaxed">
                        * {currentLang === 'fr' 
                          ? 'La fabrication sur-mesure soutient directement les tisseuses en leur versant 100% de la valeur nette.' 
                          : 'Custom craft orders pay weavers directly with zero platform deductions.'}
                      </p>
                    </div>

                  </div>

                </div>
              )}

            </motion.div>
          )}

          {/* VIEW: BLOG (COOPERATIVE WEAVING DIARY) */}
          {currentView === 'blog' && (
            <motion.div
              key="blog-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left"
            >
              
              {activeArticleId ? (
                // Full screen blog article viewer
                (() => {
                  const art = blogArticles.find(a => a.id === activeArticleId)!;
                  return (
                    <motion.article
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="max-w-3xl mx-auto space-y-8 bg-white border border-[#E9E4DC] p-6 sm:p-12 rounded-2xl shadow-sm"
                    >
                      <button
                        onClick={() => setActiveArticleId(null)}
                        className="text-xs font-bold text-[#8E4432] uppercase tracking-widest flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        ← {text.backToDiary}
                      </button>

                      <div className="space-y-4">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#8E4432] bg-[#8E4432]/10 px-3.5 py-1 rounded-full">
                          {art.category}
                        </span>
                        <h1 className="font-serif text-2.5xl sm:text-4xl font-semibold text-[#2D2A26] leading-tight tracking-tight">
                          {currentLang === 'gr' ? art.titleGr : currentLang === 'fr' ? art.titleFr : art.title}
                        </h1>

                        <div className="flex items-center gap-4 text-xs text-[#8F877C] border-b border-[#EAE6DF] pb-5">
                          <span className="font-bold text-[#2D2A26]">{art.author}</span>
                          <span>•</span>
                          <span>{art.date}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {art.readTime} {text.mins}
                          </span>
                        </div>
                      </div>

                      <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#D6CFC7]">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="text-sm sm:text-base text-[#5C564E] leading-relaxed whitespace-pre-line space-y-4 font-serif">
                        {currentLang === 'gr' ? art.contentGr : currentLang === 'fr' ? art.contentFr : art.content}
                      </div>

                    </motion.article>
                  );
                })()
              ) : (
                // Article listing grid view
                <div className="space-y-10">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E4432] bg-[#8E4432]/10 px-3.5 py-1 rounded-full">
                      {currentLang === 'gr' ? 'DAS SIROUA TAGEBUCH' : 'LE JOURNAL DE SIROUA RUGS'}
                    </span>
                    <h1 className="font-serif text-3.5xl font-semibold text-[#2D2A26] tracking-tight">
                      {text.blogTitle}
                    </h1>
                    <p className="text-xs sm:text-sm text-[#5C564E]">
                      {text.blogSub}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {blogArticles.map(art => (
                      <div key={art.id} className="bg-white border border-[#E9E4DC] rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                        <div>
                          <div className="aspect-video w-full relative">
                            <img
                              src={art.image}
                              alt={art.title}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute bottom-3 left-3 bg-[#8E4432] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm">
                              {art.category}
                            </span>
                          </div>

                          <div className="p-6 space-y-3">
                            <div className="flex items-center gap-3 text-[10px] text-[#8F877C] font-semibold uppercase tracking-wider">
                              <span>{art.date}</span>
                              <span>•</span>
                              <span>{art.readTime} {text.mins}</span>
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#2D2A26] leading-tight hover:text-[#8E4432] transition-colors">
                              {currentLang === 'gr' ? art.titleGr : currentLang === 'fr' ? art.titleFr : art.title}
                            </h3>
                            <p className="text-xs text-[#5C564E] leading-relaxed">
                              {currentLang === 'gr' ? art.excerptGr : currentLang === 'fr' ? art.excerptFr : art.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 pb-6 pt-2">
                          <button
                            onClick={() => setActiveArticleId(art.id)}
                            className="text-xs font-bold text-[#8E4432] uppercase tracking-widest flex items-center gap-1 hover:text-black transition-colors cursor-pointer"
                          >
                            {text.readMore} <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </motion.div>
          )}

          {/* VIEW: CART & CHECKOUT STEPS */}
          {currentView === 'cart' && (
            <motion.div
              key="cart-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left"
            >
              <div className="text-left mb-8 pb-4 border-b border-[#DCD6CC]">
                <h1 className="font-serif text-3xl font-semibold text-[#2D2A26] tracking-tight">
                  {currentLang === 'fr' ? 'Votre Panier d\'Acquisition' : currentLang === 'gr' ? 'Το Καλάθι Αγορών Σας' : 'Your Acquisition Cart'}
                </h1>
              </div>

              {/* STEP: COMPLETE ORDER SUCCESS */}
              {checkoutStep === 'complete' ? (
                <div className="max-w-xl mx-auto bg-white border border-[#E9E4DC] p-8 rounded-2xl text-center space-y-5 shadow-lg">
                  <div className="w-14 h-14 bg-[#D1FAE5] text-[#065F46] rounded-full flex items-center justify-center mx-auto text-2xl">✓</div>
                  <h2 className="font-serif text-2xl font-bold text-[#2D2A26]">
                    {currentLang === 'gr' ? 'Συγχαρητήρια για την αγορά σας !' : currentLang === 'fr' ? 'Félicitations pour votre acquisition !' : 'Congratulations on your acquisition!'}
                  </h2>
                  <p className="text-sm text-[#5C564E] leading-relaxed">
                    {currentLang === 'gr'
                      ? 'Η παραγγελία σας καταχωρήθηκε. Ετοιμάζουμε την αποστολή απευθείας από την Καζαμπλάνκα με DHL Express.'
                      : currentLang === 'fr'
                      ? "Votre commande d'œuvre unique a été enregistrée. Nous préparons l'expédition directement depuis notre showroom de Casablanca avec DHL Express. Vous recevrez par email votre numéro de suivi DHL et le duplicata de votre certificat d'authenticité de l'État marocain sous 24h."
                      : 'Your unique masterpiece order has been recorded. We are preparing express shipment directly from our Casablanca showroom with DHL Express.'}
                  </p>
                  
                  <div className="bg-[#FAF9F5] border border-[#E9E4DC] p-4 rounded-xl text-left text-xs text-[#5C564E] space-y-1.5">
                    <p className="font-bold text-[#2D2A26] uppercase tracking-wide">📦 {currentLang === 'gr' ? 'Λεπτομέρειες Αποστολής :' : 'Détails d\'expédition :'}</p>
                    <p><strong>{currentLang === 'gr' ? 'Παραλήπτης:' : 'Destinataire :'}</strong> {checkoutName}</p>
                    <p><strong>{currentLang === 'gr' ? 'Διεύθυνση:' : 'Adresse de livraison :'}</strong> {checkoutAddress}</p>
                    <p><strong>{currentLang === 'gr' ? 'Τηλέφωνο:' : 'Contact :'}</strong> {checkoutPhone}</p>
                    <p className="text-[#8E4432] font-semibold mt-1">✓ 100% of this sale proceeds are directly routed to the rural cooperative.</p>
                  </div>

                  <button
                    onClick={() => {
                      clearCart();
                      navigateTo('home');
                    }}
                    className="w-full bg-[#2D2A26] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#8E4432] transition-all cursor-pointer"
                  >
                    {currentLang === 'gr' ? 'Επιστροφή στην Αρχική' : 'Retourner à l\'accueil'}
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-20 bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-8 max-w-xl mx-auto">
                  <ShoppingBag className="w-12 h-12 text-[#8F877C] mx-auto mb-4" />
                  <p className="text-sm text-[#8F877C]">{currentLang === 'gr' ? 'Το καλάθι σας είναι άδειο.' : 'Votre panier est actuellement vide.'}</p>
                  <button
                    onClick={() => navigateTo('collection')}
                    className="mt-6 bg-[#8E4432] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg shadow cursor-pointer"
                  >
                    {currentLang === 'gr' ? 'Εξερευνήστε τη συλλογή' : 'Explorer la collection'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Cart Items list (Col span 7) */}
                  <div className="lg:col-span-7 space-y-4">
                    {cart.map(item => (
                      <div key={item.product.id} className="bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-4 flex gap-4.5 relative shadow-sm items-center">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          referrerPolicy="no-referrer"
                          className="w-20 sm:w-28 aspect-[4/3] rounded-lg object-cover bg-gray-200 border border-[#C6BEB5]"
                        />
                        <div className="flex-grow text-left">
                          <span className="text-[9px] uppercase tracking-wider text-[#8E4432] font-semibold">{item.product.category}</span>
                          <h4 className="font-serif text-sm sm:text-base font-bold text-[#2D2A26]">
                            {currentLang === 'fr' ? item.product.title : currentLang === 'gr' ? item.product.titleEn : item.product.titleEn}
                          </h4>
                          <p className="text-xs text-[#8F877C] mt-0.5">{currentLang === 'fr' ? 'Tissé par' : 'Woven by'} {item.product.weaver.name}</p>
                          <p className="text-xs text-[#8F877C] mt-0.5">{currentLang === 'fr' ? 'Dimensions' : 'Size'} : {item.product.dimensions}</p>
                          
                          <div className="text-[#8E4432] font-serif font-bold text-sm sm:text-base mt-2">
                            {convertPrice(item.product.priceMAD)}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col items-end gap-4 shrink-0">
                          <button
                            id={`remove-cart-item-${item.product.id}`}
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1.5 rounded-full text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                            aria-label="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shrink-0">
                            {currentLang === 'gr' ? 'Μοναδικό κομμάτι' : 'Pièce unique'}
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="pt-2 text-right">
                      <button
                        onClick={clearCart}
                        className="text-xs text-[#8F877C] font-semibold hover:text-red-700 hover:underline cursor-pointer"
                      >
                        {currentLang === 'gr' ? 'Άδειασμα καλαθιού' : 'Vider tout le panier'}
                      </button>
                    </div>
                  </div>

                  {/* Order Summary & Delivery Form (Col span 5) */}
                  <div className="lg:col-span-5 bg-[#FAF9F5] border border-[#DCD6CC] rounded-xl p-5 sm:p-6 space-y-6">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#2D2A26] border-b border-[#EAE6DF] pb-2">
                        {checkoutStep === 'cart' ? 'Delivery details' : 'Simulated Checkout'}
                      </h3>
                    </div>

                    <div className="space-y-3.5 text-xs text-[#5C564E]">
                      <div className="flex justify-between font-semibold text-sm text-[#2D2A26]">
                        <span>{currentLang === 'fr' ? 'Tapis de collection' : 'Collection Rugs'}</span>
                        <span>{getCartTotal()}</span>
                      </div>
                      <div className="flex justify-between items-center text-emerald-700 font-bold">
                        <span className="flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5" />
                          DHL Worldwide Express
                        </span>
                        <span>{currentLang === 'gr' ? 'ΔΩΡΕΑΝ' : 'FREE'}</span>
                      </div>
                      <div className="flex justify-between items-center text-[#8E4432] font-semibold border-t border-b border-[#EAE6DF] py-2.5 text-xs">
                        <span>Direct Weaver fair income</span>
                        <span className="font-bold">100% guaranteed</span>
                      </div>
                      <div className="flex justify-between font-bold text-[#8E4432] text-base pt-1">
                        <span>Total</span>
                        <span className="font-serif">{getCartTotal()}</span>
                      </div>
                    </div>

                    {/* Shipping Address form */}
                    {checkoutStep === 'cart' && (
                      <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-[#EAE6DF]">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#2D2A26]">Coordonnées de l'Acquéreur :</h4>
                        
                        <div>
                          <label className="block text-[10px] font-bold text-[#5C564E] uppercase tracking-wider mb-1">Nom complet</label>
                          <input
                            type="text"
                            required
                            value={checkoutName}
                            onChange={(e) => setCheckoutName(e.target.value)}
                            placeholder="Marie Laroche"
                            className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-[#5C564E] uppercase tracking-wider mb-1">Email de contact</label>
                          <input
                            type="email"
                            required
                            value={checkoutEmail}
                            onChange={(e) => setCheckoutEmail(e.target.value)}
                            placeholder="marie.laroche@example.com"
                            className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-[#5C564E] uppercase tracking-wider mb-1">Adresse complète de livraison</label>
                          <textarea
                            required
                            rows={3}
                            value={checkoutAddress}
                            onChange={(e) => setCheckoutAddress(e.target.value)}
                            placeholder="12 Avenue des Champs-Élysées, 75008 Paris, France"
                            className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-[#5C564E] uppercase tracking-wider mb-1">Téléphone mobile (requis par DHL)</label>
                          <input
                            type="tel"
                            required
                            value={checkoutPhone}
                            onChange={(e) => setCheckoutPhone(e.target.value)}
                            placeholder="+33 6 12 34 56 78"
                            className="w-full bg-white border border-[#E1DCD4] rounded-lg p-2.5 text-xs text-[#2D2A26] focus:outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-[#8E4432] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#733526] transition-all shadow-md mt-2 cursor-pointer"
                        >
                          Valider et simuler le paiement
                        </button>
                      </form>
                    )}
                  </div>

                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Local SEO contact Map and Footer */}
      <LocalSeoFooter
        lang={currentLang}
        onNavigate={navigateTo}
      />

      {/* Persistent Floating WhatsApp Support Button */}
      <a
        id="whatsapp-floating-button"
        href={`https://wa.me/212600000000?text=${encodeURIComponent(
          currentLang === 'fr' 
            ? "Bonjour! Je souhaite concevoir ou commander un tapis berbère authentique de Siroua." 
            : currentLang === 'gr'
              ? "Hallo! Ich bin daran interessiert, einen authentischen Berberteppich von Siroua zu gestalten oder zu kaufen."
              : "Hello! I am interested in designing or purchasing an authentic Siroua Berber rug."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-[#25D366]/20 font-bold text-xs tracking-wider uppercase group"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>

    </div>
  );
}
