// Org profile for github.com/gully-labs: banner, button row, product grid with official marks, repos by product.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { banner, write, RAW, ART } from './gen.mjs';
const REPOS = JSON.parse(readFileSync('repos.json', 'utf8'));
const LINKS = JSON.parse(readFileSync('links.json', 'utf8'));
const raw = RAW('gully-labs');
const ORG = { org: 'gully-labs', repo: 'gully-labs', chip: 'github.com/gully-labs', product: 'labs', title: ['You think it,', 'we ship it.'],
  line: 'Gully Labs builds onchain products and the infrastructure under them, and runs them itself.',
  panel: 'Products', steps: [['credit-card', 'Gully Pay', 'payments + checkout'], ['layers', 'Gully Core', 'launchpads + DEXes'], ['blocks', 'Gully Chain', 'testnet 485590'], ['fingerprint-pattern', 'Gully ID', 'sign in with Gully']] };
const base = `out/gully-labs/${ART}`;
for (const m of ['dark', 'light']) { write(`${base}/banners/org-${m}.svg`, banner(ORG, m, 'wide')); write(`${base}/banners/org-${m}-narrow.svg`, banner(ORG, m, 'narrow')); }
write('previews/gully-labs/.github.svg', banner(ORG, 'dark', 'preview'));

// official marks, served next to the art for the product grid (byte-identical copies)
const MK = (dir, f) => `${raw}/marks/${dir}/${f}`;
const pic = (dark, light, alt) => `<picture><source media="(prefers-color-scheme: dark)" srcset="${dark}"><img src="${light}" width="40" height="40" alt="${alt}"></picture>`;
const ROWS = [
  ['Gully Labs', pic(MK('labs', 'mark-reversed.svg'), MK('labs', 'mark-color.svg'), 'Gully Labs'), 'The parent brand: the hub for every product, the docs and the app.', 'https://gullylabs.xyz', 'labs'],
  ['Gully Core', pic(MK('core', 'gully-core-icon-transparent-light.svg'), MK('core', 'gully-core-icon-transparent-dark.svg'), 'Gully Core'), 'Launchpads, DEXes and markets on one shared core.', 'https://gullycore.xyz', 'core'],
  ['RouterHouse', pic(MK('rh', 'mark-roofline-on-dark.svg'), MK('rh', 'mark-roofline-on-light.svg'), 'RouterHouse'), 'RouterHouse by Gully Core: one swap API, every venue compared. Own organisation: <a href="https://github.com/routerhouse">github.com/routerhouse</a>.', 'https://routerhouse.xyz', null],
  ['Gully Chain', pic(MK('chain', 'gc-icon.svg'), MK('chain', 'gc-icon.svg'), 'Gully Chain'), 'The social chain where your profile is your wallet. Testnet (chain 485590).', 'https://gullychain.xyz', 'chain'],
  ['Gully Multisig', pic(MK('chain', 'gc-icon.svg'), MK('chain', 'gc-icon.svg'), 'Gully Multisig'), 'Safe multisig wallets on Gully Chain and the chains Gully Core runs on.', 'https://gullymultisig.xyz', 'multisig'],
  ['Gully ID', pic(MK('id', 'gullyid-mark.svg'), MK('id', 'gullyid-mark-on-light.svg'), 'Gully ID'), 'Sign in with Gully: passkeys, wallets and email, one account for every Gully app.', 'https://gullyid.xyz', 'id'],
  ['Gully Pay', pic(MK('pay', 'gullypay-mark.svg'), MK('pay', 'gullypay-mark.svg'), 'Gully Pay'), 'x402 payments, checkout and merchant tools: the payment gateway for every Gully product.', 'https://gullypay.xyz', 'pay'],
  ['Gully RPC', pic(MK('rpc', 'gullyrpc-icon-128.png'), MK('rpc', 'gullyrpc-icon-128.png'), 'Gully RPC'), 'The RPC gateway and node control plane every Gully node is served through.', 'https://gullyrpc.xyz', 'rpc'],
  ['Swoop Ads', pic(MK('swoop', 'mark-reversed.svg'), MK('swoop', 'mark.svg'), 'Swoop Ads'), 'Ads that fit the slot or collapse, for sites, apps and games.', 'https://swoopads.xyz', 'swoop'],
  ['Cairn', pic(MK('cairn', 'cairn-mark-color-dark.svg'), MK('cairn', 'cairn-mark-color-light.svg'), 'Cairn'), 'Price feeds (oracle) on Kinetiq Elysium; reads are free.', 'https://cairnfeeds.xyz', null],
  ['kre8', pic(MK('kre8', 'kre8-icon-192.png'), MK('kre8', 'kre8-icon-192.png'), 'kre8'), 'The consumer app for creators and coins.', 'https://kre8.fun', null],
  ['Gully AI', pic(MK('ai', 'gullyai-mark.svg'), MK('ai', 'gullyai-mark-on-light.svg'), 'Gully AI'), 'The Gully assistant, Zayden, on open-weight models.', 'https://gullyai.xyz', 'ai'],
  ['Gully Studio', pic(MK('studio', 'gullystudio-icon-128.png'), MK('studio', 'gullystudio-icon-128.png'), 'Gully Studio'), 'The game studio: Unity games built with the Gully Game SDK.', 'https://gullystudio.xyz', 'studio'],
];
const byProduct = {};
for (const r of REPOS) (byProduct[r.product] ||= []).push(r);
const repoLinks = (p) => (byProduct[p] || []).map((r) => `[${r.repo}](https://github.com/gully-labs/${r.repo})`).join(', ') || '<sub>none public</sub>';
const btn = (b) => `  <a href="${b.href}"><picture><source media="(prefers-color-scheme: dark)" srcset="${raw}/buttons/labs/${b.id}-dark.svg"><img alt="${b.alt}" src="${raw}/buttons/labs/${b.id}-light.svg" height="40"></picture></a>`;
const ban = `${raw}/banners/org`;
const md = [
  '<!-- Generated: brand/readme/tools (profile.mjs). Art: brand/readme. -->',
  '<a href="https://gullylabs.xyz">', '  <picture>',
  `    <source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="${ban}-dark-narrow.svg">`,
  `    <source media="(max-width: 600px)" srcset="${ban}-light-narrow.svg">`,
  `    <source media="(prefers-color-scheme: dark)" srcset="${ban}-dark.svg">`,
  `    <img alt="Gully Labs. You think it, we ship it. Gully Labs builds onchain products and the infrastructure under them, and runs them itself." src="${ban}-light.svg" width="100%">`,
  '  </picture>', '</a>', '',
  '<p align="center">', ...['site', 'docs', 'status', 'x', 'news', 'bot', 'npm'].map((id) => btn(LINKS['gully-labs'].labs.find((b) => b.id === id))), '</p>', '',
  '## Products', '',
  '| | Product | What it is | Public repos |', '|---|---|---|---|',
  ...ROWS.map(([n, m, w, u, p]) => `| <a href="${u}">${m}</a> | **[${n}](${u})** | ${w} | ${p ? repoLinks(p) : n === 'RouterHouse' ? '[routerhouse-sdk](https://github.com/routerhouse/routerhouse-sdk), [examples](https://github.com/routerhouse/examples)' : '<sub>none public</sub>'} |`),
  '',
  'Gully Chain is on testnet (chain 485590); its mainnet is not live yet. Forks keep their upstream licence and notices; each fork\'s README names the upstream and says what we use it for. They are not affiliated with or endorsed by their upstream authors.',
  '',
  'Start at the [docs](https://docs.gullylabs.xyz). Security reports: team@gullylabs.xyz.',
  '',
].join('\n');
mkdirSync('org', { recursive: true });
writeFileSync('org/profile-README.md', md);

