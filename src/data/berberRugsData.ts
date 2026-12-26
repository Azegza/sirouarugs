/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RugProduct, Weaver, Cooperative } from '../types';

export const WEAVERS: Record<string, Weaver> = {
  malika: {
    id: 'malika-ait-hadid',
    name: 'Malika Ait Hadid',
    age: 42,
    portraitUrl: 'https://images.unsplash.com/photo-1594911774802-8822a707cbb3?auto=format&fit=crop&q=80&w=400&h=400',
    village: 'Ait Semgan',
    region: 'Taznakht (Siroua mountains)',
    story: 'Héritière d\'un savoir-faire ancestral transmis de mère en fille depuis cinq générations, Malika maîtrise l\'art de filer la laine fine du Siroua. Elle utilise uniquement des pigments naturels préparés à partir de la racine de garance récoltée dans les montagnes.',
    storyEn: 'Heir to an ancestral know-how passed down from mother to daughter for five generations, Malika masters the art of spinning the fine wool of Siroua. She only uses natural pigments prepared from madder root harvested in the mountains.'
  },
  fatima: {
    id: 'fatima-ouarzat',
    name: 'Fatima Ouarzat',
    age: 56,
    portraitUrl: 'https://images.unsplash.com/photo-1621815111116-2c99a81fb696?auto=format&fit=crop&q=80&w=400&h=400',
    village: 'Asnakht',
    region: 'Ouarzazate',
    story: 'Doyenne de la coopérative, Fatima est réputée pour sa précision chirurgicale sur les motifs géométriques complexes des tapis Zanafi. Pour elle, chaque tapis raconte le voyage d\'une vie et les saisons du Haut-Atlas.',
    storyEn: 'Dean of the cooperative, Fatima is renowned for her surgical precision on the complex geometric patterns of Zanafi rugs. For her, each rug tells the journey of a lifetime and the seasons of the High Atlas.'
  },
  zahra: {
    id: 'zahra-idrissi',
    name: 'Zahra Idrissi',
    age: 31,
    portraitUrl: 'https://images.unsplash.com/photo-1565192647048-f997ded87ab7?auto=format&fit=crop&q=80&w=400&h=400',
    village: 'Zanafi',
    region: 'Siroua mountains',
    story: 'Zahra combine les techniques de tissage à plat du Kilim traditionnel avec des motifs minimalistes contemporains. Elle se passionne pour la revitalisation de la teinture naturelle à base d\'indigo pur et de pelure de grenade.',
    storyEn: 'Zahra combines the flat weaving techniques of traditional Kilim with contemporary minimalist patterns. She is passionate about revitalizing natural dyeing using pure indigo and pomegranate peel.'
  }
};

export const COOPERATIVES: Record<string, Cooperative> = {
  elbaraka: {
    id: 'coop-el-baraka',
    name: 'Coopérative El Baraka de Taznakht',
    location: 'Taznakht, Province de Ouarzazate',
    foundingYear: 2004,
    description: 'Une coopérative autogérée de 45 tisseuses artisanes de la région de Taznakht. El Baraka garantit un prix juste directement reversé aux tisseuses (sans intermédiaire) et soutient la scolarisation des enfants de la vallée.',
    descriptionEn: 'A self-managed cooperative of 45 artisan weavers from the Taznakht region. El Baraka guarantees a fair price paid directly to the weavers (without intermediaries) and supports the schooling of valley children.',
    weaversCount: 45,
    logoUrl: 'https://images.unsplash.com/photo-1565192647048-f997ded87ab7?auto=format&fit=crop&q=80&w=150&h=150',
    certifiedBy: 'Ministère de l\'Artisanat et de l\'Économie Sociale et Solidaire (Maroc)'
  },
  tithar: {
    id: 'coop-tithar-siroua',
    name: 'Coopérative Tithar du Siroua',
    location: 'Siroua mountains, Province de Taroudant / Ouarzazate',
    foundingYear: 2011,
    description: 'Née au pied de l\'ancien volcan des Siroua mountains, cette coopérative est spécialisée dans l\'exploitation de la laine noire et blanche locale et la renaissance des motifs de tribus montagnardes oubliées.',
    descriptionEn: 'Born at the foot of the ancient volcano Siroua mountains, this cooperative specializes in using local black and white wool and reviving the motifs of forgotten mountain tribes.',
    weaversCount: 28,
    logoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150&h=150',
    certifiedBy: 'Label National d\'Artisanat du Maroc "Label Maroc"'
  }
};

