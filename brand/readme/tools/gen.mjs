// README art for the gully-labs and routerhouse GitHub repos: animated banners (wide + narrow, dark + light), link
// buttons per product, and 1280x640 social previews. Plain SVG for <img>: no script, no external file. Text is drawn as
// paths from glyphs.json (kit fonts, SIL OFL). Kit marks are embedded as data: URLs holding the official files byte for
// byte (marks/SOURCES.md). Icons are Lucide (ISC). Motion is CSS inside the SVG and stops under prefers-reduced-motion.
//
//   node gen.mjs [only-repo,...]     writes out/<org>/brand/readme/** and previews/<org>/<repo>.svg
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const GLYPHS = JSON.parse(readFileSync('glyphs.json', 'utf8'));
const LUCIDE = require('lucide-static/icon-nodes.json');
const REPOS = JSON.parse(readFileSync('repos.json', 'utf8'));
export const ART = 'brand/readme';
export const RAW = (org) => `https://raw.githubusercontent.com/${org}/.github/main/${ART}`;

// ---------- products: kit tokens, fonts, marks, links ----------
const T = (o) => o;
export const P = {
  labs: {
    name: 'Gully Labs', font: { h: 'inter800', b: 'inter400', m: 'jbm500', s: 'inter600' },
    dark: T({ bg: '#0E1C38', surface: '#122347', surface2: '#172B55', line: '#22386A', line2: '#3754A0', ink: '#F1F3F8', ink2: '#DCE3F3', muted: '#AEBBDA', accent: '#6F8DDF', accentText: '#9AB0EE', grid: '#132449' }),
    light: T({ bg: '#F1F3F8', surface: '#FFFFFF', surface2: '#E6EAF4', line: '#D3DAEA', line2: '#B5C1DD', ink: '#0E1C38', ink2: '#22325A', muted: '#4A5878', accent: '#3754A0', accentText: '#3754A0', grid: '#E5E9F2' }),
    lockup: { dark: ['labs/logotype-reversed.svg', 533, 97], light: ['labs/logotype-color.svg', 533, 97] },
    mark: { dark: 'labs/mark-reversed.svg', light: 'labs/mark-color.svg', ratio: 100 / 96 },
  },
  chain: {
    name: 'Gully Chain', font: { h: 'inter800', b: 'inter400', m: 'jbm500', s: 'inter600' },
    dark: T({ bg: '#0A0F0E', surface: '#101716', surface2: '#16201E', line: '#22302D', line2: '#2E4440', ink: '#FFFFFF', ink2: '#D0D5DA', muted: '#A3B3B0', accent: '#00C878', accentText: '#2CF29A', grid: '#0F1715' }),
    light: T({ bg: '#F6F8F7', surface: '#FFFFFF', surface2: '#EAF2EE', line: '#D6E1DC', line2: '#B9CCC4', ink: '#0A0F0E', ink2: '#1A1F1E', muted: '#52625F', accent: '#00C878', accentText: '#005B39', grid: '#E7EEEB' }),
    typed: 'Gully Chain', mark: { dark: 'chain/gc-icon.svg', light: 'chain/gc-icon.svg', ratio: 1 },
  },
  core: {
    name: 'Gully Core', font: { h: 'sora600', b: 'geist400', m: 'mono500', s: 'geist600' },
    dark: T({ bg: '#0F0E0B', surface: '#181611', surface2: '#211E17', line: '#332F25', line2: '#48422F', ink: '#FEF4E3', ink2: '#E6DAC3', muted: '#B5AA94', accent: '#FD7716', accentText: '#FF8A3D', grid: '#1C1A14' }),
    light: T({ bg: '#FBF5E9', surface: '#FFFDF8', surface2: '#F4EAD6', line: '#E2D5BC', line2: '#CDBD9E', ink: '#0F0E0B', ink2: '#3B372D', muted: '#645C4E', accent: '#FD7716', accentText: '#A63F00', grid: '#EFE4CF' }),
    lockup: { dark: ['core/gully-core-logo-transparent-light.svg', 856, 210], light: ['core/gully-core-logo-transparent-dark.svg', 856, 210] },
    mark: { dark: 'core/gully-core-icon-transparent-light.svg', light: 'core/gully-core-icon-transparent-dark.svg', ratio: 1 },
  },
  id: {
    name: 'Gully ID', font: { h: 'mont800', b: 'inter400', m: 'jbm500', s: 'inter600' },
    dark: T({ bg: '#05080D', surface: '#0A1018', surface2: '#0D1726', line: '#172233', line2: '#22344F', ink: '#E7EEF8', ink2: '#CFDAE8', muted: '#9FB0C8', accent: '#00F7FC', accentText: '#5FF9FD', grid: '#09101A' }),
    light: T({ bg: '#FFFFFF', surface: '#F6F7F9', surface2: '#F1F2F4', line: '#E6E8EC', line2: '#D5D9E0', ink: '#0B0D12', ink2: '#3D4350', muted: '#5B6270', accent: '#0096A0', accentText: '#00646B', grid: '#F2F4F7' }),
    lockup: { dark: ['id/gullyid-lockup-on-dark.svg', 1661.47, 491.14], light: ['id/gullyid-lockup-on-light.svg', 1661.47, 491.14] },
    mark: { dark: 'id/gullyid-mark.svg', light: 'id/gullyid-mark-on-light.svg', ratio: 418.33 / 491.14 },
  },
  pay: {
    name: 'Gully Pay', font: { h: 'pjs800', b: 'pjs500', m: 'jbm500', s: 'pjs700' },
    dark: T({ bg: '#09131F', surface: '#0B1524', surface2: '#10203A', line: '#182A45', line2: '#24406A', ink: '#FFFFFF', ink2: '#DCE6F5', muted: '#A3B5D0', accent: '#3479FD', accentText: '#16B2FE', grid: '#0C1828' }),
    light: T({ bg: '#F4F7FC', surface: '#FFFFFF', surface2: '#E8EEF9', line: '#D5DFEF', line2: '#B7C6E2', ink: '#0B1630', ink2: '#22325A', muted: '#4B5A78', accent: '#3479FD', accentText: '#2357C9', grid: '#E5EBF6' }),
    lockup: { dark: ['pay/gullypay-logo-ondark.svg', 895.23, 230.4], light: ['pay/gullypay-logo-onlight.svg', 895.23, 230.4] },
    mark: { dark: 'pay/gullypay-mark.svg', light: 'pay/gullypay-mark.svg', ratio: 1 },
  },
  rpc: {
    name: 'Gully RPC', font: { h: 'rubik800', b: 'rubik400', m: 'jbm500', s: 'rubik600' },
    dark: T({ bg: '#0B0907', surface: '#15110D', surface2: '#1E1812', line: '#2C241B', line2: '#3F3325', ink: '#FFFFFF', ink2: '#E8E0D8', muted: '#C9BFB6', accent: '#FF7300', accentText: '#FF8A2A', grid: '#130F0B' }),
    light: T({ bg: '#FBF8F5', surface: '#FFFFFF', surface2: '#F3ECE4', line: '#E6DCD1', line2: '#D2C3B2', ink: '#0B0907', ink2: '#2C241B', muted: '#5E5247', accent: '#FF7300', accentText: '#A84B00', grid: '#F1EAE2' }),
    typed: 'Gully RPC', mark: { dark: 'rpc/gullyrpc-icon-128.png', light: 'rpc/gullyrpc-icon-128.png', ratio: 1 },
  },
  ai: {
    name: 'Gully AI', font: { h: 'outfit800', b: 'outfit400', m: 'jbm500', s: 'outfit600' },
    dark: T({ bg: '#03070B', surface: '#05090D', surface2: '#0A1418', line: '#12343B', line2: '#1B4A53', ink: '#F4F6F7', ink2: '#DDE8EA', muted: '#8FB3BA', accent: '#00F0F2', accentText: '#00F0F2', grid: '#061015' }),
    light: T({ bg: '#F7FAFB', surface: '#FFFFFF', surface2: '#EAF3F5', line: '#D3E3E7', line2: '#B2CDD3', ink: '#05090D', ink2: '#1C2B30', muted: '#4A6268', accent: '#0094B0', accentText: '#007A91', grid: '#E7F0F2' }),
    typed: ['Gully', 'AI'], mark: { dark: 'ai/gullyai-mark.svg', light: 'ai/gullyai-mark-on-light.svg', ratio: 356 / 376 },
  },
  studio: {
    name: 'Gully Studio', font: { h: 'mont800', b: 'mont600', m: 'jbm500', s: 'mont700' },
    dark: T({ bg: '#06121F', surface: '#0A1829', surface2: '#0E2036', line: '#16304D', line2: '#214468', ink: '#E8EEF5', ink2: '#D2DDEA', muted: '#8FA6C2', accent: '#1E8BFF', accentText: '#19D3FF', grid: '#08172A' }),
    light: T({ bg: '#F3F7FC', surface: '#FFFFFF', surface2: '#E5EEF8', line: '#D0DDEC', line2: '#AFC4DE', ink: '#06121F', ink2: '#1A2D45', muted: '#4A5D78', accent: '#1E6FFF', accentText: '#1559D6', grid: '#E4ECF6' }),
    typed: 'Gully Studio', mark: { dark: 'studio/gullystudio-icon-128.png', light: 'studio/gullystudio-icon-128.png', ratio: 1 },
  },
  swoop: {
    name: 'Swoop Ads', font: { h: 'brico800', b: 'pjs500', m: 'jbm500', s: 'pjs700' },
    dark: T({ bg: '#0E1030', surface: '#14173F', surface2: '#1C2052', line: '#282D66', line2: '#3A408A', ink: '#FFFAF4', ink2: '#F0E6DA', muted: '#BBBEE0', accent: '#FF5A36', accentText: '#FF9A3C', grid: '#121540' }),
    light: T({ bg: '#FFFAF4', surface: '#FFFFFF', surface2: '#FFF1E4', line: '#F0DFCB', line2: '#D9C3A8', ink: '#14163A', ink2: '#2A2D5A', muted: '#555985', accent: '#FF5A36', accentText: '#C2381A', grid: '#FBEBDB' }),
    lockup: { dark: ['swoop/lockup-horizontal-reversed.svg', 303.6, 64], light: ['swoop/lockup-horizontal-color.svg', 303.6, 64] },
    mark: { dark: 'swoop/mark-reversed.svg', light: 'swoop/mark.svg', ratio: 1 },
  },
  rh: {
    name: 'RouterHouse', font: { h: 'sora600', b: 'geist400', m: 'mono500', s: 'geist600' },
    dark: null, light: null, // = core
    rh: true, mark: { dark: 'rh/mark-roofline-on-dark.svg', light: 'rh/mark-roofline-on-light.svg', ratio: 1 },
  },
};
P.rh.dark = P.core.dark; P.rh.light = P.core.light;
P.multisig = { ...P.chain, name: 'Gully Multisig', typed: 'Gully Multisig' };

