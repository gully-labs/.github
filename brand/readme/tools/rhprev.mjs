import { banner, write } from './gen.mjs';
const S = [['quote', 'Ask for a quote', 'one request'], ['git-compare-arrows', 'Every venue compared', 'ranked after fees'], ['flask-conical', 'One unsigned order', 'simulated first'], ['wallet', 'Your user signs', 'in their own wallet']];
const R = [
  ['routerhouse-sdk', ['Build swaps', 'on one API.'], 'SDKs, CLI, widget and starters for the RouterHouse swap API. On npm under @routerhouse.'],
  ['examples', ['Swap apps', 'you can copy.'], 'Pages, bots and servers on the RouterHouse swap API, each running live on demo.routerhouse.xyz.'],
  ['.github', ['One swap API.', 'Every venue compared.'], 'Quotes, unsigned orders and webhooks. Your user signs in their own wallet.'],
  ['dimension-adapters', ['DefiLlama listing', 'for RouterHouse.'], 'Fork of DefiLlama dimension-adapters, used for the RouterHouse aggregator listing pull request.'],
  ['awesome-mcp-servers', ['MCP listing', 'for RouterHouse.'], 'Fork of awesome-mcp-servers, used for the RouterHouse MCP server listing pull request.'],
  ['open-dev-data', ['Ecosystem listing', 'for RouterHouse.'], 'Fork of electric-capital/open-dev-data, used for the RouterHouse ecosystem listing pull request.'],
];
for (const [repo, title, line] of R) write(`previews/routerhouse/${repo}.svg`, banner({ org: 'routerhouse', repo, product: 'rh', title, line, steps: S, panel: 'How it works' }, 'dark', 'preview'));