export const PRODUCTS: RugProduct[] = [
  {
    id: 'zanafi-rev-01',
    title: 'Tapis Zanafi Réversible Noir et Blanc',
    titleEn: 'Reversible Black & White Zanafi Rug',
    titleAr: 'سجاد زنافي أبيض وأسود قابل للاستخدام على الوجهين',
    slug: 'tapis-zanafi-reversible-noir-et-blanc',
    priceMAD: 8400,
    priceEUR: 780,
    priceUSD: 850,
    category: 'Zanafi',
    categorySlug: 'tapis-zanafi',
    dimensions: '150 x 240 cm',
    origin: 'Région de Taznakht, Siroua mountains',
    material: '100% Laine vierge de mouton de race "Siroua"',
    materialEn: '100% Virgin Sheep Wool of the "Siroua" breed',
    dyes: [
      'Naturelle non teintée (Laine écrue / Laine noire)',
      'Fixation traditionnelle au sel d\'alun et soleil'
    ],
    dyesEn: [
      'Natural untinted (Ecru wool / Natural black wool)',
      'Traditional fixing with alum salt and sunlight'
    ],
    description: 'Une pièce d\'exception réversible arborant les célèbres motifs graphiques en zigzag noirs et blancs tissés à plat. Tissé d\'une densité exceptionnelle avec la précieuse laine soyeuse des Siroua mountains.',
    descriptionEn: 'An exceptional reversible piece featuring the famous black and white geometric zigzag patterns woven flat. Woven with exceptional density using the precious silky wool of Siroua mountains.',
    descriptionAr: 'قطعة استثنائية قابلة للاستخدام على الوجهين تتميز بالنقوش الهندسية المتعرجة الشهيرة باللونين الأسود والأبيض المنسوجة بشكل مسطح. منسوجة بكثافة استثنائية باستخدام صوف جبل سيروا الحريري الثمين.',
    longDescription: 'Ce tapis Zanafi authentique incarne la quintessence du minimalisme berbère du sud-est marocain. Contrairement aux tapis à poils épais, le tissage Zanafi utilise une technique de tissage à plat très serrée proche du kilim, alternant avec de fines bandes de laine nouées pour créer un relief saisissant. La laine utilisée provient exclusivement de moutons élevés sur les hauteurs volcaniques des Siroua mountains (plus de 2500m), offrant une résistance et une douceur incomparables. Sa couleur blanche naturelle provient de la laine écrue lavée à l\'eau de source pure, tandis que le noir profond est issu de la laine naturellement noire de moutons sélectionnés.',
    longDescriptionEn: 'This authentic Zanafi rug embodies the quintessence of Berber minimalism from southeastern Morocco. Unlike thick pile rugs, Zanafi weaving uses a very tight flat-weaving technique similar to Kilim, alternating with thin bands of knotted wool to create striking texture. The wool used comes exclusively from sheep raised on the volcanic heights of Siroua mountains (over 2500m), offering incomparable strength and softness. Its natural white color comes from unbleached wool washed in pure spring water, while the deep black comes from naturally black selected sheep wool.',
    images: [
      '/zanafi_kilim_rug.png',
      '/siroua_wool_rug_1.png',
      '/siroua_wool_rug_2.png'
    ],
    rating: 4.9,
    ratingCount: 18,
    stock: 1,
    weaver: WEAVERS.fatima,
    cooperative: COOPERATIVES.tithar,
    certificateNo: 'MA-AM-2026-ZN-8290',
    weaveTimeDays: 45,
    densityKnotM2: 'Tissage plat serré haute densité (technique ancestrale Zanafi)'
  },
  {
    id: 'taznakht-och-02',
    title: 'Tapis de Taznakht aux Teintures Végétales',
    titleEn: 'Taznakht Ocher and Terracotta Wool Rug',
    titleAr: 'سجاد تازناخت بالصبغات النباتية الطبيعية',
    slug: 'tapis-taznakht-teintures-naturelles',
    priceMAD: 12500,
    priceEUR: 1150,
    priceUSD: 1250,
    category: 'Taznakht',
    categorySlug: 'tapis-taznakht',
    dimensions: '180 x 290 cm',
    origin: 'Taznakht, Province de Ouarzazate',
    material: '100% Laine de mouton mérinos du Siroua lavée au fleuve',
    materialEn: '100% Siroua sheep wool washed in the local river',
    dyes: [
      'Rouge de racine de Garance sauvage (madder)',
      'Jaune de pelure de grenade séchée et Saffron du Siroua',
      'Bleu extrait de feuilles d\'Indigo fermenté'
    ],
    dyesEn: [
      'Red from wild Madder root (Garance)',
      'Yellow from dried pomegranate peel and Siroua Saffron',
      'Blue extracted from fermented Indigo leaves'
    ],
    description: 'Une splendeur chromatique aux couleurs de la terre d\'ocre marocaine. Tissé à la main par la coopérative El Baraka, ce chef-d\'œuvre intègre des symboles berbères de protection ancestraux.',
    descriptionEn: 'A chromatic splendor reflecting the colors of Moroccan ocher earth. Handwoven by the El Baraka cooperative, this masterpiece integrates ancient Berber protective symbols.',
    descriptionAr: 'روعة لونية تعكس ألوان الأرض المغربية المغرة. نسجتها يدوياً تعاونية البركة، وتتضمن رموزاً أمازيغية قديمة للحماية.',
    longDescription: 'Ce tapis Taznakht de prestige est une véritable œuvre d\'art narrative. Les teintes chaudes terreuses sont obtenues grâce à un procédé d\'extraction végétale secret transmis au sein de la coopérative. La couleur terracotta provient de la racine de garance bouillie à température contrôlée pendant des heures, tandis que les touches d\'or sont colorées au safran sauvage local. Les tisseuses racontent l\'histoire de leur clan à travers des motifs géométriques complexes (le losange de l\'œil protecteur, les peignes à tisser symbolisant la fécondité et les lignes de vie sinueuses).',
    longDescriptionEn: 'This prestigious Taznakht rug is a true narrative work of art. The warm earthy hues are obtained through a secret plant extraction process passed down within the cooperative. The terracotta color comes from madder root boiled at a controlled temperature for hours, while the gold accents are colored with local wild saffron. The weavers tell the story of their clan through complex geometric patterns.',
    images: [
      '/taznakht_rug_floor.png',
      '/siroua_wool_rug_3.png',
      '/siroua_wool_rug_2.png'
    ],
    rating: 5.0,
    ratingCount: 12,
    stock: 1,
    weaver: WEAVERS.malika,
    cooperative: COOPERATIVES.elbaraka,
    certificateNo: 'MA-AM-2026-TZ-3904',
    weaveTimeDays: 70,
    densityKnotM2: '160,000 nœuds / m² (Nœud double de Taznakht)'
  },
  {
    id: 'kilim-sir-03',
    title: 'Kilim Berbère en Laine Brodé Siroua mountains',
    titleEn: 'Embroidered Berber Kilim of Siroua mountains',
    titleAr: 'كليم بربري مطرز من جبل سيروا',
    slug: 'kilim-berbere-laine-brode-siroua',
    priceMAD: 5900,
    priceEUR: 550,
    priceUSD: 600,
    category: 'Kilim',
    categorySlug: 'kilim',
    dimensions: '140 x 200 cm',
    origin: 'Ait Semgan, Siroua mountains',
    material: 'Laine fine filée main, coton bio pour la trame',
    materialEn: 'Fine hand-spun wool, organic cotton for warp',
    dyes: [
      'Vert obtenu par mélange d\'indigo et de grenade',
      'Brun issu d\'écorce de noyer (Juglans regia)',
      'Orange de fleurs de souci séchées'
    ],
    dyesEn: [
      'Green from blend of Indigo and Pomegranate',
      'Brown from walnut bark',
      'Orange from dried calendula flowers'
    ],
    description: 'Léger, graphique et résistant, ce Kilim revisite les motifs tribaux par des accents modernes et colorés. Idéal pour une touche de caractère bohème chic dans votre salon.',
    descriptionEn: 'Light, graphic and durable, this Kilim revisits tribal patterns with modern and colorful accents. Perfect for a touch of bohemian chic in your living room.',
    descriptionAr: 'خفيف وعصري ومتين، يمزج الكليم بين الأنماط القبلية واللمسات العصرية الملونة. مثالي لإضافة لمسة بوهيمية أنيقة في صالونك.',
    longDescription: 'Ce Kilim a été tissé selon la méthode ancestrale du tissage à plat sans velours. Chaque motif géométrique est brodé à l\'aiguille avec une laine très fine après le tissage, créant un effet de broderie en relief unique. Le travail sur les couleurs est absolument remarquable, alliant des nuances d\'écorce de noyer naturelle pour les gris-bruns et un vert sapin profond né de la double fermentation d\'indigo bleu et de pelure de grenade jaune.',
    longDescriptionEn: 'This Kilim was woven using the ancestral flat-weaving method without pile. Each geometric motif is needle-embroidered with very fine wool after weaving, creating a unique embossed embroidery effect.',
    images: [
      '/siroua_wool_rug_1.png',
      '/siroua_wool_rug_3.png',
      '/siroua_wool_rug_2.png'
    ],
    rating: 4.8,
    ratingCount: 9,
    stock: 2,
    weaver: WEAVERS.zahra,
    cooperative: COOPERATIVES.elbaraka,
    certificateNo: 'MA-AM-2026-KL-1209',
    weaveTimeDays: 28,
    densityKnotM2: 'Broderie à plat sur trame fine (technique Kilim du Siroua)'
  },
  {
    id: 'boujad-vin-04',
    title: 'Tapis Boujad Saffron et Garance',
    titleEn: 'Vintage Boujad Rug Saffron and Madder',
    titleAr: 'سجاد بوجاد زعفران وقرمز',
    slug: 'tapis-boujad-vintage-saffron-garance',
    priceMAD: 11000,
    priceEUR: 1020,
    priceUSD: 1100,
    category: 'Boujad',
    categorySlug: 'tapis-boujad',
    dimensions: '160 x 270 cm',
    origin: 'Moyen-Atlas / Plaines de Tadla',
    material: 'Laine de brebis locale, poils longs et moelleux',
    materialEn: 'Local sheep wool, thick and cozy high-pile',
    dyes: [
      'Garance sauvage pour les rouges vibrants',
      'Curcuma et pelures d\'oignon pour les safrans chauds'
    ],
    dyesEn: [
      'Wild Madder root for vibrant red',
      'Turmeric and onion skins for warm saffron orange'
    ],
    description: 'Une explosion de couleurs chaudes et délavées par le temps. Le tapis Boujad est connu pour sa laine épaisse et confortable et son graphisme d\'inspiration libre et intuitive.',
    descriptionEn: 'An explosion of warm, sun-faded colors. The Boujad rug is known for its thick, comfortable wool and its free, intuitive graphic style.',
    descriptionAr: 'انفجار من الألوان الدافئة والمنسجمة. يُعرف سجاد بوجاد بصوفه الكثيف والمريح والرسومات الحرة والبديهية.',
    longDescription: 'Ce tapis de style Boujad se caractérise par des compositions asymétriques pleines de fantaisie et de vie. Chaque ligne reflète l\'humeur de l\'artisane au moment du nouage. Tissé avec de la laine épaisse lavée à plusieurs reprises pour obtenir cet aspect doux au toucher, il apporte chaleur et énergie avec sa palette lumineuse dominée par le rouge garance et l\'ocre doré.',
    longDescriptionEn: 'This Boujad-style rug is characterized by asymmetrical compositions full of fantasy and life. Every line reflects the weaver\'s mood during knotting.',
    images: [
      '/siroua_wool_rug_2.png',
      '/siroua_wool_rug_1.png',
      '/siroua_wool_rug_3.png'
    ],
    rating: 4.7,
    ratingCount: 7,
    stock: 1,
    weaver: WEAVERS.fatima,
    cooperative: COOPERATIVES.tithar,
    certificateNo: 'MA-AM-2026-BJ-0922',
    weaveTimeDays: 52,
    densityKnotM2: '90,000 nœuds / m² (Velours épais mi-long)'
  },
  {
    id: 'azilal-abs-05',
    title: 'Tapis Azilal Création Abstraite Pastel',
    titleEn: 'Abstract Pastel Azilal Wool Rug',
    titleAr: 'سجاد أزيلال بتصميم تجريدي باستيل',
    slug: 'tapis-azilal-creation-abstraite',
    priceMAD: 9200,
    priceEUR: 850,
    priceUSD: 930,
    category: 'Azilal',
    categorySlug: 'tapis-azilal',
    dimensions: '150 x 220 cm',
    origin: 'Azilal, Haut-Atlas',
    material: '100% Laine de montagne sur trame de coton recyclé',
    materialEn: '100% Mountain wool on recycled cotton warp',
    dyes: [
      'Indigo pour les motifs géométriques',
      'Teintures minérales douces'
    ],
    dyesEn: [
      'Indigo for geometric motifs',
      'Soft mineral dyes'
    ],
    description: 'Véritable tableau contemporain, ce tapis Azilal allie un fond en laine écrue naturelle à des touches de couleurs pastel bleues et ocres. Une œuvre d\'art moderne pour vos sols.',
    descriptionEn: 'A true contemporary canvas, this Azilal rug combines a natural ecru wool background with soft pastel blue and ocher accents. Modern art for your floor.',
    descriptionAr: 'لوحة فنية معاصرة حقيقية، يجمع سجاد أزيلال هذا بين خلفية الصوف الطبيعي واللمسات الناعمة للألوان الباستيل الزرقاء والصفراء.',
    longDescription: 'Les tapis d\'Azilal sont célèbres pour leur originalité graphique unique. Ce modèle présente de subtils motifs asymétriques en constellation, brodés avec art sur une trame de laine écrue ultra-douce provenant des moutons du Haut-Atlas. Les lignes irrégulières racontent des légendes orales locales, servant à la fois d\'isolant thermique de haute qualité et d\'ornementation somptueuse.',
    longDescriptionEn: 'Azilal rugs are famous for their unique graphic originality. This model features subtle asymmetrical constellation motifs, artistically embroidered on ultra-soft ecru wool.',
    images: [
      '/siroua_wool_rug_3.png',
      '/siroua_wool_rug_1.png',
      '/siroua_wool_rug_2.png'
    ],
    rating: 4.9,
    ratingCount: 14,
    stock: 1,
    weaver: WEAVERS.zahra,
    cooperative: COOPERATIVES.tithar,
    certificateNo: 'MA-AM-2026-AZ-4421',
    weaveTimeDays: 40,
    densityKnotM2: '110,000 nœuds / m² (Nœud berbère simple sur fond écru)'
  }
];
