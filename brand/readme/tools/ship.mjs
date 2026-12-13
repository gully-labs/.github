// node ship.mjs repo1,repo2 ... : README PR (API only), merge when checks are green or absent, then metadata.
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { apply } from './readme.mjs';
const REPOS = JSON.parse(readFileSync('repos.json', 'utf8'));
const gh = (args, input) => execFileSync('gh', args, { input, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['pipe', 'pipe', 'pipe'] });
const api = (path, method = 'GET', body) => JSON.parse(gh(['api', '-X', method, path, ...(body ? ['--input', '-'] : [])], body ? JSON.stringify(body) : undefined) || '{}');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BR = 'brand/readme-header-2026-12-13';
const FOOT = '\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>';
const BODY = (r) => `Replaces the README header with the ${r.kind === 'fork' ? 'short branded block (the fork line keeps the upstream link and licence statement; nothing below the header changes)' : 'branded block: animated banner (wide + phone, dark + light), button row from the stack registry links, badges and a what it is / install / first call table'}. Art is served from gully-labs/.github \`brand/readme\` (kit marks byte-identical, sources + sha256 in \`marks/SOURCES.md\`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)`;

for (const name of process.argv[2].split(',')) {
  const r = REPOS.find((x) => x.repo === name); if (!r) throw new Error('unknown ' + name);
  const full = `${r.org}/${r.repo}`, res = { repo: full };
  try {
    const info = api(`repos/${full}`);
    const def = info.default_branch;
    const rd = api(`repos/${full}/readme?ref=${encodeURIComponent(def)}`);
    let md = Buffer.from(rd.content, 'base64').toString('utf8');
    const crlf = md.includes('\r\n');
    let out = apply(r, md.replace(/\r\n/g, '\n'));
    if (crlf) out = out.replace(/\n/g, '\r\n');
    if (out === md) { res.pr = 'no change'; }
    else {
      const head = api(`repos/${full}/git/ref/heads/${encodeURIComponent(def)}`).object.sha;
      try { api(`repos/${full}/git/refs`, 'POST', { ref: `refs/heads/${BR}`, sha: head }); } catch { api(`repos/${full}/git/refs/heads/${BR}`, 'PATCH', { sha: head, force: true }); }
      api(`repos/${full}/contents/${rd.path}`, 'PUT', { message: `README: branded ${r.kind === 'fork' ? 'fork header' : 'header'} (animated banner, buttons${r.kind === 'fork' ? '' : ', badges, quick start'})${FOOT}`, content: Buffer.from(out).toString('base64'), sha: rd.sha, branch: BR });
      const pr = api(`repos/${full}/pulls`, 'POST', { title: 'README: branded header', head: BR, base: def, body: BODY(r) });
      res.pr = pr.html_url;
      // wait for checks (if any) up to 12 min
      let state = 'none';
      for (let i = 0; i < 48; i++) {
        await sleep(i === 0 ? 8000 : 15000);
        const sha = api(`repos/${full}/pulls/${pr.number}`).head.sha;
        const runs = api(`repos/${full}/commits/${sha}/check-runs?per_page=100`).check_runs || [];
        const st = api(`repos/${full}/commits/${sha}/status`);
        if (!runs.length && !(st.statuses || []).length) { if (i >= 1) { state = 'none'; break; } continue; }
        const pending = runs.some((c) => c.status !== 'completed') || st.state === 'pending' && (st.statuses || []).length;
        if (pending) continue;
        const bad = runs.filter((c) => !['success', 'skipped', 'neutral'].includes(c.conclusion)).map((c) => `${c.name}=${c.conclusion}`);
        if ((st.statuses || []).length && st.state !== 'success') bad.push('status=' + st.state);
        state = bad.length ? 'failed: ' + bad.join(', ') : 'green'; break;
      }
      res.checks = state;
      if (state === 'none' || state === 'green') {
        const m = api(`repos/${full}/pulls/${pr.number}/merge`, 'PUT', { merge_method: 'merge' });
        res.merged = m.sha;
        try { api(`repos/${full}/git/refs/heads/${BR}`, 'DELETE'); } catch {}
      }
    }
    // metadata
    api(`repos/${full}`, 'PATCH', { description: r.description, homepage: r.homepage || '' });
    api(`repos/${full}/topics`, 'PUT', { names: r.topics.map((t) => t.toLowerCase()).slice(0, 12) });
    res.topics = r.topics.join(','); res.homepage = r.homepage;
  } catch (e) { res.error = String(e.stderr || e.message).slice(0, 400); }
  console.log(JSON.stringify(res));
  appendFileSync('ship.log', JSON.stringify(res) + '\n');
}
