// Social share cards (1200x630), drawn at build time with satori and resvg.
// Look: the approved sea-view art fills the card (the courier sits right of centre), with the
// type on a cream panel on the left. Fonts are the @fontsource files the site already loads.
import { Resvg } from '@resvg/resvg-js';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import type { Status } from './schema.ts';

const W = 1200;
const H = 630;
const ART = join(process.cwd(), 'public', 'img', 'sea-day.webp');

const C = {
  cream: '#fdf5e8',
  charcoal: '#211e19',
  orange: '#f57935',
  green: '#174b3b',
};

const font = (pkg: string, file: string): ArrayBuffer => {
  const buf = readFileSync(join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
};

let fonts: Parameters<typeof satori>[1]['fonts'] | null = null;
const loadFonts = () =>
  (fonts ??= [
    { name: 'Bangers', data: font('bangers', 'bangers-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Oswald', data: font('oswald', 'oswald-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Barlow', data: font('barlow', 'barlow-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Barlow', data: font('barlow', 'barlow-latin-700-normal.woff'), weight: 700, style: 'normal' },
  ]);

/**
 * The approved art, cropped to 1200x630 and embedded as a JPEG data URL. Centre crop keeps the
 * full width, so the courier stays where it was drawn. Without the file the card falls back to
 * flat cream and says so in the build log, rather than failing the whole build.
 */
let art: Promise<string | null> | null = null;
const artDataUrl = (): Promise<string | null> =>
  (art ??= (async () => {
    if (!existsSync(ART)) {
      console.warn(`[og] ${ART} not found; share cards use a plain cream background.`);
      return null;
    }
    const jpeg = await sharp(ART).resize(W, H, { fit: 'cover', position: 'centre' }).jpeg({ quality: 88 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString('base64')}`;
  })());

type El = { type: string; props: { style?: Record<string, unknown>; children?: unknown; src?: string; width?: number; height?: number } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): El => ({ type, props: { style, children } });

export interface OgInput {
  title: string;
  /** One or two lines under the title, in a cream card. */
  subtitle: string;
  /** Short label above the title. */
  eyebrow: string;
  /** The project's one result, e.g. "95% Recall@5". Omitted on the home card. */
  highlight?: string;
  /** Every assertion's status, drawn as one square each. */
  statuses: Status[];
}

export async function renderOg(input: OgInput): Promise<Buffer> {
  const counts = { pass: 0, fail: 0, inconclusive: 0 };
  input.statuses.forEach((s) => (counts[s] += 1));
  const n = input.title.length;
  const titleSize = n <= 14 ? 124 : n <= 26 ? 92 : 72;
  const art = await artDataUrl();

  const squares = input.statuses.map((s) =>
    h('div', {
      width: 18,
      height: 18,
      marginRight: 6,
      marginBottom: 6,
      border: `3px ${s === 'inconclusive' ? 'dashed' : 'solid'} ${C.green}`,
      borderRadius: 3,
      background: s === 'pass' ? C.green : s === 'fail' ? C.orange : C.cream,
    }),
  );

  const sticker = (value: number, label: string, bg: string, fg: string) =>
    h('div', { display: 'flex', alignItems: 'center', marginRight: 14, padding: '2px 12px', background: bg, border: `3px solid ${C.green}`, color: fg }, [
      h('div', { fontFamily: 'Bangers', fontSize: 32, marginRight: 8, lineHeight: 1 }, String(value)),
      h('div', { fontFamily: 'Oswald', fontWeight: 600, fontSize: 17, letterSpacing: 2, textTransform: 'uppercase' }, label),
    ]);

  const column = [
    h('div', { display: 'flex', alignItems: 'center' }, [
      h('div', { fontFamily: 'Bangers', fontSize: 34, letterSpacing: 2, textTransform: 'uppercase', color: C.green, marginRight: 18 }, 'Adil Pervez'),
      h('div', { display: 'flex', padding: '3px 12px', background: C.green, color: C.cream, fontFamily: 'Oswald', fontWeight: 600, fontSize: 19, letterSpacing: 3, textTransform: 'uppercase' }, input.eyebrow),
    ]),
    h(
      'div',
      { fontFamily: 'Bangers', fontSize: titleSize, lineHeight: 0.95, letterSpacing: 1, textTransform: 'uppercase', color: C.charcoal },
      input.title,
    ),
    h(
      'div',
      { marginTop: 14, padding: '12px 20px', background: C.cream, border: `4px solid ${C.green}`, borderRadius: 14, fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: C.charcoal },
      input.subtitle,
    ),
    input.highlight
      ? h('div', { display: 'flex', alignSelf: 'flex-start', marginTop: 8, padding: '4px 18px 6px', background: C.orange, border: `4px solid ${C.green}`, borderRadius: 12, fontFamily: 'Bangers', fontSize: input.highlight.length > 18 ? 46 : 56, lineHeight: 1.1, color: C.charcoal }, input.highlight)
      : null,
    // Overview pages have no assertions; leave the check row off rather than show 0 / 0 / 0.
    input.statuses.length
      ? h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { display: 'flex', flexWrap: 'wrap', maxWidth: 640 }, squares),
          h('div', { display: 'flex', marginTop: 8 }, [
            sticker(counts.pass, 'pass', C.green, C.cream),
            sticker(counts.fail, 'fail', C.orange, C.charcoal),
            sticker(counts.inconclusive, 'unclear', C.cream, C.charcoal),
          ]),
        ])
      : null,
  ].filter((c): c is El => c !== null);

  const tree = h(
    'div',
    { width: W, height: H, display: 'flex', position: 'relative', background: C.cream, fontFamily: 'Barlow', color: C.charcoal },
    [
      art ? { type: 'img', props: { src: art, width: W, height: H, style: { position: 'absolute', left: 0, top: 0, width: W, height: H } } } : null,
      art
        ? h('div', {
            position: 'absolute',
            left: 0,
            top: 0,
            width: W,
            height: H,
            display: 'flex',
            backgroundImage: `linear-gradient(90deg, rgba(253,245,232,0.97) 0%, rgba(253,245,232,0.9) 48%, rgba(253,245,232,0) 78%)`,
          })
        : null,
      h('div', { position: 'absolute', left: 64, top: 48, bottom: 44, width: 640, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }, column),
    ].filter((c): c is El => c !== null),
  );

  const svg = await satori(tree as never, { width: W, height: H, fonts: loadFonts() });
  return Buffer.from(new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng());
}