// marks served next to the art + SOURCES / SHA256SUMS
const SRC = {
  labs: 'Desktop\\GRAPHICS\\Gully Labs branding kit (1)\\kit\\logo',
  chain: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\Gully Chain\\brand-kit-v4\\logo',
  core: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\Gully Core\\brand-kit (from repo)\\01-logo and 02-icon (= gully-ops sites/_shared/brand/gully-core-kit)',
  id: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\Gully ID\\brand-kit\\logo',
  pay: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\Gully Pay\\brand-kit\\logo',
  rpc: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\GullyRPC\\brand-kit\\icon (PNG: the kit SVG logo and icon hold an empty <image> and render blank)',
  ai: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\GullyAI\\kit\\logo',
  studio: 'Desktop\\GRAPHICS\\GULLY LABS GRAPHICS\\Gully Studio\\brand-kit\\icon (PNG: the kit SVG logo and icon hold an empty <image> and render blank)',
  swoop: 'gully-offerwall sites/swoop/packages/ui/assets/logo',
  rh: 'routerhouse/routerhouse-sdk brand/github/marks/kit (RouterHouse kit, 2026-12-08)',
  cairn: 'gully-ops sites/_shared/house-banners/kit',
  kre8: 'gully-ops sites/_docs/kre8/brand',
  social: 'gully-ops sites/_shared/signin-icons (Gully sign-in icon kit; its SOURCES.md names each network\'s official file); medium-*.svg from routerhouse-sdk brand/github/marks/social (Medium press kit)',
};
const sums = [], rows = [];
for (const d of readdirSync('marks')) for (const f of readdirSync(`marks/${d}`)) {
  const p = `marks/${d}/${f}`; if (statSync(p).isDirectory()) continue;
  mkdirSync(`${base}/marks/${d}`, { recursive: true }); copyFileSync(p, `${base}/marks/${d}/${f}`);
  const h = createHash('sha256').update(readFileSync(p)).digest('hex');
  sums.push(`${h}  ${d}/${f}`); rows.push(`| \`${d}/${f}\` | ${SRC[d]} | \`${h.slice(0, 16)}…\` |`);
}
writeFileSync(`${base}/marks/SHA256SUMS`, sums.join('\n') + '\n');
writeFileSync(`${base}/marks/SOURCES.md`, ['# Marks used in the README art', '', 'Byte-identical copies of the official kit files, never redrawn or recoloured. The banners and buttons embed these exact bytes as data: URLs; the org profile links them directly. Full hashes: `SHA256SUMS`.', '', '| File | Source | sha256 |', '|---|---|---|', ...rows, ''].join('\n'));
console.log('profile ok', rows.length, 'marks');
