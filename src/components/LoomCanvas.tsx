import { useEffect, useRef } from 'react';

export type Dye = 'red' | 'blue' | 'yellow' | 'natural';

const WOOL = { red: '#A32E1C', blue: '#1F4560', yellow: '#E0A526', cream: '#F4E9D3', black: '#241E1A', green: '#4C6440' };
type Wool = keyof typeof WOOL;

/** Main colour first, then the two that fill the diamonds. */
const PALETTES: Record<Dye, [Wool, Wool, Wool]> = {
  red: ['red', 'blue', 'yellow'],
  blue: ['blue', 'red', 'yellow'],
  yellow: ['yellow', 'red', 'blue'],
  natural: ['cream', 'black', 'red'],
};

const BORDER = 12;
const DIAMOND_WIDTH = 60;
const DIAMOND_HEIGHT = 46;
const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** Colour of one knot. x counts from the middle of the rug, y from its first row. */
function knot(x: number, y: number, [main, second, third]: [Wool, Wool, Wool]): Wool {
  const light: Wool = main === 'cream' ? 'black' : 'cream';
  if (y < BORDER) {
    if (y < 2 || y > BORDER - 3) return y === 0 || y === BORDER - 1 ? 'black' : light;
    const wave = Math.abs(wrap(x, 14) - 7);
    return y - 2 === wave || y - 1 === wave ? light : y - 2 > wave ? second : third;
  }
  const dx = Math.abs(wrap(x + DIAMOND_WIDTH / 2, DIAMOND_WIDTH) - DIAMOND_WIDTH / 2);
  const dy = Math.abs(wrap(y - BORDER, DIAMOND_HEIGHT) - DIAMOND_HEIGHT / 2);
  // Moving two knots at a time gives the stepped edge of a knotted diamond.
  const d = Math.floor(dx / 2) * 2 + Math.floor(dy / 2) * 2;
  if (d <= 22) return ([light, 'black', third, third, 'black', light, second, second, second, 'black', light, 'black'] as Wool[])[d / 2];
  // Small crosses and diamonds in the corners between the big ones.
  const cx = DIAMOND_WIDTH / 2 - dx;
  const cy = DIAMOND_HEIGHT / 2 - dy;
  if ((cx <= 1 && cy <= 6) || (cy <= 1 && cx <= 6)) return light;
  if (cx + cy >= 10 && cx + cy <= 11) return third;
  return main;
}

/** A repeatable value from 0 to 1, so each knot keeps its own shade. */
function shade(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/** The weaver finishes one part before the next, so the top edge goes up in steps. */
const unfinished = (x: number) => [0, 3, 3, 7, 11, 7, 5, 1][wrap(Math.floor(x / 9), 8)];

/** A rug being woven, knot by knot, on its warp threads. Purely decorative. */
export default function LoomCanvas({ dye, className }: { dye: Dye; className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext('2d')!;
    const palette = PALETTES[dye];
    let frame = 0;
    let woven = 0;

    const setup = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * scale;
      canvas.height = clientHeight * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const size = clientWidth < 640 ? 5 : clientWidth < 1100 ? 6 : 7;
      return { width: clientWidth, height: clientHeight, size, rows: Math.floor((clientHeight * 0.86) / size) };
    };
    let view = setup();

    const drawRows = (from: number, to: number) => {
      const { width, height, size, rows } = view;
      const half = Math.ceil(width / size / 2);
      for (let y = from; y < to; y++) {
        for (let x = -half; x <= half; x++) {
          if (y >= rows - unfinished(x + 400)) continue;
          const left = width / 2 + x * size;
          const top = height - (y + 1) * size;
          context.fillStyle = WOOL[knot(x, y, palette)];
          context.fillRect(left, top, size, size);
          // Light above and shadow below make each square read as a knot of wool.
          context.fillStyle = `rgba(255,255,255,${0.04 + shade(x, y) * 0.12})`;
          context.fillRect(left + 1, top + 1, size - 2, 1.5);
          context.fillStyle = `rgba(0,0,0,${0.12 + shade(y, x) * 0.16})`;
          context.fillRect(left, top + size - 1, size, 1);
          context.fillRect(left + size - 1, top, 1, size);
        }
      }
    };
    const drawWarp = () => {
      const { width, height, size } = view;
      context.clearRect(0, 0, width, height);
      const fade = context.createLinearGradient(0, 0, 0, height * 0.3);
      fade.addColorStop(0, 'rgba(255,248,230,0)');
      fade.addColorStop(1, 'rgba(255,248,230,1)');
      context.fillStyle = fade;
      const half = Math.ceil(width / size / 2);
      for (let x = -half; x <= half; x++) context.fillRect(width / 2 + x * size + size / 2 - 0.75, 0, 1.5, height);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      drawWarp();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        woven = view.rows;
        drawRows(0, woven);
        return;
      }
      woven = 0;
      let began = 0;
      const step = (now: number) => {
        began ||= now;
        const next = Math.min(view.rows, Math.ceil(((now - began) / 1500) * view.rows));
        drawRows(woven, next);
        woven = next;
        if (woven < view.rows) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    start();

    // On a resize the rug is redrawn finished: only a new colour is woven again.
    let { width, height } = view;
    const observer = new ResizeObserver(() => {
      if (canvas.clientWidth === width && canvas.clientHeight === height) return;
      cancelAnimationFrame(frame);
      view = setup();
      ({ width, height } = view);
      drawWarp();
      drawRows(0, view.rows);
    });
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [dye]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