// ---------- helpers ----------
const r1 = (n) => Math.round(n * 10) / 10;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const used = new Map();
export function measure(font, size, s) {
  const f = GLYPHS[font]; if (!f) throw new Error('no font ' + font);
  let w = 0;
  for (const ch of s) { const g = f.g[ch]; if (!g) throw new Error(`no glyph "${ch}" in ${font} (${s})`); w += g.a; }
  return (w * size) / 1000;
}
export function text(font, size, s, x, y, fill, anchor = 'start', extra = '') {
  const f = GLYPHS[font];
  const w = measure(font, size, s);
  let cx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const k = size / 1000, parts = [];
  for (const ch of s) {
    const gl = f.g[ch];
    if (gl.d) { const id = `${font}-${ch.codePointAt(0).toString(36)}`; used.set(id, gl.d); parts.push(`<use href="#${id}" transform="translate(${r1(cx)} ${r1(y)}) scale(${k})"/>`); }
    cx += gl.a * k;
  }
  return `<g fill="${fill}"${extra}>${parts.join('')}</g>`;
}
export function wrap(font, size, s, max) {
  const out = []; let cur = '';
  for (const w of s.split(' ')) { const n = cur ? `${cur} ${w}` : w; if (measure(font, size, n) > max && cur) { out.push(cur); cur = w; } else cur = n; }
  if (cur) out.push(cur); return out;
}
const fit = (font, s, max, cap) => Math.min(cap, Math.floor((max / measure(font, 1000, s)) * 1000));
const lucide = (name) => {
  const n = LUCIDE[name]; if (!n) throw new Error('no lucide icon ' + name);
  return n.map(([tag, a]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
};
const icon = (name, x, y, size, color, sw = 2) =>
  `<g transform="translate(${r1(x)} ${r1(y)}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${lucide(name)}</g>`;
const markFile = (f) => readFileSync('marks/' + f);
const dataUrl = (f) => `data:${f.endsWith('.png') ? 'image/png' : 'image/svg+xml'};base64,${markFile(f).toString('base64')}`;
// one copy of each embedded file per document (<symbol>-like reuse through <use> of an <image> in <defs>)
const imgs = new Map();
const img = (f, x, y, w, h) => {
  const id = 'm' + f.replace(/[^a-z0-9]/gi, '');
  imgs.set(id, `<image id="${id}" width="${w}" height="${h}" href="${dataUrl(f)}"/>`);
  // separate size per use: if an id is reused at another size, give it its own entry
  const key = `${id}-${r1(w)}x${r1(h)}`;
  imgs.set(key, `<image id="${key}" width="${r1(w)}" height="${r1(h)}" href="${dataUrl(f)}"/>`);
  imgs.delete(id);
  return `<use href="#${key}" x="${r1(x)}" y="${r1(y)}"/>`;
};
const svg = (w, h, label, body, style = '') => {
  const defs = [...used].sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('') + [...imgs.values()].join('');
  used.clear(); imgs.clear();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">` +
    `<title>${esc(label)}</title>${style ? `<style>${style}</style>` : ''}<defs>${defs}</defs>${body}</svg>\n`;
};
const gridDef = (t, step = 32) => `<defs><pattern id="g" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M${step} 0H0V${step}" fill="none" stroke="${t.grid}" stroke-width="1"/></pattern><radialGradient id="glow"><stop offset="0" stop-color="${t.accent}" stop-opacity=".22"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient></defs>`;

// brand row: official lockup, or official mark + product name (kits that ship no wordmark file, or a broken one)
function brandRow(p, mode, x, y, h) {
  const t = p[mode], out = [];
  if (p.rh) {
    out.push(img(p.mark[mode], x, y, h, h));
    out.push(img(`rh/wordmark-on-${mode}.svg`, x + h * 1.29, y + h * 0.2, h * 4.71, h * 0.59));
    out.push(text(p.font.b === 'geist400' ? 'geist500' : p.font.s, h * 0.25, 'by Gully Core', x + h * 6.2, y + h * 0.68, t.muted));
    return { svg: out.join(''), w: h * 6.2 + measure('geist500', h * 0.25, 'by Gully Core') };
  }
  if (p.lockup) {
    const [f, lw, lh] = p.lockup[mode]; const H = h * (p === P.labs ? 0.72 : 0.86); const W = (H * lw) / lh;
    out.push(img(f, x, y + (h - H) / 2, W, H)); return { svg: out.join(''), w: W };
  }
  const mw = h * p.mark.ratio;
  out.push(img(p.mark[mode], x, y, mw, h));
  const fs = h * 0.5, tx = x + mw + h * 0.28, ty = y + h * 0.5 + fs * 0.36;
  if (Array.isArray(p.typed)) {
    out.push(text(p.font.h, fs, p.typed[0], tx, ty, t.ink));
    out.push(text(p.font.h, fs, p.typed[1], tx + measure(p.font.h, fs, p.typed[0] + ' '), ty, t.accentText));
    return { svg: out.join(''), w: mw + h * 0.28 + measure(p.font.h, fs, p.typed.join(' ')) };
  }
  out.push(text(p.font.h, fs, p.typed, tx, ty, t.ink));
  return { svg: out.join(''), w: mw + h * 0.28 + measure(p.font.h, fs, p.typed) };
}

// ---------- the banner ----------
// wide 1280x440: text left, "how it works" panel right. narrow 720x800 for phones: stacked, larger type.
// preview 1280x640: the social preview (static: rendered with motion off).
export function banner(r, mode, kind = 'wide') {
  const p = P[r.product], t = p[mode], F = p.font;
  const narrow = kind === 'narrow', prev = kind === 'preview';
  const W = narrow ? 720 : 1280, H = narrow ? 800 : prev ? 640 : 440;
  const L = narrow ? 48 : 64, k = narrow ? 1.25 : prev ? 1.12 : 1;
  const parts = [gridDef(t)];
  parts.push(`<rect width="${W}" height="${H}" rx="24" fill="${t.bg}"/>`);
  parts.push(`<rect width="${W}" height="${H}" rx="24" fill="url(#g)" opacity=".9"/>`);
  parts.push(`<circle cx="${narrow ? W * 0.8 : W * 0.74}" cy="${narrow ? 560 : H * 0.5}" r="${narrow ? 300 : 360}" fill="url(#glow)" class="breathe"/>`);
  parts.push(`<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="none" stroke="${t.line}"/>`);
  const top = narrow ? 44 : prev ? 64 : 48;
  const br = brandRow(p, mode, L, top, narrow ? 52 : prev ? 56 : 48);
  parts.push(br.svg);
  // repo chip
  const cy = narrow ? 128 : prev ? 160 : 126, fsChip = 14 * k, chipH = 32 * k;
  const chipTxt = r.chip || `${r.org}/${r.repo}`;
  const chipW = measure(F.m, fsChip, chipTxt) + 40 * k;
  parts.push(`<rect x="${L}" y="${cy}" width="${r1(chipW)}" height="${r1(chipH)}" rx="${r1(chipH / 2)}" fill="${t.surface2}" stroke="${t.line2}"/>`);
  parts.push(`<circle cx="${r1(L + 17 * k)}" cy="${r1(cy + chipH / 2)}" r="${r1(4 * k)}" fill="${t.accent}" class="blink"/>`);
  parts.push(text(F.m, fsChip, chipTxt, L + 30 * k, cy + chipH / 2 + 5 * k, t.ink2));
  if (r.tag) { // e.g. TESTNET, FORK
    const tx = L + chipW + 10 * k, tw = measure(F.m, 12 * k, r.tag) + 24 * k;
    parts.push(`<rect x="${r1(tx)}" y="${cy}" width="${r1(tw)}" height="${r1(chipH)}" rx="${r1(chipH / 2)}" fill="none" stroke="${t.accent}" stroke-width="1.5"/>`);
    parts.push(text(F.m, 12 * k, r.tag, tx + 12 * k, cy + chipH / 2 + 4.4 * k, t.accentText));
  }
  // headline + line
  const hMax = narrow ? W - 2 * L : 580;
  const hs = Math.min(...r.title.map((h) => fit(F.h, h, hMax, narrow ? 54 : prev ? 52 : 44)));
  const hy = narrow ? 238 : prev ? 300 : 228, hg = hs * 1.22;
  parts.push(text(F.h, hs, r.title[0], L, hy, t.ink));
  parts.push(text(F.h, hs, r.title[1], L, hy + hg, t.accentText));
  const ls = narrow ? 23 : prev ? 21 : 18, lw = narrow ? W - 2 * L : 560;
  const lines = wrap(F.b, ls, r.line, lw); if (lines.length > (narrow ? 4 : 3)) throw new Error(`${r.repo}: line too long (${kind})`);
  const ly = hy + hg + (narrow ? 50 : prev ? 60 : 44);
  lines.forEach((s, i) => parts.push(text(F.b, ls, s, L, ly + i * ls * 1.45, t.muted)));
  if (r.fork && !narrow) parts.push(text(F.m, 12 * k, `FORK OF ${r.fork.upstream.toUpperCase()} · ${r.fork.licence ? r.fork.licence.toUpperCase() + ' LICENCE KEPT' : 'UPSTREAM TERMS KEPT'}`, L, H - (prev ? 56 : 34), t.muted));
  if (r.fork && narrow) parts.push(text(F.m, 13, `FORK OF ${r.fork.upstream.toUpperCase()}`, L, ly + lines.length * ls * 1.45 + 6, t.muted));

  // ----- "how it works" panel: four steps, a pulse runs down the rail and lights each step in turn -----
  const lastY = ly + (lines.length - 1) * ls * 1.45 + (r.fork ? 34 : 0);
  const Pn = narrow ? { x: L, y: Math.round(lastY + 40), w: W - 2 * L, h: 304 } : prev ? { x: 700, y: 96, w: 516, h: 448 } : { x: 700, y: 40, w: 516, h: 360 };
  parts.push(`<rect x="${Pn.x}" y="${Pn.y}" width="${Pn.w}" height="${Pn.h}" rx="18" fill="${t.surface}" stroke="${t.line}"/>`);
  parts.push(text(F.m, 12, (r.panel || 'HOW IT WORKS').toUpperCase(), Pn.x + 24, Pn.y + 32, t.muted));
  if (r.panelRight) parts.push(text(F.m, 12, r.panelRight.toUpperCase(), Pn.x + Pn.w - 24, Pn.y + 32, t.accentText, 'end'));
  parts.push(`<path d="M${Pn.x + 24} ${Pn.y + 48}H${Pn.x + Pn.w - 24}" stroke="${t.line}"/>`);
  const steps = r.steps, n = steps.length;
  const sy0 = Pn.y + 64 + (prev ? 14 : 0), sh = (Pn.h - 64 - 20 - (prev ? 28 : 0)) / n;
  const cx = Pn.x + 52;
  const yc = (i) => sy0 + sh * i + sh / 2;
  // rail
  parts.push(`<path d="M${cx} ${r1(yc(0))}V${r1(yc(n - 1))}" stroke="${t.line2}" stroke-width="2" stroke-dasharray="3 5"/>`);
  parts.push(`<path d="M${cx} ${r1(yc(0))}V${r1(yc(n - 1))}" pathLength="100" stroke="${t.accent}" stroke-width="3" stroke-linecap="round" class="rail"/>`);
  steps.forEach(([ic, label, sub], i) => {
    const y = yc(i), d = `${(i * 0.9).toFixed(2)}s`;
    parts.push(`<rect x="${Pn.x + 16}" y="${r1(y - sh / 2 + 5)}" width="${Pn.w - 32}" height="${r1(sh - 10)}" rx="12" fill="${t.surface2}" class="row" style="animation-delay:${d}"/>`);
    parts.push(`<circle cx="${cx}" cy="${r1(y)}" r="20" fill="${t.surface2}" stroke="${t.line2}" stroke-width="1.5"/>`);
    parts.push(`<circle cx="${cx}" cy="${r1(y)}" r="20" fill="none" stroke="${t.accent}" stroke-width="2.5" class="lit" style="animation-delay:${d}"/>`);
    parts.push(icon(ic, cx - 10, y - 10, 20, t.ink));
    const lx = cx + 36;
    const lfs = narrow ? 18 : 17;
    parts.push(text(F.s, lfs, label, lx, y - 2, t.ink));
    if (sub) parts.push(text(F.m, 12, sub, lx, y + 17, t.muted));
    parts.push(`<g class="tick" style="animation-delay:${d}">${icon('check', Pn.x + Pn.w - 48, y - 10, 20, t.accentText, 2.5)}</g>`);
  });
  const cyc = (n * 0.9 + 1.6).toFixed(1);
  const style = [
    `.blink{animation:blink 2.4s ease-in-out infinite}`,
    `.breathe{animation:breathe 6s ease-in-out infinite;transform-origin:center;transform-box:fill-box}`,
    `.rail{stroke-dasharray:100;stroke-dashoffset:100;animation:rail ${cyc}s linear infinite}`,
    `.lit,.tick{opacity:0;animation:lit ${cyc}s ease-out infinite}`,
    `.row{opacity:0;animation:row ${cyc}s ease-out infinite}`,
    `@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}`,
    `@keyframes breathe{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}`,
    `@keyframes rail{0%{stroke-dashoffset:100}${Math.round(((n - 1) * 0.9 / cyc) * 100)}%,92%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}`,
    `@keyframes lit{0%{opacity:0}6%,92%{opacity:1}100%{opacity:0}}`,
    `@keyframes row{0%{opacity:0}6%{opacity:.9}20%,92%{opacity:.35}100%{opacity:0}}`,
    `@media (prefers-reduced-motion:reduce){.blink,.breathe,.rail,.lit,.tick,.row{animation:none}.rail{stroke-dashoffset:0}.lit,.tick{opacity:1}.row{opacity:.35}}`,
  ].join('');
  const fin = prev ? `.rail{stroke-dasharray:none}.lit,.tick{opacity:1}.row{opacity:.35}` : style;
  const label = `${p.name}: ${r.repo}. ${r.title.join(' ')} ${r.line}`;
  const HH = narrow ? Pn.y + Pn.h + 44 : H;
  const body = parts.join('').replaceAll(`height="${H}" rx="24"`, `height="${HH}" rx="24"`).replace(`height="${H - 1}" rx="23.5"`, `height="${HH - 1}" rx="23.5"`);
  return svg(W, HH, label, body, fin);
}

// ---------- buttons ----------
export const SOCIAL = {
  x: { label: 'X', mark: (m) => (m === 'dark' ? 'social/x-white.png' : 'social/x-black.png') },
  telegram: { label: 'Telegram', mark: () => 'social/telegram.svg' },
  discord: { label: 'Discord', mark: () => 'social/discord.svg' },
  github: { label: 'GitHub', mark: (m) => (m === 'dark' ? 'social/github-white.svg' : 'social/github-black.svg') },
  medium: { label: 'Medium', mark: (m) => (m === 'dark' ? 'social/medium-white.svg' : 'social/medium-black.svg') },
  youtube: { label: 'YouTube', mark: () => 'social/youtube.png' },
  facebook: { label: 'Facebook', mark: () => 'social/facebook.png' },
};
export function button(product, b, mode) {
  const p = P[product], t = p[mode], F = p.font;
  const fs = 15, h = 44, pad = 18, gap = 10, is = 18;
  const lw = measure(F.s, fs, b.label);
  const w = Math.ceil(pad + is + gap + lw + pad);
  const primary = b.primary;
  const fill = primary ? t.accent : t.surface, stroke = primary ? t.accent : t.line2;
  const ink = primary ? (mode === 'dark' || ['labs', 'pay', 'swoop', 'studio'].includes(product) ? onAccent(t) : onAccent(t)) : t.ink;
  const parts = [`<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${(h - 2) / 2}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`];
  if (b.mark) {
    const f = typeof b.mark === 'function' ? b.mark(mode) : b.mark; const ratio = b.ratio || 1; const mh = is, mw = mh * ratio;
    parts.push(img(f, pad + (is - mw) / 2, (h - mh) / 2, mw, mh));
  } else parts.push(icon(b.icon, pad, (h - is) / 2, is, ink));
  parts.push(text(F.s, fs, b.label, pad + is + gap, h / 2 + fs * 0.35, ink));
  return svg(w, h, b.alt || b.label, parts.join(''));
}
// text on the accent fill: pick the kit ink that passes AA
function onAccent(t) {
  const L = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const dark = cr(t.accent, '#0B0D12') >= cr(t.accent, '#FFFFFF') ? '#0B0D12' : '#FFFFFF';
  return dark;
}

// ---------- write ----------
export function write(path, s) { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, s); }
if (process.argv[1] && process.argv[1].endsWith('gen.mjs')) {
  const only = process.argv[2] ? process.argv[2].split(',') : null;
  const LINKS = JSON.parse(readFileSync('links.json', 'utf8'));
  for (const r of REPOS) {
    if (only && !only.includes(r.repo)) continue;
    const base = `out/${r.org}/${ART}`;
    for (const mode of ['dark', 'light']) {
      write(`${base}/banners/${r.repo}-${mode}.svg`, banner(r, mode, 'wide'));
      write(`${base}/banners/${r.repo}-${mode}-narrow.svg`, banner(r, mode, 'narrow'));
    }
    write(`previews/${r.org}/${r.repo}.svg`, banner(r, 'dark', 'preview'));
  }
  // buttons: every product's link set
  for (const [org, prods] of Object.entries(LINKS).filter(([k]) => k !== "_")) for (const [product, btns] of Object.entries(prods)) for (const b of btns) for (const mode of ['dark', 'light']) {
    const bb = { ...b, ...(b.social ? { mark: SOCIAL[b.social].mark } : {}), ...(b.kitMark ? { mark: P[product].mark[mode], ratio: P[product].mark.ratio } : {}) };
    write(`out/${org}/${ART}/buttons/${product}/${b.id}-${mode}.svg`, button(product, bb, mode));
  }
  console.log('ok');
}
