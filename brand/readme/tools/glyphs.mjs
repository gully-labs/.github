// Builds glyphs.json: outlines of the kit fonts (SIL OFL) for printable ASCII and a few symbols, 1000 units per em.
// The README art draws text as paths because an SVG shown through <img> cannot load fonts.
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';

const FS = 'node_modules/@fontsource/';
const F = {
  inter400: 'inter/files/inter-latin-400-normal.woff',
  inter500: 'inter/files/inter-latin-500-normal.woff',
  inter600: 'inter/files/inter-latin-600-normal.woff',
  inter700: 'inter/files/inter-latin-700-normal.woff',
  inter800: 'inter/files/inter-latin-800-normal.woff',
  mont600: 'montserrat/files/montserrat-latin-600-normal.woff',
  mont700: 'montserrat/files/montserrat-latin-700-normal.woff',
  mont800: 'montserrat/files/montserrat-latin-800-normal.woff',
  rubik400: 'rubik/files/rubik-latin-400-normal.woff',
  rubik500: 'rubik/files/rubik-latin-500-normal.woff',
  rubik600: 'rubik/files/rubik-latin-600-normal.woff',
  rubik800: 'rubik/files/rubik-latin-800-normal.woff',
  outfit400: 'outfit/files/outfit-latin-400-normal.woff',
  outfit500: 'outfit/files/outfit-latin-500-normal.woff',
  outfit600: 'outfit/files/outfit-latin-600-normal.woff',
  outfit800: 'outfit/files/outfit-latin-800-normal.woff',
  pjs400: 'plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff',
  pjs500: 'plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff',
  pjs600: 'plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff',
  pjs700: 'plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff',
  pjs800: 'plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff',
  brico700: 'bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff',
  brico800: 'bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff',
  jbm500: 'jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff',
};
const CHARS = [];
for (let c = 32; c < 127; c++) CHARS.push(String.fromCharCode(c));
CHARS.push('·', '–', '—', '’', '→', '…', '×');
const out = JSON.parse(readFileSync('rh-glyphs.json', 'utf8')); // Sora, Geist, Geist Mono (Gully Core / RouterHouse kit)
for (const [id, file] of Object.entries(F)) {
  const buf = readFileSync(FS + file);
  const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  const k = 1000 / font.unitsPerEm;
  const g = {};
  for (const ch of CHARS) {
    const gl = font.charToGlyph(ch);
    if (!gl || (gl.index === 0 && ch !== ' ')) continue;
    const p = gl.getPath(0, 0, 1000);
    const d = p.toPathData(0);
    g[ch] = { a: Math.round(gl.advanceWidth * k), ...(d ? { d } : {}) };
  }
  if (!g['?']) throw new Error(id + ' has no ?');
  out[id] = { g };
}
writeFileSync('glyphs.json', JSON.stringify(out));
console.log(Object.keys(out).map((k) => `${k}:${Object.keys(out[k].g).length}`).join(' '));
