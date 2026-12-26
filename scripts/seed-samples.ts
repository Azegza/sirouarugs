/**
 * Fills an empty site with example rugs and articles, so the design can be seen
 * before the store's own rugs are added. Everything is marked as an example:
 * visitors see a badge and search engines are told to ignore it.
 *
 *   npm run seed            add the examples
 *   npm run seed -- clear   remove everything still marked as an example
 */
import 'dotenv/config';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { openDb, type ArticleInput, type RugInput } from '../server/db';

const dataDir = path.resolve(process.env.DATA_DIR || 'data');
mkdirSync(dataDir, { recursive: true });
const db = openDb(path.join(dataDir, 'site.db'));

const wool = { en: 'Wool', fr: 'Laine', de: 'Wolle' };
const description = {
  en: 'This text will describe the rug: its patterns, its colours, how it feels underfoot and which room it suits.',
  fr: 'Ce texte décrira le tapis : ses motifs, ses couleurs, son toucher et la pièce qui lui convient.',
  de: 'Dieser Text wird den Teppich beschreiben: Muster, Farben, wie er sich anfühlt und in welchen Raum er passt.',
};
const rug = (input: Pick<RugInput, 'slug' | 'style' | 'title' | 'widthCm' | 'lengthCm' | 'images'> & Partial<RugInput>): RugInput => ({
  availability: 'available', published: true, sample: true, description, material: wool, price: null, currency: 'MAD', weaver: '', ...input,
});

const rugs: RugInput[] = [
  rug({ slug: 'example-cream-rug-large', style: 'other', widthCm: 200, lengthCm: 300, images: ['/images/sample-wool-3.webp'], title: { en: 'Large cream rug with small crosses', fr: 'Grand tapis crème à petites croix', de: 'Großer cremefarbener Teppich mit kleinen Kreuzen' } }),
  rug({ slug: 'example-cream-rug', style: 'other', availability: 'made_to_order', widthCm: 160, lengthCm: 230, images: ['/images/sample-wool-2.webp', '/images/sample-wool-1.webp'], title: { en: 'Cream rug with diamonds', fr: 'Tapis crème à losanges', de: 'Cremefarbener Teppich mit Rauten' } }),
  rug({ slug: 'example-black-white-zanafi', style: 'zanafi', widthCm: 150, lengthCm: 240, images: ['/images/sample-zanafi.webp'], title: { en: 'Black and white Zanafi', fr: 'Zanafi noir et blanc', de: 'Zanafi in Schwarz und Weiß' } }),
  rug({ slug: 'example-red-taznakht', style: 'taznakht', widthCm: 180, lengthCm: 290, images: ['/images/sample-taznakht.webp'], title: { en: 'Red Taznakht with three diamonds', fr: 'Taznakht rouge à trois losanges', de: 'Roter Taznakht mit drei Rauten' } }),
];

const articles: ArticleInput[] = [
  {
    slug: 'example-choosing-rug-size', published: true, sample: true, image: '/images/sample-wool-1.webp', publishedAt: '2026-12-26',
    title: { en: 'How to choose the right rug size', fr: 'Comment choisir la bonne taille de tapis', de: 'So finden Sie die richtige Teppichgröße' },
    excerpt: {
      en: 'Measure the furniture, not only the room. A few simple rules for the living room, bedroom and hallway.',
      fr: 'Mesurez les meubles, pas seulement la pièce. Quelques règles simples pour le salon, la chambre et le couloir.',
      de: 'Messen Sie die Möbel, nicht nur den Raum. Einfache Regeln für Wohnzimmer, Schlafzimmer und Flur.',
    },
    body: {
      en: 'The most common mistake is a rug that is too small. Before you choose, mark the size on the floor with tape and walk around it for a day.\n\n## Living room\n\nLet at least the front legs of the sofa and chairs stand on the rug. It holds the seating together.\n\n## Bedroom\n\nThe rug should reach well past both sides of the bed, so your feet land on wool in the morning.\n\n## Hallway\n\nLeave a little floor visible on each side, and check that doors open over the rug.\n\nHandmade rugs can differ by a few centimetres from the size you ask for. If your space is tight, [tell the store](/custom).',
      fr: 'L’erreur la plus courante est un tapis trop petit. Avant de choisir, marquez la taille au sol avec du ruban adhésif et vivez avec pendant une journée.\n\n## Salon\n\nPosez au moins les pieds avant du canapé et des fauteuils sur le tapis. Il relie l’ensemble.\n\n## Chambre\n\nLe tapis doit bien dépasser des deux côtés du lit, pour poser les pieds sur la laine le matin.\n\n## Couloir\n\nLaissez un peu de sol visible de chaque côté, et vérifiez que les portes s’ouvrent au-dessus du tapis.\n\nUn tapis fait main peut varier de quelques centimètres. Si la place est comptée, [dites-le à la boutique](/fr/custom).',
      de: 'Der häufigste Fehler ist ein zu kleiner Teppich. Kleben Sie die Größe vor dem Kauf mit Klebeband auf dem Boden ab und leben Sie einen Tag damit.\n\n## Wohnzimmer\n\nMindestens die vorderen Beine von Sofa und Sesseln sollten auf dem Teppich stehen. Das hält die Sitzgruppe zusammen.\n\n## Schlafzimmer\n\nDer Teppich sollte auf beiden Seiten deutlich über das Bett hinausreichen, damit Sie morgens auf Wolle treten.\n\n## Flur\n\nLassen Sie an jeder Seite etwas Boden frei und prüfen Sie, ob sich die Türen über dem Teppich öffnen lassen.\n\nHandgemachte Teppiche können um einige Zentimeter abweichen. Wenn es eng ist, [sagen Sie es dem Laden](/de/custom).',
    },
  },
];

if (process.argv[2] === 'clear') {
  for (const table of [db.rugs, db.articles]) for (const item of table.all()) if (item.sample) table.remove(item.id);
  console.log('Examples removed.');
} else {
  for (const item of rugs) if (!db.rugs.slugTaken(item.slug)) db.rugs.create(item);
  for (const item of articles) if (!db.articles.slugTaken(item.slug)) db.articles.create(item);
  console.log('Examples added.');
}
db.close();
