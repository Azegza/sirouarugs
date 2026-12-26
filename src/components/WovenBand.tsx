const CELL = 7;
const HALF = 8;
const RED = '#9C3A25';
const COLOURS = { edge: '#1F1C18', wool: '#F6EBD7', blue: '#1F4560', yellow: '#DDA02B' };

/** One repeat of a stepped zigzag border: `across` runs over the width of the band, `along` over its length. */
function cells() {
  const out: { across: number; along: number; colour: string }[] = [];
  for (let along = 0; along < HALF * 2; along++) {
    const step = along < HALF ? along : HALF * 2 - 1 - along;
    out.push({ across: 0, along, colour: COLOURS.edge }, { across: 11, along, colour: COLOURS.edge });
    for (let across = 1; across < 11; across++) {
      const d = across - 2 - step * 0.85;
      const colour = Math.round(d) === 0 ? COLOURS.wool : d < 0 ? COLOURS.blue : Math.round(d) === 2 ? COLOURS.yellow : null;
      if (colour) out.push({ across, along, colour });
    }
  }
  return out;
}

function tile(vertical: boolean) {
  const width = 12 * CELL;
  const length = HALF * 2 * CELL;
  const [w, h] = vertical ? [width, length] : [length, width];
  const rects = cells().map(({ across, along, colour }) => {
    const [x, y] = vertical ? [across, along] : [along, across];
    return `<rect x="${x * CELL}" y="${y * CELL}" width="${CELL}" height="${CELL}" fill="${colour}"/>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${RED}"/>${rects.join('')}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const TILES = { vertical: tile(true), horizontal: tile(false) };

/** A woven rug border, used as a divider. Decorative only. */
export default function WovenBand({ direction, className = '' }: { direction: 'vertical' | 'horizontal'; className?: string }) {
  const size = 12 * CELL * 0.5;
  const length = HALF * 2 * CELL * 0.5;
  const vertical = direction === 'vertical';
  return (
    <div
      aria-hidden
      className={className}
      style={{
        backgroundImage: TILES[direction],
        backgroundSize: vertical ? `${size}px ${length}px` : `${length}px ${size}px`,
        ...(vertical ? { width: size } : { height: size }),
      }}
    />
  );
}
