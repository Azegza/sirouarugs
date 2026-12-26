/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { RugProduct } from '../types';
import RugCard from './RugCard';
import { Sparkles, Users, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Mountain, Flower, BookOpen, Eye, Hammer, Layers, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MarketplaceHomeProps {
  products: RugProduct[];
  lang: 'en' | 'fr' | 'gr';
  currency: 'MAD' | 'EUR' | 'USD';
  onNavigate: (view: string, categoryFilter?: string) => void;
  onAddToCart: (product: RugProduct) => void;
  onViewProduct: (slug: string) => void;
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
}

export default function MarketplaceHome({
  products,
  lang,
  currency,
  onNavigate,
  onAddToCart,
  onViewProduct,
  favorites,
  onToggleFavorite
}: MarketplaceHomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [ancestralTab, setAncestralTab] = useState<'tribes' | 'story' | 'symbols' | 'fabrication'>('tribes');
  const [storyStep, setStoryStep] = useState(0);
  const [selectedSymbolId, setSelectedSymbolId] = useState<string | null>(null);
  const [activeProcessId, setActiveProcessId] = useState<number>(0);

  const symbols = [
    {
      id: 'losange',
      name: "Le Losange (L'Œil)",
      nameEn: 'The Diamond (The Eye)',
      nameGr: 'Die Raute (Das Auge)',
      meaning: "Le symbole le plus emblématique de l'art berbère. Il représente l'œil protecteur contre le mauvais œil, ainsi que la fertilité, la maternité et le foyer chaleureux.",
      meaningEn: 'The most iconic Berber symbol. It represents the protective eye against the evil eye, as well as fertility, motherhood, and a warm, sheltering home.',
      meaningGr: 'Das symbolträchtigste Element der Berberkunst. Es repräsentiert das schützende Auge gegen den bösen Blick sowie Fruchtbarkeit, Mutterschaft und ein warmes, behütetes Zuhause.',
      visual: 'losange'
    },
    {
      id: 'zigzag',
      name: "Le Chevron & Zigzag (L'Eau)",
      nameEn: 'The Chevron & Zigzag (Water)',
      nameGr: 'Zickzack & Sparren (Das Wasser)',
      meaning: "Symbolise l'eau qui s'écoule, les rivières nourricières et la fluidité de la vie. C'est un hommage à la fertilité de la terre et à l'abondance des récoltes.",
      meaningEn: 'Symbolizes flowing water, life-giving rivers, and the fluidity of existence. It is a tribute to the fertility of the earth and the abundance of harvests.',
      meaningGr: 'Symbolisiert fließendes Wasser, lebenspendende Flüsse und den Fluss des Daseins. Es ist eine Hommage an die Fruchtbarkeit der Erde und den Reichtum der Ernten.',
      visual: 'zigzag'
    },
    {
      id: 'crochet',
      name: "La Clef & Le Crochet (L'Ancre)",
      nameEn: 'The Key & Hook (The Anchor)',
      nameGr: 'Der Schlüssel & Haken (Die Verankerung)',
      meaning: "Représente le crochet qui capture la chance ou la clef qui ouvre les portes du bonheur. C'est aussi le symbole de la stabilité et de l'hospitalité berbère.",
      meaningEn: 'Represents the hook that captures good fortune or the key that opens the doors of happiness. It is also a symbol of stability and Berber hospitality.',
      meaningGr: 'Repräsentiert den Haken, der das Glück fängt, oder den Schlüssel, der die Tore zur Freude öffnet. Es ist auch ein Symbol für Stabilität und die Gastfreundschaft der Berber.',
      visual: 'crochet'
    },
    {
      id: 'arbre',
      name: "L'Arbre de Vie (La Famille)",
      nameEn: 'The Tree of Life (Family)',
      nameGr: 'Der Lebensbaum (Die Familie)',
      meaning: "Évoque le parcours de l'être humain sur Terre, l'enracinement dans les valeurs ancestrales de la tribu et l'élévation spirituelle vers le ciel.",
      meaningEn: 'Evokes the human journey on Earth, rooting in the ancestral values of the tribe, and spiritual elevation towards the sky.',
      meaningGr: 'Erinnert an den Weg des Menschen auf der Erde, die Verwurzelung in den traditionellen Werten des Stammes und die spirituelle Erhebung zum Himmel.',
      visual: 'arbre'
    },
    {
      id: 'peigne',
      name: 'Le Peigne de Tisseuse',
      nameEn: "The Weaver's Comb",
      nameGr: 'Der Webe-Kamm',
      meaning: "Représente l'outil de tissage indispensable. Il symbolise le travail soigné, l'équilibre de la vie, la rigueur et l'expression créative féminine.",
      meaningEn: 'Represents the essential weaving tool. It symbolizes fine craftsmanship, life balance, rigor, and creative feminine expression.',
      meaningGr: 'Repräsentiert das unverzichtbare Werkzeug des Webens. Er symbolisiert feine Handwerkskunst, die Lebensbalance, Präzision und den weiblichen kreativen Ausdruck.',
      visual: 'peigne'
    },
    {
      id: 'grenouille',
      name: 'La Grenouille (La Métamorphose)',
      nameEn: 'The Frog (Metamorphosis)',
      nameGr: 'Der Frosch (Die Metamorphose)',
      meaning: "Associée à la pluie, à l'eau et au renouveau. Elle symbolise la métamorphose positive, la régénération de l'âme et la croissance saine.",
      meaningEn: 'Associated with rain, water, and renewal. It symbolises positive metamorphosis, spiritual regeneration, and healthy growth.',
      meaningGr: 'Verbunden mit Regen, Wasser und Erneuerung. Er symbolisiert positive Veränderung, die Regeneration der Seele und gesundes Wachstum.',
      visual: 'grenouille'
    }
  ];

  const storySteps = [
    {
      title: '1. Le Sacre de la Toison',
      titleEn: '1. The Sacred Fleece',
      titleGr: '1. Das heilige Vlies',
      subtitle: 'La Laine fine de Siroua mountains',
      subtitleEn: 'The fine wool of Siroua mountains',
      subtitleGr: 'Die feine Wolle des Siroua mountains',
      description: "Tout commence sur les plateaux volcaniques des Siroua mountains à 2500m d'altitude. Les moutons de race mérinos y développent une laine ultra-longue et résistante, réputée pour sa brillance soyeuse unique au monde.",
      descriptionEn: 'Everything starts on the volcanic high plateaus of Siroua mountains at 2500m altitude. Sourced from the local merino sheep, this wool is exceptionally long and resilient, famed for its unique silky sheen.',
      descriptionGr: 'Alles beginnt auf den vulkanischen Hochebenen der Siroua mountains auf 2500m Höhe. Die dort heimischen Merinoschafe entwickeln eine besonders lange und widerstandsfähige Wolle, die für ihren seidigen Glanz weltberühmt ist.',
      image: '/siroua_wool_rug_1.png'
    },
    {
      title: '2. Le Souffle du Filage',
      titleEn: '2. The Breath of Spinning',
      titleGr: '2. Der Hauch des Spinnens',
      subtitle: 'La tradition orale des quenouilles',
      subtitleEn: 'The oral tradition of distaffs',
      subtitleGr: 'Die mündliche Tradition der Spinnrocken',
      description: "Après la tonte printanière, la laine est lavée dans l'eau fraîche des torrents. Puis, les fileuses expertes de la coopérative transforment les flocons en fils robustes en utilisant des quenouilles traditionnelles, tout en chantant des poèmes tamazight.",
      descriptionEn: 'After spring shearing, the wool is thoroughly washed in cold mountain streams. Expert spinners then transform the fluffy wool into sturdy yarn using traditional distaffs while reciting Tamazight poetry.',
      descriptionGr: 'Nach der Frühjahrsschur wird die Wolle im kalten Bergquellwasser gewaschen. Erfahrene Spinnerinnen der Kooperative verwandeln das Vlies mit traditionellen Spindeln in robuste Fäden, während sie Tamazight-Gedichte singen.',
      image: '/siroua_wool_rug_2.png'
    },
    {
      title: '3. Le Secret des Plantes',
      titleEn: '3. Secrets of the Plants',
      titleGr: '3. Das Geheimnis der Pflanzen',
      subtitle: 'Infusions organiques millénaires',
      subtitleEn: 'Millenary organic alchemy',
      subtitleGr: 'Jahrtausendealte organische Alchemie',
      description: "Pas une once de colorant chimique. La laine est plongée dans de grands chaudrons fumants où infusent les herbes locales : racine de garance broyée (rouges vibrants), feuilles d'indigo fermentées (bleu ciel profond), pelures de grenade (jaunes ensoleillés) et véritable safran.",
      descriptionEn: 'Not a single drop of chemical dye. Yarn is bathed in large steaming copper cauldrons with local organic flora: crushed wild madder root (vibrant reds), fermented indigo leaves (deep celestial blues), pomegranate peels (warm yellows), and real mountain saffron.',
      descriptionGr: 'Keine Spur von chemischen Farbstoffen. Die Wolle wird in dampfenden Kupferkesseln gekocht, in denen lokale Kräuter ziehen: Krappwurzel (für kräftiges Rot), fermentierter Indigo (für tiefes Himmelblau), Granatapfelschalen (für warmes Gelb) und echter Safran.',
      image: '/siroua_wool_rug_3.png'
    },
    {
      title: '4. Le Chant du Métier',
      titleEn: "4. The Loom's Song",
      titleGr: '4. Das Lied des Webstuhls',
      subtitle: "L'improvisation spirituelle du tissage",
      subtitleEn: 'The spiritual flow of knots',
      subtitleGr: 'Die spirituelle Improvisation des Webens',
      description: "Le métier à tisser vertical est dressé. Sans dessin pré-établi, l'artisane projette ses émotions sur la trame. Chaque rangée de nœuds serrés au peigne raconte une facette de sa vie : joies, présages, espoirs et contes berbères.",
      descriptionEn: 'The vertical wooden loom is set up. With no pre-drawn plans, the artisan projects her feelings directly onto the warp. Every row of tightly beaten knots tells an intimate part of her life story: celebrations, omens, hopes, and Berber lore.',
      descriptionGr: 'Der vertikale Webstuhl ist aufgestellt. Ohne vorgefertigte Entwürfe projiziert die Weberin ihre Gefühle direkt auf die Kettfäden. Jede Reihe handgeklopfter Knoten erzählt ein Stück ihrer Lebensgeschichte: Freuden, Hoffnungen und Legenden.',
      image: '/taznakht_weaving_hero_final.png'
    },
    {
      title: '5. La Cérémonie Finale',
      titleEn: '5. The Final Ceremony',
      titleGr: '5. Die Abschlusszeremonie',
      subtitle: "Séchage solaire et scellé d'authenticité",
      subtitleEn: 'Sun drying & official security tag',
      subtitleGr: 'Sonnentrocknung & Echtheitssiegel',
      description: "Une fois coupé du métier, le tapis est lavé plusieurs fois pour stabiliser les pigments et raviver la laine. Il sèche ensuite sous le soleil brûlant du Sud. Enfin, un inspecteur d'État coud au dos le certificat d'origine officiel de Siroua Rugs avec puce NFC.",
      descriptionEn: 'Once cut from the loom, the rug is washed multiple times to set the colors and fluff the fibers. It is then dried under the warm Southern sun. Finally, a government expert inspects the piece and sews the official Siroua Rugs tag on the back with an integrated NFC chip.',
      descriptionGr: 'Vom Webstuhl geschnitten, wird der Teppich mehrfach gewaschen, um die Pigmente zu festigen. Er trocknet dann unter der warmen Südsonne. Schließlich näht ein staatlicher Experte das offizielle Herkunftszertifikat von Siroua Rugs mit integriertem NFC-Chip auf die Rückseite.',
      image: '/taznakht_rug_floor.png'
    }
  ];

  const processes = [
    {
      title: 'Le Tissage Noué (Pile Weaving)',
      titleEn: 'The Knotted Pile Technique',
      titleGr: 'Die Knüpftechnik (Florteppich)',
      descr: "C'est la technique reine des tapis épais (Taznakht, Boujad). Des rangées de nœuds berbères en laine mérinos du Siroua sont nouées individuellement sur des fils de chaîne verticaux, puis resserrées à l'aide d'un lourd peigne en fer. Cette technique apporte une isolation thermique et un confort incomparables sous le pied.",
      descrEn: 'This is the signature technique for plush, thick carpets (Taznakht, Boujad). Individual rows of Berber knots are tied by hand onto the vertical warp threads, then firmly beaten down with a heavy iron comb. This creates extraordinary thermal insulation and luxurious underfoot comfort.',
      descrGr: 'Dies ist die charakteristische Technik für dicke, kuschelige Te Teppiche (Taznakht, Boujad). Einzelne Reihen von Berberknoten aus Siroua-Merinowolle werden von Hand auf die vertikalen Kettfäden geknüpft und mit einem schweren Eisenkamm festgeschlagen. Dies sorgt für unvergleichliche Wärmedämmung und luxuriösen Gehkomfort.',
      icon: Layers,
      stat: "Jusqu'à 100,000 nœuds/m²",
      statGr: 'Bis zu 100.000 Knoten/m²'
    },
    {
      title: 'Le Tissage à Plat (Flat-Weave / Kilim)',
      titleEn: 'The Flat-Weave (Kilim) Technique',
      titleGr: 'Die Flachgewebe-Technik (Kilim)',
      descr: "Les Kilims sont des tissages légers sans velours (sans épaisseur). Les fils de trame de couleurs différentes passent alternativement devant et derrière les fils de chaîne pour dessiner les motifs géométriques. Ces pièces sont extrêmement polyvalentes, réversibles, et ornées de broderies tribales d'une finesse extrême.",
      descrEn: 'Kilims are lightweight woven textiles without pile. Multi-colored weft threads are interwoven tightly with the warp to build sharp geometric designs. Extremely versatile and reversible, they are decorated with fine needlework and protective tribal symbols.',
      descrGr: 'Kilims sind leichte Webstoffe ohne Flor (ohne Dicke). Mehrfarbige Schussfäden werden eng mit den Kettfäden verwebt, um klare geometrische Muster zu erzeugen. Sie sind äußerst vielseitig, beidseitig verwendbar und mit feiner Stammesstickerei verziert.',
      icon: Layers,
      stat: 'Zéro velours, réversible',
      statGr: 'Florlos, beidseitig verwendbar'
    },
    {
      title: 'Le Métier Traditionnel en Bois de Cèdre',
      titleEn: 'The Traditional Cedarwood Loom',
      titleGr: 'Der traditionelle Webstuhl aus Zedernholz',
      descr: "Un cadre vertical en cèdre robuste, ancré au sol de l'atelier ou de la cour de la coopérative. Les fils de chaîne y sont tendus manuellement avec une tension parfaite. C'est l'instrument sacré sur lequel se joue la danse des mains de l'artisane, rythmée par les chants de la tribu.",
      descrEn: 'A vertical cedarwood frame anchored in the workshop floor or cooperative courtyard. Warp threads are strung by hand to achieve perfect tension. It is the sacred instrument upon which the weaver dances her fingers, timed to tribal chants.',
      descrGr: 'Ein vertikaler Rahmen aus robustem Zedernholz, der im Boden der Werkstatt oder im Innenhof der Kooperative verankert ist. Die Kettfäden werden von Hand auf perfekte Spannung gezogen. Es ist das heilige Instrument, auf dem das Fingerspiel der Weberin zu den Rhythmen der Stammesgesänge tanzt.',
      icon: Hammer,
      stat: 'Métier 100% mécanique d\'époque',
      statGr: '100% mechanischer, historischer Webstuhl'
    },
    {
      title: "L'Alchimie des Teintures Organiques",
      titleEn: 'The Alchemy of Organic Dyeing',
      titleGr: 'Die Alchemie organischer Färbung',
      descr: "Les plantes sauvages séchées sont bouillies dans des cuves de cuivre. Du sel ou de l'alun sert de mordant naturel pour fixer durablement les pigments au cœur de la fibre de laine. Les teintures mûrissent au fil des lavages et prennent une patine unique avec le temps et l'exposition à la lumière naturelle.",
      descrEn: 'Dried wild plants are cooked in large copper cauldrons. Natural salt or alum is added as a mordant to fuse the dyes deep into the wool fibers. The organic colors age gracefully over decades, developing a rich, unique patina when exposed to light.',
      descrGr: 'Getrocknete Wildpflanzen werden in großen Kupferkesseln gekocht. Natürliches Salz oder Alaun dient als Beizmittel, um die Pigmente dauerhaft in den Wollfasern zu fixieren. Die Farben reifen im Laufe der Jahrzehnte und entwickeln bei Lichteinfall eine reiche, einzigartige Patina.',
      icon: Flame,
      stat: 'Teinture 100% végétale certifiée',
      statGr: '100% zertifizierte Pflanzenfärbung'
    }
  ];

  const categories = [
    {
      id: 'all',
      name: 'Tous nos tapis',
      nameEn: 'All Masterpieces',
      nameGr: 'Alle Meisterwerke',
      slug: 'All',
      image: '/hero.jpg',
      description: 'Découvrez notre collection complète de pièces uniques.',
      descriptionEn: 'Discover our complete collection of certified unique pieces.',
      descriptionGr: 'Entdecken Sie unsere vollständige Kollektion zertifizierter, handgewebter Unikate.'
    },
    {
      id: 'taznakht',
      name: 'Tapis de Taznakht',
      nameEn: 'Taznakht Rugs',
      nameGr: 'Taznakht-Teppiche',
      slug: 'Taznakht',
      image: '/taznakht_rug_floor.png',
      description: 'Célèbres pour leur laine fine du Siroua teintée au safran et à la garance sauvage.',
      descriptionEn: 'Famous for fine Siroua wool dyed with saffron and wild madder.',
      descriptionGr: 'Berühmt für feine Siroua-Wolle, die mit Safran und wilder Krappwurzel gefärbt wird.'
    },
    {
      id: 'zanafi',
      name: 'Tapis Zanafi',
      nameEn: 'Zanafi Rugs',
      nameGr: 'Zanafi-Teppiche',
      slug: 'Zanafi',
      image: '/zanafi_kilim_rug.png',
      description: 'Designs graphiques d\'exception réversibles tissés serrés à plat en noir et blanc.',
      descriptionEn: 'Exceptional reversible black & white flat-weaves with graphic zigzags.',
      descriptionGr: 'Außergewöhnliche beidseitige Flachgewebe mit grafischen Zickzack-Mustern in Schwarz-Weiß.'
    },
    {
      id: 'kilim',
      name: 'Kilims du Siroua',
      nameEn: 'Siroua Kilims',
      nameGr: 'Siroua-Kilims',
      slug: 'Kilim',
      image: '/siroua_wool_rug_1.png',
      description: 'Légers et colorés, rehaussés de broderies tribales symbolisant la fertilité.',
      descriptionEn: 'Lightweight, colorful flat-weaves embroidered with ancestral tribal signs.',
      descriptionGr: 'Leichte, farbenfrohe Flachgewebe, verziert mit traditionellen Symbolen für Fruchtbarkeit.'
    }
  ];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getVisibleCount = () => {
    if (windowWidth >= 1024) return 3;
    if (windowWidth >= 640) return 2;
    return 1;
  };

  const visibleCount = getVisibleCount();
  const maxIndex = Math.max(0, filteredProducts.length - visibleCount);

  // Reset/clamp current index if filtered products change
  useEffect(() => {
    setCurrentIndex(prev => Math.min(prev, maxIndex));
  }, [filteredProducts, maxIndex]);

  const slideLeft = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const slideRight = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const translations = {
    fr: {
      heroSub: 'Des mains des femmes rurales aux vôtres',
      heroTitle: 'Tapis Berbères Authentiques & Éthiques',
      heroDescr: "Plateforme solidaire d'accès direct aux coopératives de tisseuses rurales du Sud-Est Marocain. Chaque tapis est certifié unique, tissé à la main avec la pure laine mérinos du Siroua et des teintures 100% végétales.",
      ctaShop: 'Explorer la Collection',
      ctaImpact: 'Notre Charte Éthique',
      val1Title: 'Direct Coopérative',
      val1Descr: 'Zéro intermédiaire. 100% de la valeur nette est directement reversée aux tisseuses artisanes rattachées.',
      val2Title: 'Laine de Montagne d\'Exception',
      val2Descr: 'Sélection de la laine soyeuse de Siroua mountains, filée à la main et lavée dans l\'eau pure des rivières de l\'Atlas.',
      val3Title: 'Teintures Végétales Organiques',
      val3Descr: 'Garance sauvage (rouge), Indigo pur (bleu), Pelures de grenade (jaune) et Safran bio du Siroua.',
      catTitle: 'Nos Styles de Tissages Ancestraux',
      catSub: 'Chaque région possède sa signature géométrique et sa technique de tissage.',
      popularTitle: 'Œuvres Uniques Disponibles',
      popularSub: 'Chaque création est vendue avec son certificat d\'authenticité officiel du Ministère de l\'Artisanat.',
      impactTitle: 'Préserver l\'Héritage Berbère & Soutenir les Femmes Rurales',
      impactBody1: "Dans les montagnes volcaniques de Siroua mountains (régions de Ouarzazate, Taznakht), le tissage de tapis est bien plus qu'une activité économique : c'est un langage sémantique transmis depuis des générations de mères en filles. Chaque losange, chaque point de garance ou d'indigo raconte une histoire intime de fertilité, de nature et de croyance protectrice.",
      impactBody2: "Siroua Rugs a été fondé à Casablanca pour relier ces tisseuses d'élite directement aux amateurs d'art du monde entier. Nous fournissons aux coopératives rurales de l'aide technique, l'achat de matières premières de qualité supérieure au juste prix et garantissons leur autonomisation financière.",
      guaranteeTitle: 'Garantie direct-coopérative de commerce équitable',
      guaranteeBody: "Chaque tapis comporte une étiquette d'authenticité cousue au dos mentionnant le nom de la tisseuse, le temps passé en jours de tissage, la coopérative affiliée certifiée par le Ministère de l'Artisanat, ainsi qu'une puce NFC de traçabilité intégrée.",
      noProducts: "Aucun tapis de cette catégorie n'est actuellement disponible.",
      resetFilter: "Réinitialiser les filtres"
    },
    en: {
      heroSub: 'From Rural Women hands to Yours',
      heroTitle: 'Authentic & Ethical Moroccan Berber Rugs',
      heroDescr: 'A fair-trade marketplace offering direct access to rural weaving cooperatives in South-Eastern Morocco. Each rug is certified unique, handwoven with pure Siroua wool and 100% organic plant dyes.',
      ctaShop: 'Explore the Collection',
      ctaImpact: 'Our Ethical Charter',
      val1Title: 'Direct Cooperative',
      val1Descr: 'Zero middle-men. 100% of the net value goes straight to the rural artisan weavers.',
      val2Title: 'Exceptional Mountain Wool',
      val2Descr: 'Sourced from the silky wool of Siroua mountains, hand-spun and washed in pure Atlas spring waters.',
      val3Title: '100% Organic Plant Dyes',
      val3Descr: 'Wild madder root (reds), Pure fermented Indigo (blues), Pomegranate peel (yellows) and native Saffron.',
      catTitle: 'Our Ancestral Weaving Categories',
      catSub: 'Every mountain clan has its signature geometric language and weaving method.',
      popularTitle: 'Available One-Of-A-Kind Rugs',
      popularSub: 'Each creation is shipped with its official government Certificate of Authenticity.',
      impactTitle: 'Preserving Berber Heritage & Empowering Rural Women',
      impactBody1: 'In the volcanic peaks of Siroua mountains (Ouarzazate, Taznakht regions), rug weaving is more than economic work: it is an oral language passed from mother to daughter. Each zigzag, each knot of madder or pure indigo represents personal tales of birth, connection, and spiritual protection.',
      impactBody2: 'Siroua Rugs was founded in Casablanca to bring these master weavers directly to design enthusiasts worldwide. We supply rural cooperatives with high-grade organic wool, establish fair prices, and secure true financial independence for them.',
      guaranteeTitle: 'Direct Cooperative Fair-Trade Guarantee',
      guaranteeBody: 'Every rug has an authenticity certificate sewn on the back featuring the weaver\'s name, weaving duration, affiliated cooperative certified by the Moroccan Ministry of Handicrafts, and an integrated NFC traceability chip.',
      noProducts: "No rugs in this category are currently available.",
      resetFilter: "Reset Filters"
    },
    gr: {
      heroSub: 'Aus den Händen der Landfrauen direkt in Ihre',
      heroTitle: 'Authentische & ethische Berberteppiche',
      heroDescr: 'Ein fairer Marktplatz mit direktem Zugang zu den Webkooperativen im südöstlichen Marokko. Jeder Teppich ist ein zertifiziertes Unikat, handgewebt aus reiner Siroua-Wolle und mit 100% organischen Pflanzenfarben gefärbt.',
      ctaShop: 'Kollektion erkunden',
      ctaImpact: 'Unsere Ethik-Charta',
      val1Title: 'Direkt aus der Kooperative',
      val1Descr: 'Keine Zwischenhändler. 100% des Nettowertes gehen direkt an die ländlichen Kunsthandwerkerinnen.',
      val2Title: 'Herausragende Bergwolle',
      val2Descr: 'Gewonnen aus der seidigen Wolle der Siroua mountains, handgesponnen und in reinem Atlas-Quellwasser gewaschen.',
      val3Title: '100% organische Pflanzenfarben',
      val3Descr: 'Krappwurzel (Rot), fermentierter Indigo (Blau), Granatapfelschalen (Gelb) und einheimischer Safran.',
      catTitle: 'Unsere traditionellen Webkategorien',
      catSub: 'Jeder Stamm hat seine eigene geometrische Sprache und Webtechnik.',
      popularTitle: 'Verfügbare Unikate',
      popularSub: 'Jedes Meisterwerk wird mit einem offiziellen Echtheitszertifikat des Handwerksministeriums geliefert.',
      impactTitle: 'Erhalt des Berber-Erbes & Stärkung der Landfrauen',
      impactBody1: 'In den vulkanischen Bergen der Siroua mountains (Regionen Ouarzazate, Taznakht) ist das Weben von Teppichen weit mehr als eine wirtschaftliche Arbeit: Es ist eine Bildersprache, die von Mutter zu Tochter weitergegeben wird. Jedes Zickzack-Muster, jeder Knoten aus Krapp oder Indigo erzählt persönliche Geschichten von Geburt, Verbindung und schützendem Glauben.',
      impactBody2: 'Siroua Rugs wurde gegründet, um diese Meisterweberinnen direkt mit Design-Liebhabern weltweit zu verbinden. Wir versorgen die ländlichen Kooperativen mit hochwertiger Wolle, etablieren faire Preise und sichern ihre finanzielle Unabhängigkeit.',
      guaranteeTitle: 'Direkte Kooperations-Fair-Trade-Garantie',
      guaranteeBody: 'Jeder Teppich hat ein auf der Rückseite aufgenähtes Echtheitszertifikat mit dem Namen der Weberin, der Webdauer in Tagen, der zertifizierten Kooperative und einem integrierten NFC-Chip zur Rückverfolgbarkeit.',
      noProducts: 'In dieser Kategorie sind derzeit keine Teppiche verfügbar.',
      resetFilter: 'Filter zurücksetzen'
    }
  };

  const t = translations[lang] || translations.en;

  return (
    <div id="marketplace-home-view">
      {/* Hero Section */}
      <section className="relative bg-[#EDE7DF] py-16 sm:py-24 overflow-hidden border-b border-[#D6CFC7]">
        {/* Background Decorative patterns */}
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[url('/taznakht_weaving_hero_final.png')] bg-cover bg-center hidden lg:block rounded-l-[40px] shadow-2xl opacity-90 border-l border-white/20"></div>
        <div className="absolute inset-0 bg-garance/5 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="inline-block text-xs font-bold tracking-wider text-garance uppercase bg-garance/10 px-3.5 py-1 rounded-full">
                {t.heroSub}
              </span>
              <h1 className="font-serif text-3.5xl sm:text-5xl font-semibold text-siroua-charcoal leading-tight tracking-tight">
                {t.heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#5C564E] leading-relaxed">
                {t.heroDescr}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  id="hero-cta-shop-btn"
                  onClick={() => onNavigate('collection')}
                  className="bg-garance text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-[#832e1d] transition-all shadow-md active:translate-y-px cursor-pointer"
                >
                  {t.ctaShop}
                </button>
                <button
                  id="hero-cta-impact-btn"
                  onClick={() => onNavigate('engagement')}
                  className="bg-[#FAF9F5] text-[#2D2A26] border border-[#C6BEB5] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-[#F2EFE9] transition-all cursor-pointer"
                >
                  {t.ctaImpact}
                </button>
              </div>

              {/* Instant Social Badges */}
              <div className="pt-6 border-t border-[#D6CFC7] flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#5C564E] font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-garance font-bold">✓</span>
                  <span>{lang === 'gr' ? '100% Απευθείας από τις Υφάντρες' : lang === 'fr' ? '100% Direct Artisanes' : '100% Direct Artisans'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-garance font-bold">✓</span>
                  <span>{lang === 'gr' ? 'Καθαρό Μαλλί Siroua' : lang === 'fr' ? 'Pure Laine Siroua' : 'Pure Siroua Mountain Wool'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-garance font-bold">✓</span>
                  <span>{lang === 'gr' ? 'Φυσικές Φυτικές Βαφές' : lang === 'fr' ? 'Teintures Végétales' : '100% Plant Dyed'}</span>
                </div>
              </div>
            </div>

            {/* Right Content (Mobile Visual Banner) */}
            <div className="lg:hidden w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg relative border border-[#C6BEB5]">
              <img
                src="/taznakht_weaving_hero_final.png"
                alt="Tapis Berbère"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                <p className="text-white font-serif text-lg font-bold">
                  {lang === 'gr' ? 'Αυθεντικό χαλί Taznakht με φυτικές βαφές' : lang === 'fr' ? 'Tapis Taznakht authentique aux teintures végétales' : 'Authentic Taznakht rug dyed with plant extracts'}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Banners / Value Proposition - 3 Columns */}
      <section className="bg-ecru-wool py-12 border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Value 1 */}
            <div className="bg-[#FAF9F5] p-6 rounded-xl border border-[#E9E4DC] text-left flex flex-col justify-between hover:shadow-sm transition-all">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-garance/10 flex items-center justify-center text-garance font-bold">
                  🤝
                </div>
                <h3 className="font-serif text-lg font-semibold text-siroua-charcoal">{t.val1Title}</h3>
                <p className="text-xs text-[#5C564E] leading-relaxed">{t.val1Descr}</p>
              </div>
            </div>

            {/* Value 2 */}
            <div className="bg-[#FAF9F5] p-6 rounded-xl border border-[#E9E4DC] text-left flex flex-col justify-between hover:shadow-sm transition-all">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-safran/10 flex items-center justify-center text-safran font-bold">
                  🏔️
                </div>
                <h3 className="font-serif text-lg font-semibold text-siroua-charcoal">{t.val2Title}</h3>
                <p className="text-xs text-[#5C564E] leading-relaxed">{t.val2Descr}</p>
              </div>
            </div>

            {/* Value 3 */}
            <div className="bg-[#FAF9F5] p-6 rounded-xl border border-[#E9E4DC] text-left flex flex-col justify-between hover:shadow-sm transition-all">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-indigo-berber/10 flex items-center justify-center text-indigo-berber font-bold">
                  🌱
                </div>
                <h3 className="font-serif text-lg font-semibold text-siroua-charcoal">{t.val3Title}</h3>
                <p className="text-xs text-[#5C564E] leading-relaxed">{t.val3Descr}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Deliverable Category Showcase Section - Bento Grid & Ancestral Knowledge Interactive Portal */}
      <section className="bg-[#FAF9F5] py-16 sm:py-20 border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h2 className="font-serif text-2xl sm:text-3.5xl font-semibold text-[#2D2A26]">
              {t.catTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C564E]">
              {t.catSub}
            </p>
          </div>

          {/* Ancestral Knowledge Sub-Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-10 border-b border-[#EAE6DF] pb-5">
            <button
              onClick={() => setAncestralTab('tribes')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                ancestralTab === 'tribes'
                  ? 'bg-[#8E4432] text-white shadow-sm'
                  : 'bg-white text-[#5C564E] border border-[#E9E4DC] hover:bg-[#FAF6F0]'
              }`}
            >
              {lang === 'gr' ? 'Στυλ & Φυλές' : lang === 'fr' ? 'Styles & Tribus' : 'Tribes & Styles'}
            </button>
            <button
              onClick={() => setAncestralTab('story')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                ancestralTab === 'story'
                  ? 'bg-[#8E4432] text-white shadow-sm'
                  : 'bg-white text-[#5C564E] border border-[#E9E4DC] hover:bg-[#FAF6F0]'
              }`}
            >
              {lang === 'gr' ? 'Η Ιστορία Ενός Χαλιού' : lang === 'fr' ? "L'Histoire d'un Tapis" : 'The Story of a Rug'}
            </button>
            <button
              onClick={() => setAncestralTab('symbols')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                ancestralTab === 'symbols'
                  ? 'bg-[#8E4432] text-white shadow-sm'
                  : 'bg-white text-[#5C564E] border border-[#E9E4DC] hover:bg-[#FAF6F0]'
              }`}
            >
              {lang === 'gr' ? 'Σημασία των Συμβόλων' : lang === 'fr' ? 'Signification des Symboles' : 'Meaning of Symbols'}
            </button>
            <button
              onClick={() => setAncestralTab('fabrication')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                ancestralTab === 'fabrication'
                  ? 'bg-[#8E4432] text-white shadow-sm'
                  : 'bg-white text-[#5C564E] border border-[#E9E4DC] hover:bg-[#FAF6F0]'
              }`}
            >
              {lang === 'gr' ? 'Πώς Κατασκευάζεται' : lang === 'fr' ? 'Processus de Fabrication' : "How It's Made"}
            </button>
          </div>

          <div className="min-h-[350px]">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: TRIBES & STYLES */}
              {ancestralTab === 'tribes' && (
                <motion.div
                  key="tribes-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-4 gap-6"
                >
                  {categories.map((cat, idx) => (
                    <div
                      key={cat.id}
                      id={`cat-card-${cat.id}`}
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        // Scroll to products
                        const section = document.getElementById('popular-products-section');
                        if (section) section.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
                        selectedCategory === cat.slug 
                          ? 'border-[#8E4432] ring-2 ring-[#8E4432]/20 shadow-md' 
                          : 'border-[#EBE7DF] bg-[#FAF6F0] hover:shadow-lg'
                      } ${idx === 0 ? 'md:col-span-2 aspect-[2/1] md:aspect-auto h-full min-h-[180px]' : 'aspect-square md:aspect-[3/4]'}`}
                    >
                      {/* Image */}
                      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors z-10"></div>
                      <img
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Content Overlay */}
                      <div className="absolute inset-0 z-20 p-5 sm:p-6 flex flex-col justify-end text-left text-white">
                        <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#E9C46A] mb-1">
                          {lang === 'gr' ? 'Αυθεντικό Στυλ' : 'Style Authentique'}
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight flex items-center gap-1.5">
                          {lang === 'gr' ? cat.nameGr : lang === 'fr' ? cat.name : cat.nameEn}
                          <ChevronRight className="w-4 h-4 text-[#E9C46A] group-hover:translate-x-1 transition-transform" />
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#EAE6DF] mt-1.5 line-clamp-2 leading-relaxed">
                          {lang === 'gr' ? cat.descriptionGr : lang === 'fr' ? cat.description : cat.descriptionEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* TAB 2: STORY OF A RUG */}
              {ancestralTab === 'story' && (
                <motion.div
                  key="story-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white border border-[#E9E4DC] rounded-2xl p-6 sm:p-10 shadow-sm"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
                    {/* Steps Navigation Sidebar */}
                    <div className="lg:col-span-4 space-y-3">
                      <h3 className="font-serif text-xl font-bold text-[#2D2A26] mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-[#8E4432]" />
                        {lang === 'gr' ? 'Ο κύκλος της δημιουργίας' : lang === 'fr' ? 'Le cycle de création' : 'The cycle of creation'}
                      </h3>
                      
                      <div className="flex flex-col gap-2">
                        {storySteps.map((step, idx) => (
                          <button
                            key={idx}
                            onClick={() => setStoryStep(idx)}
                            className={`w-full text-left p-3 rounded-xl transition-all duration-300 flex items-center gap-3.5 border cursor-pointer ${
                              storyStep === idx
                                ? 'bg-[#8E4432]/5 border-[#8E4432] text-[#8E4432]'
                                : 'bg-transparent border-transparent text-[#5C564E] hover:bg-[#FAF6F0]'
                            }`}
                          >
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all shrink-0 ${
                              storyStep === idx
                                ? 'bg-[#8E4432] text-white'
                                : 'bg-[#FAF6F0] text-[#5C564E]'
                            }`}>
                              {idx + 1}
                            </div>
                            <div className="font-medium text-xs sm:text-sm">
                              {lang === 'gr' ? step.titleGr.substring(3) : lang === 'fr' ? step.title.substring(3) : step.titleEn.substring(3)}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Main Content Pane */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-t lg:border-t-0 lg:border-l border-[#EAE6DF] pt-6 lg:pt-0 lg:pl-8">
                      {/* Dynamic Image */}
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#E9E4DC]">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={storyStep}
                            src={storySteps[storyStep].image}
                            alt={storySteps[storyStep].title}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </AnimatePresence>
                        {/* Badge */}
                        <span className="absolute top-3 left-3 bg-[#8E4432] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                          {lang === 'gr' ? `Βήμα ${storyStep + 1} από 5` : lang === 'fr' ? `Étape ${storyStep + 1} sur 5` : `Step ${storyStep + 1} of 5`}
                        </span>
                      </div>

                      {/* Narratives */}
                      <div className="space-y-4">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={storyStep}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-3"
                          >
                            <span className="text-[10px] uppercase font-bold tracking-widest text-[#8E4432] bg-[#8E4432]/10 px-2.5 py-0.5 rounded-full inline-block">
                              {lang === 'gr' ? storySteps[storyStep].subtitleGr : lang === 'fr' ? storySteps[storyStep].subtitle : storySteps[storyStep].subtitleEn}
                            </span>
                            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D2A26] leading-tight">
                              {lang === 'gr' ? storySteps[storyStep].titleGr : lang === 'fr' ? storySteps[storyStep].title : storySteps[storyStep].titleEn}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#5C564E] leading-relaxed">
                              {lang === 'gr' ? storySteps[storyStep].descriptionGr : lang === 'fr' ? storySteps[storyStep].description : storySteps[storyStep].descriptionEn}
                            </p>
                          </motion.div>
                        </AnimatePresence>

                        {/* Prev/Next Quick Navigation */}
                        <div className="flex gap-3 pt-2">
                          <button
                            onClick={() => setStoryStep(prev => Math.max(0, prev - 1))}
                            disabled={storyStep === 0}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg border text-center transition-all cursor-pointer ${
                              storyStep === 0
                                ? 'opacity-40 cursor-not-allowed border-gray-200 text-gray-400'
                                : 'border-[#E1DCD4] text-[#5C564E] hover:bg-[#FAF6F0]'
                            }`}
                          >
                            {lang === 'gr' ? 'Προηγούμενο' : lang === 'fr' ? 'Précédent' : 'Previous'}
                          </button>
                          <button
                            onClick={() => setStoryStep(prev => Math.min(storySteps.length - 1, prev + 1))}
                            disabled={storyStep === storySteps.length - 1}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg text-center transition-all text-white cursor-pointer ${
                              storyStep === storySteps.length - 1
                                ? 'opacity-40 cursor-not-allowed bg-gray-300'
                                : 'bg-[#8E4432] hover:bg-[#733526]'
                            }`}
                          >
                            {lang === 'gr' ? 'Επόμενο' : lang === 'fr' ? 'Suivant' : 'Next'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: DICTIONARY OF BERBER SYMBOLS */}
              {ancestralTab === 'symbols' && (
                <motion.div
                  key="symbols-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
                >
                  {/* Left Column: Interactive Symbol Selector Grid */}
                  <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {symbols.map((sym) => {
                      const isSelected = selectedSymbolId === sym.id;
                      return (
                        <button
                          key={sym.id}
                          onClick={() => setSelectedSymbolId(sym.id)}
                          className={`p-5 rounded-2xl border text-center flex flex-col items-center justify-center gap-4 transition-all duration-300 group cursor-pointer ${
                            isSelected
                              ? 'border-[#8E4432] bg-[#8E4432]/5 ring-1 ring-[#8E4432]/10 shadow-sm'
                              : 'border-[#E9E4DC] bg-white hover:border-[#8E4432]/40 hover:shadow-md'
                          }`}
                        >
                          {/* Custom Interactive Handcrafted SVGs */}
                          <div className="transform group-hover:scale-105 transition-transform duration-300">
                            {sym.visual === 'losange' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#8E4432] fill-none stroke-[2.5] stroke-round">
                                <polygon points="50,10 90,50 50,90 10,50" />
                                <polygon points="50,30 70,50 50,70 30,50" className="fill-[#8E4432]/10" />
                                <circle cx="50" cy="50" r="5" className="fill-[#8E4432]" />
                              </svg>
                            )}
                            {sym.visual === 'zigzag' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#8E4432] fill-none stroke-[3] stroke-round">
                                <path d="M10,30 L30,10 L50,30 L70,10 L90,30" />
                                <path d="M10,60 L30,40 L50,60 L70,40 L90,60" />
                                <path d="M10,90 L30,70 L50,90 L70,70 L90,90" />
                              </svg>
                            )}
                            {sym.visual === 'crochet' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#8E4432] fill-none stroke-[3] stroke-round">
                                <path d="M30,80 L30,40 A20,20 0 0,1 70,40 L70,50 L55,50 A15,15 0 0,1 35,35" />
                                <path d="M15,80 L85,80" />
                                <line x1="30" y1="60" x2="45" y2="60" />
                              </svg>
                            )}
                            {sym.visual === 'arbre' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#8E4432] fill-none stroke-[3] stroke-round">
                                <line x1="50" y1="90" x2="50" y2="10" />
                                <path d="M50,70 L80,50 M50,50 L80,30 M50,30 L70,10" />
                                <path d="M50,70 L20,50 M50,50 L20,30 M50,30 L30,10" />
                              </svg>
                            )}
                            {sym.visual === 'peigne' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#8E4432] fill-none stroke-2">
                                <rect x="15" y="15" width="70" height="30" rx="5" className="fill-[#8E4432]/5" />
                                <line x1="25" y1="45" x2="25" y2="85" strokeWidth="3" />
                                <line x1="35" y1="45" x2="35" y2="85" strokeWidth="3" />
                                <line x1="45" y1="45" x2="45" y2="85" strokeWidth="3" />
                                <line x1="55" y1="45" x2="55" y2="85" strokeWidth="3" />
                                <line x1="65" y1="45" x2="65" y2="85" strokeWidth="3" />
                                <line x1="75" y1="45" x2="75" y2="85" strokeWidth="3" />
                                <circle cx="50" cy="30" r="4" className="fill-[#8E4432]" />
                              </svg>
                            )}
                            {sym.visual === 'grenouille' && (
                              <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#8E4432] fill-none stroke-[2.5] stroke-round">
                                <circle cx="50" cy="50" r="18" />
                                <path d="M32,50 C20,50 15,35 25,25 C30,35 32,45 32,50 Z" className="fill-[#8E4432]/10" />
                                <path d="M68,50 C80,50 85,35 75,25 C70,35 68,45 68,50 Z" className="fill-[#8E4432]/10" />
                                <path d="M35,65 L20,80 L15,75" strokeWidth="2.5" />
                                <path d="M65,65 L80,80 L85,75" strokeWidth="2.5" />
                                <circle cx="44" cy="40" r="2.5" className="fill-[#8E4432]" />
                                <circle cx="56" cy="40" r="2.5" className="fill-[#8E4432]" />
                              </svg>
                            )}
                          </div>

                          <span className="text-xs sm:text-sm font-bold text-[#2D2A26] tracking-tight group-hover:text-[#8E4432] transition-colors">
                            {lang === 'gr' ? sym.nameGr : lang === 'fr' ? sym.name : sym.nameEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column: Symbol Dictionary Detail Display Board */}
                  <div className="lg:col-span-5 bg-white border border-[#E9E4DC] p-6 sm:p-8 rounded-2xl flex flex-col justify-between shadow-sm">
                    <AnimatePresence mode="wait">
                      {selectedSymbolId ? (
                        (() => {
                          const sym = symbols.find(s => s.id === selectedSymbolId)!;
                          return (
                            <motion.div
                              key={sym.id}
                              initial={{ opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -10 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-4"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-bold text-[#8E4432] uppercase tracking-widest bg-[#8E4432]/10 px-2.5 py-1 rounded-full">
                                  {lang === 'gr' ? 'Ιερό Μοτίβο' : lang === 'fr' ? 'Motif Sacré' : 'Sacred Motif'}
                                </span>
                              </div>
                              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D2A26] tracking-tight leading-tight">
                                {lang === 'gr' ? sym.nameGr : lang === 'fr' ? sym.name : sym.nameEn}
                              </h3>
                              <div className="h-px bg-[#EAE6DF] my-2"></div>
                              <p className="text-xs sm:text-sm text-[#5C564E] leading-relaxed italic">
                                &ldquo; {lang === 'gr' ? sym.meaningGr : lang === 'fr' ? sym.meaning : sym.meaningEn} &rdquo;
                              </p>
                              <div className="pt-4 flex items-center gap-2 text-emerald-800 text-[10px] uppercase tracking-wider font-bold">
                                <span>✓ {lang === 'gr' ? 'Αυθεντική προφορική ιστορία' : lang === 'fr' ? 'Langage originel intact' : 'Original oral history intact'}</span>
                              </div>
                            </motion.div>
                          );
                        })()
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                          <Eye className="w-8 h-8 text-[#A69E94] animate-pulse" />
                          <h4 className="font-serif text-lg font-bold text-[#2D2A26]">
                            {lang === 'gr' ? 'Λεξικό Συμβόλων' : lang === 'fr' ? 'Dictionnaire des Symboles' : 'Symbol Dictionary'}
                          </h4>
                          <p className="text-xs text-[#5C564E] max-w-xs leading-relaxed">
                            {lang === 'gr'
                              ? 'Κάντε κλικ σε ένα από τα πατρογονικά μοτίβα στα αριστερά για να αποκαλύψετε τη μυστική του σημασία.'
                              : lang === 'fr'
                              ? "Cliquez sur l'un des motifs ancestraux à gauche pour révéler sa signification secrète et sa charge sémantique."
                              : 'Click on one of the ancestral motifs on the left to reveal its secret meaning.'}
                          </p>
                        </div>
                      )}
                    </AnimatePresence>

                    {selectedSymbolId && (
                      <button
                        onClick={() => setSelectedSymbolId(null)}
                        className="mt-6 w-full text-center text-xs text-[#8F877C] hover:text-[#8E4432] font-semibold transition-all hover:underline cursor-pointer"
                      >
                        {lang === 'gr' ? 'Επαναφορά επιλογής' : lang === 'fr' ? 'Réinitialiser la sélection' : 'Reset selection'}
                      </button>
                    )}
                  </div>
                </motion.div>
              )}

              {/* TAB 4: HOW IT'S MADE */}
              {ancestralTab === 'fabrication' && (
                <motion.div
                  key="fabrication-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
                >
                  {/* Left Process Step Buttons */}
                  <div className="lg:col-span-5 space-y-3">
                    {processes.map((proc, index) => {
                      const Icon = proc.icon;
                      const isActive = activeProcessId === index;
                      return (
                        <button
                          key={index}
                          onClick={() => setActiveProcessId(index)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-4 cursor-pointer ${
                            isActive
                              ? 'border-[#8E4432] bg-[#8E4432]/5 ring-1 ring-[#8E4432]/10 shadow-sm text-[#8E4432]'
                              : 'border-[#E9E4DC] bg-white text-[#5C564E] hover:border-[#8E4432]/40 hover:bg-[#FAF6F0]'
                          }`}
                        >
                          <div className={`p-2.5 rounded-lg shrink-0 ${isActive ? 'bg-[#8E4432] text-white' : 'bg-[#FAF6F0] text-[#5C564E]'}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-bold text-xs sm:text-sm text-[#2D2A26]">
                              {lang === 'gr' ? proc.titleGr : lang === 'fr' ? proc.title : proc.titleEn}
                            </h4>
                            <span className="text-[10px] text-[#8F877C] uppercase tracking-wider font-semibold block mt-0.5">
                              {lang === 'gr' ? proc.statGr : proc.stat}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Process Content Block */}
                  <div className="lg:col-span-7 bg-white border border-[#E9E4DC] p-6 sm:p-10 rounded-2xl flex flex-col justify-between shadow-sm">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProcessId}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-widest text-[#8E4432] bg-[#8E4432]/10 px-2.5 py-1 rounded-full">
                            {lang === 'gr' ? 'Εξαιρετική Χειροτεχνία' : lang === 'fr' ? "Artisanat d'Exception" : 'Exceptional Craft'}
                          </span>
                          <span className="text-xs font-semibold text-emerald-800 font-mono bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                            {lang === 'gr' ? processes[activeProcessId].statGr : processes[activeProcessId].stat}
                          </span>
                        </div>
                        
                        <h3 className="font-serif text-2xl font-bold text-[#2D2A26] leading-tight">
                          {lang === 'gr' ? processes[activeProcessId].titleGr : lang === 'fr' ? processes[activeProcessId].title : processes[activeProcessId].titleEn}
                        </h3>
                        <div className="h-px bg-[#EAE6DF] my-3"></div>
                        <p className="text-xs sm:text-sm text-[#5C564E] leading-relaxed">
                          {lang === 'gr' ? processes[activeProcessId].descrGr : lang === 'fr' ? processes[activeProcessId].descr : processes[activeProcessId].descrEn}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-8 p-4 bg-[#FAF9F5] rounded-xl border border-[#EAE6DF] text-xs text-[#8F877C] leading-relaxed flex items-center gap-3">
                      <span className="text-lg">🛡️</span>
                      <p>
                        {lang === 'gr'
                          ? "Όλες οι διαδικασίες μας επιθεωρούνται και επικυρώνονται από το Υπουργείο Χειροτεχνίας του Μαρόκου πριν από τη διεθνή αποστολή."
                          : lang === 'fr'
                          ? "Tous nos procédés sont inspectés et validés par le Ministère marocain de l'Artisanat avant l'expédition internationale."
                          : 'All of our processes are inspected and certified by the Moroccan Ministry of Handicrafts prior to international shipping.'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Deliverable: Popular Products Section */}
      <section id="popular-products-section" className="bg-[#FAF6F0] py-16 sm:py-20 border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header with Category quick filter pills */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 pb-6 border-b border-[#EAE6DF]">
            <div className="text-left space-y-2">
              <h2 className="font-serif text-2xl sm:text-3.5xl font-semibold text-[#2D2A26] tracking-tight">
                {t.popularTitle}
              </h2>
              <p className="text-xs text-[#5C564E]">
                {t.popularSub}
              </p>
            </div>

            {/* Filter Pills (No "Filtrer par tribu:To" label, just direct beautifully clean pills as requested) */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  id={`pill-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`text-xs px-4 py-1.5 rounded-full font-semibold transition-all border cursor-pointer ${
                    selectedCategory === cat.slug
                      ? 'bg-[#8E4432] text-white border-[#8E4432]'
                      : 'bg-[#FAF9F5] text-[#5C564E] border-[#E1DCD4] hover:text-[#8E4432] hover:border-[#8E4432]'
                  }`}
                >
                  {lang === 'gr' ? cat.nameGr : lang === 'fr' ? cat.name.replace('Nos ', '').replace('Tapis de ', '').replace('Tapis ', '') : cat.nameEn.replace('All ', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Products Carousel */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-[#FAF9F5] border border-[#E9E4DC] rounded-xl p-8">
              <p className="text-[#8F877C] text-sm">{t.noProducts}</p>
              <button
                onClick={() => setSelectedCategory('All')}
                className="mt-4 bg-[#8E4432] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg cursor-pointer"
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <div className="relative px-4 sm:px-12">
              {/* Floating Side Navigation Buttons, beautifully positioned outside on left and right */}
              <button
                onClick={slideLeft}
                disabled={currentIndex === 0}
                className={`absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-35 p-3 sm:p-3.5 rounded-full border border-[#E1DCD4] bg-white text-[#5C564E] hover:text-[#8E4432] hover:border-[#8E4432] hover:bg-[#FAF9F5] active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer ${
                  currentIndex === 0 ? 'opacity-30 cursor-not-allowed border-gray-200 text-gray-400' : 'opacity-95'
                }`}
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={slideRight}
                disabled={currentIndex >= maxIndex}
                className={`absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-35 p-3 sm:p-3.5 rounded-full border border-[#E1DCD4] bg-white text-[#5C564E] hover:text-[#8E4432] hover:border-[#8E4432] hover:bg-[#FAF9F5] active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer ${
                  currentIndex >= maxIndex ? 'opacity-30 cursor-not-allowed border-gray-200 text-gray-400' : 'opacity-95'
                }`}
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Overflow Hidden slider track */}
              <div className="overflow-hidden w-full">
                <motion.div 
                  className="flex -mx-3 pb-4"
                  animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
                  transition={{ type: "spring", stiffness: 150, damping: 22 }}
                >
                  {filteredProducts.map(product => (
                    <div key={product.id} className="w-full sm:w-1/2 lg:w-1/3 px-3 shrink-0">
                      <RugCard
                        product={product}
                        lang={lang}
                        currency={currency}
                        onViewDetails={onViewProduct}
                        onAddToCart={onAddToCart}
                        minimal={true}
                        isFavorite={favorites.includes(product.id)}
                        onToggleFavorite={onToggleFavorite}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Aesthetic Dot selectors under the carousel for all screens */}
              {maxIndex > 0 && (
                <div className="flex justify-center gap-2 mt-6">
                  {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                        currentIndex === idx ? 'bg-[#8E4432] w-6' : 'bg-[#E1DCD4] hover:bg-[#8F877C]'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Direct Cooperative guarantee block */}
          <div className="mt-12 bg-white rounded-2xl border border-[#E9E4DC] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 text-left shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#D1FAE5] text-[#065F46] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif text-lg font-bold text-[#2D2A26]">{t.guaranteeTitle}</h4>
              <p className="text-xs text-[#5C564E] leading-relaxed">
                {t.guaranteeBody}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Sustainable Development / Local Crafts Storyteller Section */}
      <section className="bg-[#FAF9F5] py-16 sm:py-24 border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            
            {/* Image side */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="/siroua_wool_rug_1.png"
                  alt="Weaving raw wool close up"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="rounded-xl object-cover aspect-[3/4] w-full border border-[#D6CFC7]"
                />
                <img
                  src="/zanafi_kilim_rug.png"
                  alt="Moroccan loom"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="rounded-xl object-cover aspect-video w-full border border-[#D6CFC7]"
                />
              </div>
              <div className="pt-8 space-y-4">
                <img
                  src="/siroua_wool_rug_3.png"
                  alt="Plant natural dyeing"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="rounded-xl object-cover aspect-video w-full border border-[#D6CFC7]"
                />
                <img
                  src="/taznakht_weaving_hero_final.png"
                  alt="Weaving craftswoman"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="rounded-xl object-cover aspect-[3/4] w-full border border-[#D6CFC7]"
                />
              </div>
            </div>

            {/* Narrative side */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8E4432]">
                {lang === 'gr' ? 'Η ΑΓΡΟΤΙΚΗ ΜΑΣ ΔΕΣΜΕΥΣΗ' : lang === 'fr' ? 'NOTRE ENGAGEMENT RURAL' : 'OUR RURAL ENGAGEMENT'}
              </span>
              <h2 className="font-serif text-2.5xl sm:text-4xl font-semibold text-[#2D2A26] tracking-tight leading-tight">
                {t.impactTitle}
              </h2>
              <div className="text-sm text-[#5C564E] leading-relaxed space-y-4">
                <p>{t.impactBody1}</p>
                <p>{t.impactBody2}</p>
              </div>

              {/* Cooperative stats badge board */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D6CFC7]">
                <div>
                  <p className="text-2xl sm:text-3xl font-serif font-bold text-[#8E4432]">73+</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8F877C] font-semibold mt-1">
                    {lang === 'gr' ? 'Ενδυναμωμένες υφάντρες' : lang === 'fr' ? 'Tisseuses rurales' : 'Rural weavers empowered'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-serif font-bold text-[#8E4432]">2</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8F877C] font-semibold mt-1">
                    {lang === 'gr' ? 'Βασικοί συνεταιρισμοί' : lang === 'fr' ? 'Coopératives clés' : 'Core cooperatives'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-serif font-bold text-[#8E4432]">100%</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8F877C] font-semibold mt-1">
                    {lang === 'gr' ? 'Απευθείας έσοδα' : lang === 'fr' ? 'Revenus directs' : 'Direct fair revenues'}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="home-narrative-navigation-btn"
                  onClick={() => onNavigate('cooperatives')}
                  className="text-xs font-bold text-[#8E4432] uppercase tracking-widest flex items-center gap-2 group hover:text-[#2D2A26] transition-colors cursor-pointer"
                >
                  {lang === 'gr' ? 'Γνωρίστε τους συνεταιρισμούς' : lang === 'fr' ? 'Rencontrer les coopératives et tisseuses' : 'Meet the cooperatives and weavers'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
