// Builds the new README header block for each repo and writes newreadmes/<repo>.md from readmes/<repo>.md
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { P, RAW } from './gen.mjs';
const REPOS = JSON.parse(readFileSync('repos.json', 'utf8'));
const LINKS = JSON.parse(readFileSync('links.json', 'utf8'));
const FORK_LINKS = {
  chain: ['site', 'docs', 'explorer', 'x', 'news', 'discord', 'github'], multisig: ['site', 'docs', 'x', 'discord', 'github'],
  id: ['site', 'docs', 'bot', 'github'], pay: ['site', 'docs', 'github'], rpc: ['site', 'app', 'github'], ai: ['site', 'docs', 'github'],
  studio: ['site', 'docs', 'github'], labs: ['site', 'docs', 'x', 'news', 'github'],
};
const ACC = { labs: '3754A0', chain: '00C878', multisig: '00C878', core: 'FD7716', id: '0096A0', pay: '3479FD', rpc: 'FF7300', ai: '0094B0', studio: '1E8BFF', swoop: 'FF5A36' };

export function block(r) {
  const raw = RAW(r.org), p = P[r.product];
  const site = LINKS[r.org][r.product].find((b) => b.id === 'site').href;
  const ids = r.links || [...FORK_LINKS[r.product], ...(r.repo === 'eth-faucet' ? ['faucet'] : [])];
  const btn = (id) => {
    const b = LINKS[r.org][r.product].find((x) => x.id === id); if (!b) throw new Error(`${r.repo}: no button ${id}`);
    const u = `${raw}/buttons/${r.product}/${id}`;
    return `  <a href="${b.href}"><picture><source media="(prefers-color-scheme: dark)" srcset="${u}-dark.svg"><img alt="${b.alt}" src="${u}-light.svg" height="40"></picture></a>`;
  };
  const ban = `${raw}/banners/${r.repo}`;
  const alt = `${p.name}: ${r.repo}. ${r.title.join(' ')} ${r.line}`.replace(/"/g, '&quot;');
  const L = [];
  L.push('<!-- gully-header:start (generated: gully-labs/.github brand/readme, do not edit by hand) -->');
  L.push(`<a href="${site}">`, '  <picture>',
    `    <source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset="${ban}-dark-narrow.svg">`,
    `    <source media="(max-width: 600px)" srcset="${ban}-light-narrow.svg">`,
    `    <source media="(prefers-color-scheme: dark)" srcset="${ban}-dark.svg">`,
    `    <img alt="${alt}" src="${ban}-light.svg" width="100%">`, '  </picture>', '</a>', '');
  L.push('<p align="center">', ...ids.map(btn), '</p>');
  const bd = r.badges || {};
  const c = ACC[r.product];
  const badges = [];
  if (bd.npm) badges.push(`  <a href="https://www.npmjs.com/package/${bd.npm}"><img alt="npm ${bd.npm}" src="https://img.shields.io/npm/v/${encodeURIComponent(bd.npm)}?color=${c}&label=npm%20${encodeURIComponent(bd.npm)}"></a>`);
  if (bd.license) badges.push(`  <a href="https://github.com/${r.org}/${r.repo}/blob/HEAD/LICENSE"><img alt="Licence" src="https://img.shields.io/github/license/${r.org}/${r.repo}?color=${c}"></a>`);
  if (bd.ci) badges.push(`  <a href="https://github.com/${r.org}/${r.repo}/actions/workflows/${bd.ci}"><img alt="CI" src="https://github.com/${r.org}/${r.repo}/actions/workflows/${bd.ci}/badge.svg"></a>`);
  if (badges.length) L.push('<p align="center">', ...badges, '</p>');
  if (r.kind === 'owned') {
    L.push('', '| | |', '|---|---|',
      `| **What it is** | ${r.what} |`,
      `| **Install** | \`${r.install}\`${r.installNote ? ` (${r.installNote})` : ''} |`,
      `| **First call** | \`${r.first}\`${r.firstNote ? `: ${r.firstNote}` : ''} |`);
  } else {
    const f = r.fork;
    const lic = f.licence ? `Used under its ${f.licence} licence; the upstream LICENSE, copyright and attribution notices are kept unchanged.` : 'The upstream publishes no licence file, so all rights stay with the upstream authors.';
    L.push('', `<p align="center"><sub>A ${p.name} fork of <a href="https://github.com/${f.upstream}">${f.upstream}</a>, maintained by <a href="https://gullylabs.xyz">Gully Labs</a>. ${lic} The upstream README follows below as published. Not affiliated with or endorsed by ${f.owner}.</sub></p>`);
  }
  L.push('', '---', '<!-- gully-header:end -->', '');
  return L.join('\n');
}

export function apply(r, md) {
  const b = block(r);
  const s = md.indexOf('<!-- gully-header:start'), e = md.indexOf('<!-- gully-header:end -->');
  if (s >= 0 && e > s) return md.slice(0, s) + b + md.slice(e + '<!-- gully-header:end -->'.length).replace(/^\r?\n/, '');
  if (r.repo === 'gully-core') { const i = md.indexOf('# Gully Core\n'); if (i < 0) throw new Error('gully-core title'); return b + '\n' + md.slice(i); }
  return b + '\n' + md;
}
if (process.argv[1].endsWith('readme.mjs')) {
  mkdirSync('newreadmes', { recursive: true });
  const only = process.argv[2] ? process.argv[2].split(',') : null;
  for (const r of REPOS) {
    if (only && !only.includes(r.repo)) continue;
    const md = readFileSync(`readmes/${r.repo}.md`, 'utf8');
    writeFileSync(`newreadmes/${r.repo}.md`, apply(r, md));
  }
  console.log('ok');
}
