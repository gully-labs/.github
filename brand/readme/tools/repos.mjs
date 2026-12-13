// Content for every branded repo. True copy only: taken from each repo's own README/description and the stack registry.
// node repos.mjs -> repos.json
import { readFileSync, writeFileSync } from 'node:fs';
const meta = JSON.parse(readFileSync('repos-gully-labs.json', 'utf8'));
const M = Object.fromEntries(meta.map((r) => [r.name, r]));

const PRODUCT_HOST = {
  chain: ['blocks', 'Gully Chain', 'gullychain.xyz'], multisig: ['shield-check', 'Gully Multisig', 'gullymultisig.xyz'],
  id: ['fingerprint-pattern', 'Gully ID', 'gullyid.xyz'], pay: ['credit-card', 'Gully Pay', 'gullypay.xyz'],
  rpc: ['server', 'Gully RPC', 'gullyrpc.xyz'], ai: ['sparkles', 'Gully AI', 'gullyai.xyz'],
  studio: ['gamepad-2', 'Gully Studio', 'gullystudio.xyz'], labs: ['layout-grid', 'Gully Labs', 'gullylabs.xyz'],
};
const DOCS = { chain: 'docs.gullychain.xyz', multisig: 'docs.gullychain.xyz', id: 'gullyid.xyz/developers', pay: 'gullypay.xyz/docs', rpc: 'app.gullyrpc.xyz', ai: 'docs.gullyai.xyz', studio: 'docs.gullystudio.xyz', labs: 'docs.gullylabs.xyz' };

// forks: [repo, product, title[2], line, role[icon,label,sub], topics-extra, homepage?]
const FORKS = [
  ['safe-wallet-monorepo', 'multisig', ['Gully Multisig:', 'the Safe wallet app.'], 'The Safe wallet web app with Gully Chain and the Gully Multisig networks added.', ['wallet', 'Multisig wallet app', 'gullymultisig.xyz'], ['safe', 'multisig', 'nextjs', 'wallet', 'gully-chain', 'gully-multisig'], 'https://gullymultisig.xyz'],
  ['eth-faucet', 'chain', ['Gully Faucet:', 'testnet ETH.'], 'Testnet ETH for Gully Chain Testnet (chain 485590). Testnet only: the coins have no value.', ['droplet', 'Testnet faucet', 'faucet.gullychain.xyz'], ['faucet', 'testnet', 'go', 'gully-chain', 'evm', 'ethereum'], null],
  ['hyperlane-warp-ui-template', 'chain', ['Gully Bridge:', 'Hyperlane warp routes.'], 'The Hyperlane warp route bridge UI for Gully Chain routes.', ['arrow-left-right', 'Warp route bridge UI', 'Hyperlane'], ['hyperlane', 'bridge-ui', 'nextjs', 'interoperability', 'gully-chain', 'warp-routes'], null],
  ['umami', 'labs', ['Gully Analytics:', 'wallets included.'], 'Privacy-friendly web analytics that also see wallets, chains and transactions.', ['chart-line', 'Web analytics', 'analytics.gullylabs.xyz'], ['analytics', 'umami', 'web3', 'wallet', 'privacy', 'gully-labs'], null],
  ['dimension-adapters', 'chain', ['DefiLlama adapters:', 'volume and fees.'], 'DefiLlama volume and fees adapters, including the Gully Chain apps.', ['chart-column', 'Volume and fees adapters', 'DefiLlama listing'], ['defillama', 'volume', 'fees', 'adapters', 'gully-chain', 'defi'], null],
  ['DefiLlama-Adapters', 'chain', ['DefiLlama adapters:', 'TVL.'], 'DefiLlama TVL adapters, including the Gully Chain apps.', ['chart-pie', 'TVL adapters', 'DefiLlama listing'], ['defillama', 'tvl', 'adapters', 'gully-chain', 'defi'], null],
  ['token-lists', 'chain', ['Token Lists:', 'the spec and schema.'], 'The Token Lists spec and schema behind the Gully Chain token list.', ['list-checks', 'Token list schema', 'JSON schema + types'], ['token-lists', 'token-list', 'schema', 'typescript', 'gully-chain', 'erc20'], null],
  ['arbitrum-token-bridge', 'chain', ['Canonical bridge:', 'deposit and withdraw.'], 'The bridge UI for moving funds between Gully Chain and its parent chain.', ['arrow-left-right', 'Canonical bridge UI', 'deposit, withdraw'], ['arbitrum', 'bridge', 'orbit', 'nextjs', 'gully-chain', 'l3'], null],
  ['erpc', 'rpc', ['The Gully RPC', 'gateway.'], 'Fault-tolerant EVM RPC proxy that serves Gully Chain and every other network on Gully RPC.', ['network', 'RPC gateway', 'rpc.gullyrpc.xyz'], ['rpc', 'proxy', 'erpc', 'evm', 'gully-rpc', 'gully-chain', 'load-balancer'], null],
  ['safe-smart-account', 'multisig', ['Safe contracts', 'on Gully Chain.'], 'The Safe multisig contracts behind Gully Multisig on Gully Chain.', ['file-code', 'Multisig contracts', 'Solidity'], ['safe', 'multisig', 'smart-account', 'solidity', 'gully-chain', 'gully-multisig'], 'https://gullymultisig.xyz'],
  ['safe-infrastructure', 'multisig', ['Safe services', 'for Gully Multisig.'], 'The self-hosted Safe transaction service stack behind Gully Multisig.', ['server', 'Transaction service', 'Docker Compose'], ['safe', 'multisig', 'docker-compose', 'infrastructure', 'gully-chain', 'gully-multisig'], 'https://gullymultisig.xyz'],
  ['SimpleWebAuthn', 'id', ['Passkeys', 'for Gully ID.'], 'SimpleWebAuthn, the passkey libraries used by Gully ID.', ['key-round', 'Passkey libraries', 'WebAuthn'], ['webauthn', 'passkeys', 'typescript', 'authentication', 'gully-id', 'fido2'], null],
  ['hydra', 'id', ['OpenID Connect', 'for Gully ID.'], 'Ory Hydra, the OpenID Connect provider behind Gully ID.', ['lock-keyhole', 'OpenID Connect provider', 'OAuth 2.0'], ['oidc', 'oauth2', 'openid-connect', 'go', 'gully-id', 'identity'], null],
  ['zora-protocol', 'chain', ['Creator coins', 'on Gully Chain.'], 'Zora contracts and SDKs for creator coins on Gully Chain.', ['coins', 'Creator coin contracts', 'Solidity + SDKs'], ['zora', 'creator-coins', 'nft', 'solidity', 'gully-chain', 'l3'], null],
  ['x402', 'pay', ['x402: payments', 'over HTTP.'], 'The x402 HTTP payments protocol, the base of Gully Pay settlement.', ['receipt', 'HTTP 402 payments', 'x402 protocol'], ['x402', 'payments', 'http-402', 'stablecoin', 'gully-pay', 'gully-chain'], null],
  ['vllm', 'ai', ['vLLM: the engine', 'behind Gully AI.'], 'vLLM, the inference engine that serves Gully AI.', ['cpu', 'LLM inference', 'serving engine'], ['vllm', 'llm', 'inference', 'python', 'gully-ai', 'gpu'], null],
  ['VengeanceUI', 'labs', ['Animated UI', 'for the Gully sites.'], 'Animated landing-page UI components used on the Gully sites.', ['sparkles', 'Animated components', 'React'], ['react', 'ui-components', 'landing-page', 'animation', 'gully-labs', 'tailwindcss'], null],
  ['v3-staker', 'chain', ['Liquidity mining', 'for Gully Swap.'], 'The liquidity mining contract for Gully Swap pools.', ['sprout', 'Liquidity mining', 'Solidity'], ['uniswap-v3', 'staking', 'liquidity-mining', 'solidity', 'gully-chain', 'defi'], null],
  ['v3-sdk', 'chain', ['Uniswap v3 SDK', 'for Gully Swap.'], 'The Uniswap v3 TypeScript SDK used by Gully Swap.', ['braces', 'TypeScript SDK', 'pools, routes'], ['uniswap-v3', 'sdk', 'typescript', 'amm', 'gully-chain', 'defi'], null],
  ['v3-periphery', 'chain', ['Positions and router', 'for Gully Swap.'], 'Uniswap v3 periphery: positions and router for Gully Swap.', ['route', 'Positions + router', 'Solidity'], ['uniswap-v3', 'dex', 'solidity', 'amm', 'gully-chain', 'defi'], null],
  ['v3-core', 'chain', ['The AMM pools', 'behind Gully Swap.'], 'Uniswap v3 core pools: the AMM behind Gully Swap.', ['droplets', 'Concentrated liquidity', 'AMM pools'], ['uniswap-v3', 'amm', 'dex', 'solidity', 'gully-chain', 'defi'], null],
  ['unity-builder', 'studio', ['Unity builds', 'in CI.'], 'The GitHub Action that builds Gully Studio Unity games in CI.', ['hammer', 'Unity build action', 'GitHub Actions'], ['unity', 'github-actions', 'ci', 'gamedev', 'gully-studio', 'game-ci'], null],
  ['token-bridge-contracts', 'chain', ['Token bridge', 'contracts.'], 'Token bridge contracts between Gully Chain and its parent chain.', ['arrow-left-right', 'Token bridge', 'Solidity'], ['arbitrum', 'bridge', 'solidity', 'orbit', 'gully-chain', 'l3'], null],
  ['swap-router-contracts', 'chain', ['Swap router', 'for Gully Swap.'], 'The swap router contracts for Gully Swap.', ['route', 'Swap router', 'Solidity'], ['uniswap-v3', 'router', 'solidity', 'dex', 'gully-chain', 'defi'], null],
  ['stylus-sdk-rs', 'chain', ['Stylus SDK:', 'Rust contracts.'], 'The Stylus SDK for Rust smart contracts on Gully Chain.', ['code', 'Rust smart contracts', 'Stylus + WASM'], ['stylus', 'rust', 'wasm', 'smart-contracts', 'arbitrum', 'gully-chain'], null],
  ['stylus-hello-world', 'chain', ['Stylus starter:', 'your first Rust contract.'], 'A starter Stylus (Rust) contract for Gully Chain.', ['rocket', 'Starter contract', 'Rust'], ['stylus', 'rust', 'template', 'smart-contracts', 'arbitrum', 'gully-chain'], null],
  ['sourcify', 'chain', ['Source verification', 'for Gully Chain.'], 'Contract source verification for Gully Chain.', ['badge-check', 'Contract verification', 'verify.gullychain.xyz'], ['sourcify', 'verification', 'solidity', 'smart-contracts', 'gully-chain', 'evm'], null],
  ['sdk-core', 'chain', ['SDK primitives', 'for Gully Swap.'], 'Shared Uniswap SDK primitives used by Gully Swap.', ['braces', 'SDK primitives', 'TypeScript'], ['uniswap', 'sdk', 'typescript', 'defi', 'gully-chain', 'evm'], null],
  ['safe-singleton-factory', 'multisig', ['Deterministic deploys', 'for Safe contracts.'], 'The deterministic deployment factory for Safe contracts on Gully Chain.', ['factory', 'Singleton factory', 'CREATE2'], ['safe', 'create2', 'deployment', 'solidity', 'gully-chain', 'gully-multisig'], 'https://gullymultisig.xyz'],
  ['safe-modules', 'multisig', ['Modules for', 'Safe accounts.'], 'Modules for Safe smart accounts on Gully Chain.', ['puzzle', 'Safe modules', 'Solidity'], ['safe', 'modules', 'solidity', 'smart-account', 'gully-chain', 'gully-multisig'], 'https://gullymultisig.xyz'],
  ['Qwen3.8', 'ai', ['Qwen: the open', 'weights we serve.'], 'The Qwen model series, the open weights Gully AI serves.', ['brain', 'Open-weight models', 'Qwen'], ['qwen', 'llm', 'open-weights', 'gully-ai', 'ai'], null],
  ['quilkin', 'studio', ['UDP proxy for', 'game servers.'], 'The UDP proxy for Gully Studio game servers.', ['radio', 'UDP proxy', 'Rust'], ['udp-proxy', 'game-servers', 'rust', 'gamedev', 'gully-studio', 'networking'], null],
  ['permit2', 'chain', ['Permit2', 'approvals.'], 'Permit2 signature-based token approvals on Gully Chain.', ['pen-line', 'Signature approvals', 'Solidity'], ['permit2', 'approvals', 'solidity', 'erc20', 'gully-chain', 'defi'], null],
  ['Open-Sora', 'ai', ['Open video', 'generation.'], 'Open-Sora, open video generation evaluated for Gully AI.', ['clapperboard', 'Video generation', 'evaluated'], ['video-generation', 'diffusion', 'python', 'gully-ai', 'ai'], null],
  ['open-match', 'studio', ['Matchmaking', 'for Gully games.'], 'Matchmaking for Gully Studio games.', ['users', 'Matchmaking', 'Kubernetes'], ['matchmaking', 'kubernetes', 'multiplayer', 'gamedev', 'gully-studio', 'go'], null],
  ['openclaw', 'ai', ['A self-hosted', 'assistant runtime.'], 'OpenClaw, the self-hosted AI assistant runtime evaluated for Gully AI agents.', ['bot', 'Assistant runtime', 'evaluated'], ['ai-agents', 'assistant', 'self-hosted', 'gully-ai', 'ai'], null],
  ['nakama', 'studio', ['The game backend', 'for Gully Studio.'], 'Multiplayer, leaderboards and chat for Gully Studio games.', ['trophy', 'Game backend', 'multiplayer, leaderboards'], ['game-backend', 'multiplayer', 'leaderboards', 'go', 'gully-studio', 'gamedev'], null],
  ['multicall3', 'chain', ['Multicall3', 'on Gully Chain.'], 'Aggregated contract calls, deployed on Gully Chain.', ['layers', 'Batched calls', 'Solidity'], ['multicall', 'multicall3', 'solidity', 'rpc', 'gully-chain', 'evm'], null],
  ['Mirror', 'studio', ['Unity networking', 'for Gully games.'], 'Unity networking for Gully Studio games.', ['wifi', 'Unity networking', 'C#'], ['unity', 'networking', 'multiplayer', 'csharp', 'gully-studio', 'gamedev'], null],
  ['l2beat', 'chain', ['L2 and L3', 'research.'], 'L2 and L3 analytics and research; the Gully Chain listing.', ['chart-line', 'Rollup analytics', 'L2BEAT listing'], ['l2beat', 'analytics', 'research', 'rollups', 'gully-chain', 'l3'], null],
  ['kernel-7579-plugins', 'chain', ['Plugins for', 'smart accounts.'], 'Validators, executors and hooks for Kernel smart accounts on Gully Chain.', ['puzzle', 'Account plugins', 'ERC-7579'], ['account-abstraction', 'erc-7579', 'plugins', 'solidity', 'gully-chain', 'smart-accounts'], null],
  ['kernel', 'chain', ['Smart accounts', 'behind profile wallets.'], 'ERC-7579 modular smart accounts: the contracts behind Gully Chain profile wallets.', ['wallet', 'Modular smart accounts', 'ERC-7579'], ['account-abstraction', 'erc-7579', 'smart-accounts', 'solidity', 'gully-chain', 'erc-4337'], null],
  ['hyperlane-registry', 'chain', ['Hyperlane registry,', 'Gully Chain included.'], 'Hyperlane chain and warp route configs, including Gully Chain.', ['database', 'Chain + route configs', 'YAML'], ['hyperlane', 'registry', 'interoperability', 'configs', 'gully-chain', 'warp-routes'], null],
  ['hyperlane-monorepo', 'chain', ['Interchain messaging', 'for Gully Chain.'], 'Hyperlane core, SDK and infrastructure connecting Gully Chain to other chains.', ['send', 'Interchain messaging', 'core, SDK, agents'], ['hyperlane', 'interchain', 'messaging', 'interoperability', 'gully-chain', 'bridge'], null],
  ['grafana', 'rpc', ['Dashboards for', 'Gully RPC.'], 'Grafana, the dashboards behind Gully RPC node and gateway monitoring.', ['gauge', 'Monitoring dashboards', 'nodes + gateway'], ['grafana', 'monitoring', 'observability', 'dashboards', 'gully-rpc'], null],
  ['ethernal', 'chain', ['Ethernal block', 'explorer.'], 'The Ethernal block explorer for Gully Chain.', ['search', 'Block explorer', 'Vue + indexer'], ['block-explorer', 'indexer', 'vue', 'evm', 'gully-chain', 'explorer'], null],
  ['ens-contracts', 'chain', ['.gully names', 'on Gully Chain.'], 'The ENS contracts behind .gully names on Gully Chain.', ['at-sign', 'Name service', 'Solidity'], ['ens', 'naming', 'solidity', 'domains', 'gully-chain', 'evm'], null],
  ['deploy-v3', 'chain', ['Deploy Gully Swap', 'in one run.'], 'The CLI that deploys Uniswap v3 (Gully Swap) to Gully Chain.', ['terminal', 'Deploy CLI', 'TypeScript'], ['uniswap-v3', 'deployment', 'cli', 'dex', 'gully-chain', 'defi'], null],
  ['ColossalAI', 'ai', ['Training and', 'fine-tuning.'], 'Colossal-AI, distributed training and fine-tuning for Gully AI models.', ['cpu', 'Distributed training', 'Python'], ['deep-learning', 'llm', 'training', 'fine-tuning', 'gully-ai', 'python'], null],
  ['chains-1', 'chain', ['Chain registry:', 'listing copy.'], 'A second working copy of the EVM chain registry (chainid.network), used for Gully Chain listing PRs.', ['list', 'Chain metadata', 'chainid.network'], ['chain-registry', 'evm', 'chainlist', 'metadata', 'gully-chain'], null],
  ['chains', 'chain', ['Chain registry,', 'Gully Chain listed.'], 'The EVM chain metadata registry (chainid.network), used to list Gully Chain.', ['list', 'Chain metadata', 'chainid.network'], ['chain-registry', 'evm', 'chainlist', 'metadata', 'gully-chain'], null],
  ['chainlist', 'chain', ['Chainlist,', 'Gully Chain included.'], 'The chain and RPC registry, including Gully Chain.', ['list', 'Chain + RPC registry', 'chainlist'], ['chainlist', 'rpc', 'registry', 'evm', 'gully-chain'], null],
];

const OWNED = [
  { repo: 'website', product: 'labs', title: ['The Gully Labs hub,', 'one codebase.'], line: 'The source of gullylabs.xyz: every Gully product, the docs and the app.',
    panel: 'What is inside', steps: [['layout-grid', 'Every Gully product', 'one hub'], ['book-open', 'Docs', 'docs.gullylabs.xyz'], ['activity', 'Status page', 'status.gullylabs.xyz'], ['bot', 'Telegram Mini App', '@GullyLabsBot']],
    what: 'The React + Vite source of [gullylabs.xyz](https://gullylabs.xyz): the hub for every Gully product, the docs and the app.', install: 'npm ci', first: 'npm run dev', firstNote: 'opens the site locally (Vite)',
    links: ['site', 'docs', 'status', 'x', 'news', 'bot', 'github'], badges: { license: 'license' }, topics: ['gully-labs', 'website', 'react', 'vite', 'typescript', 'web3', 'defi', 'tokenized-stocks'], homepage: 'https://gullylabs.xyz',
    description: 'Gully Labs: the source of gullylabs.xyz, the hub for every Gully product, the docs and the app' },
  { repo: 'gully-mcp', product: 'labs', title: ['Gully data for', 'your AI agent.'], line: 'Read-only MCP server for Gully Chain, Gully Core, Gully RPC, Holder Map and Gully Security. Nothing signs or sends.',
    panel: 'How it works', steps: [['plug', 'Add it to your MCP client', 'Claude, Cursor, VS Code'], ['message-square', 'Your agent asks', 'read-only tools'], ['database', 'Live reads', 'chain, indexer, Gully Core'], ['shield-check', 'Never signs or sends', 'no keys, no seeds']],
    what: 'A read-only [Model Context Protocol](https://modelcontextprotocol.io) server for the Gully ecosystem. Not on npm yet: it runs straight from GitHub.', install: 'claude mcp add gully -- npx -y github:gully-labs/gully-mcp', first: 'npx -y github:gully-labs/gully-mcp --http', firstNote: 'streamable HTTP on http://127.0.0.1:3333/mcp',
    links: ['docs-chain-mcp', 'site', 'x', 'github'], badges: { license: 'license' }, topics: ['mcp', 'mcp-server', 'model-context-protocol', 'ai-agents', 'claude', 'evm', 'gully-chain', 'gully-core', 'typescript', 'gully-labs'], homepage: 'https://docs.gullychain.xyz/mcp-server/',
    description: 'Gully MCP: read-only Model Context Protocol server for the Gully ecosystem (Gully Chain, Gully RPC, Gully Core, Holder Map, Gully Security). Nothing signs or sends.' },
  { repo: 'gully-devtools', product: 'labs', title: ['Gully for', 'developers.'], line: 'The gully CLI, a VS Code and Cursor extension, a GitHub App and a desktop app. Not on npm yet: run it from a checkout.',
    panel: 'What is inside', tag: 'NOT ON NPM YET', steps: [['terminal', 'gully CLI', 'from a checkout'], ['code', 'VS Code + Cursor', 'extension'], ['git-pull-request', 'GitHub App', 'handler'], ['monitor', 'Desktop app', 'Tauri']],
    what: 'Gully for developers: the `gully` CLI, a VS Code / Cursor extension, a GitHub App handler and a Tauri desktop app. TypeScript, MIT.', install: 'git clone https://github.com/gully-labs/gully-devtools && cd gully-devtools && npm install && npm run build', first: 'node packages/cli/dist/src/bin.js --help', firstNote: 'the gully command',
    links: ['docs-chain', 'site', 'x', 'github'], badges: { license: 'license' }, topics: ['cli', 'vscode-extension', 'cursor', 'github-app', 'tauri', 'developer-tools', 'typescript', 'gully-chain', 'gully-labs', 'web3'], homepage: 'https://docs.gullychain.xyz/',
    description: 'Gully devtools: the gully CLI, a VS Code / Cursor extension, a GitHub App and a desktop app. MIT' },
  { repo: 'gully-core-sdk', product: 'core', title: ['Build on', 'Gully Core.'], line: 'SDK, CLI and app template for Gully Core on Anubis, Robinhood Chain, Base, BNB Chain, Kinetiq Elysium and Gully Chain Testnet.',
    panel: 'How it works', panelRight: 'npm 0.3.1', steps: [['package', 'npm i @gullylabs/core-sdk', 'ESM + CommonJS, typed'], ['book-open-text', 'One address book', 'every Gully Core chain'], ['flask-conical', 'Simulate first', 'every CLI send'], ['wallet', 'Your user signs', 'keystore or hardware wallet']],
    what: 'TypeScript tools for [Gully Core](https://gullycore.xyz): the SDK, the `gullycore` CLI and an app template for a DEX or a launchpad. MIT.', install: 'npm i @gullylabs/core-sdk viem', first: 'npm create @gullylabs/core-app@latest my-app', firstNote: 'scaffold a DEX or a launchpad app',
    links: ['site', 'app', 'docs', 'x', 'github', 'npm'], badges: { npm: '@gullylabs/core-sdk', license: 'license', ci: 'ci.yml' }, topics: ['gully-core', 'sdk', 'cli', 'typescript', 'viem', 'dex', 'launchpad', 'defi', 'evm', 'base', 'bnb-chain', 'gully-labs'], homepage: 'https://docs.gullycore.xyz',
    description: 'Gully Core SDK, CLI and app template (MIT): @gullylabs/core-sdk, @gullylabs/core-cli, @gullylabs/create-core-app' },
  { repo: 'swoop-mobile', product: 'swoop', title: ['Swoop Ads in phone', 'apps and games.'], line: 'Native SDKs for Android, iOS, React Native and Unity. Not published yet: build from a checkout.',
    panel: 'How it works', tag: 'NOT PUBLISHED', steps: [['smartphone', 'Add the SDK', 'Android, iOS, RN, Unity'], ['panel-top', 'The slot fits or collapses', 'exact size or nothing'], ['eye', 'Counted only when seen', 'half on screen'], ['ban', 'No ads on no-ad screens', 'your rules win']],
    what: 'Native Swoop Ads SDKs for phone apps and games: Kotlin, Swift, React Native and Unity. **Not published** to any registry yet. MIT.', install: 'git clone https://github.com/gully-labs/swoop-mobile && cd swoop-mobile/android', first: 'gradle test :sample:assembleDebug', firstNote: 'builds the Android library and sample app (Gradle 8+, JDK 17)',
    links: ['site', 'docs-mobile', 'app', 'bot', 'github'], badges: { license: 'license' }, topics: ['swoop-ads', 'ads-sdk', 'android', 'ios', 'react-native', 'unity', 'kotlin', 'swift', 'mobile-ads', 'gully-labs'], homepage: 'https://docs.swoopads.xyz/mobile/',
    description: 'Swoop Ads: mobile SDKs for Android, iOS, React Native and Unity. Not published yet. MIT' },
  { repo: 'gully-id-sdk', product: 'id', title: ['Sign in with Gully,', 'in a few lines.'], line: 'The typed Gully ID client, Gully Wallet for web apps and a starter app. MIT.',
    panel: 'How it works', panelRight: 'npm 0.1.0', steps: [['key-round', 'Passkey or email', 'sign-in options'], ['user-round', 'One Gully ID', 'shared profile'], ['wallet', 'Gully Wallet', 'EIP-1193 + EIP-6963'], ['app-window', 'Back in your app', 'OpenID Connect + PKCE']],
    what: 'The source of the Gully ID packages: `@gullylabs/id` (sign-in client), `@gullylabs/wallet` and `create-gully-app`. MIT.', install: 'npm i @gullylabs/id', first: 'GullyID.renderSignIn(element)', firstNote: 'draws the sign-in entry ([guide](https://gullyid.xyz/developers/sign-in-with-gully))',
    links: ['site', 'docs', 'bot', 'github', 'npm'], badges: { npm: '@gullylabs/id', license: 'license' }, topics: ['gully-id', 'authentication', 'passkeys', 'webauthn', 'oidc', 'wallet', 'eip-1193', 'eip-6963', 'typescript', 'sdk', 'gully-labs'], homepage: 'https://gullyid.xyz/developers',
    description: 'Gully ID SDKs: @gullylabs/id, @gullylabs/wallet, create-gully-app (MIT)' },
  { repo: 'sdk', product: 'labs', title: ['Gully Labs SDKs', 'on npm.'], line: 'Widgets, Holder Map, Gully Security and kre8 embeds for your app. TypeScript, MIT.',
    panel: 'Packages', panelRight: 'npm 0.1.0', steps: [['package', '@gullylabs/widgets', 'tracker + Holder Map'], ['shield-check', '@gullylabs/security', 'scan-a-token client'], ['clapperboard', '@gullylabs/kre8-embed', 'coin card, player'], ['megaphone', '@gullylabs/ads', 'beta']],
    what: 'The Gully Labs packages on npm under `@gullylabs`: widgets, Holder Map, Gully Security and kre8 embeds. ESM + CommonJS with types. MIT.', install: 'npm i @gullylabs/widgets', first: "createHoldersClient().getMap('gully', '0x...')", firstNote: 'a Holder Map for a Gully Chain token, no key needed',
    links: ['site', 'docs-sdk', 'x', 'github', 'npm'], badges: { npm: '@gullylabs/widgets', license: 'license', ci: 'ci.yml' }, topics: ['gully-labs', 'sdk', 'typescript', 'react', 'widget', 'web-components', 'holder-map', 'tokenized-stocks', 'web3'], homepage: 'https://docs.gullylabs.xyz/sdk',
    description: 'Gully Labs SDKs: widgets, Holder Map, Gully Security and kre8 embeds on npm under @gullylabs. MIT' },
  { repo: 'gully-game-sdk', product: 'studio', title: ['A Unity SDK for', 'Gully games.'], line: 'Gully ID sign-in, Gully Chain reads, Gully Pay x402 pay-per-call and Gully Arcade scores. Work in progress, on testnet.',
    panel: 'How it works', panelRight: 'Testnet', steps: [['user-round', 'Sign in with Gully', 'OIDC + PKCE'], ['blocks', 'Gully Chain reads', 'testnet 485590'], ['credit-card', 'Pay per call', 'x402'], ['trophy', 'Arcade scores', 'attested on testnet']],
    what: 'A Unity 6 LTS client for the services Gully Studio games use. Work in progress (v0.1.0): Gully Chain and Arcade on testnet. MIT.', install: 'https://github.com/gully-labs/gully-game-sdk.git#v0.1.0', installNote: 'Package Manager > Add package from git URL', first: 'Samples > Arcade Quickstart', firstNote: 'import it from the package\'s Samples tab',
    links: ['site', 'docs', 'github'], badges: { license: 'license', ci: 'ci.yml' }, topics: ['unity', 'unity3d', 'sdk', 'gamedev', 'web3-games', 'oidc', 'x402', 'gully-chain', 'gully-studio', 'gully-labs'], homepage: 'https://gullystudio.xyz',
    description: 'Gully Studio: Unity client for Gully ID sign-in, Gully Chain reads, Gully Pay x402 pay-per-call and Gully Arcade score attestation. MIT' },
  { repo: 'gully-core', product: 'core', title: ['Launchpads and DEXes', 'on one shared core.'], line: 'The Gully Core Solidity contracts: core, router, hooks, launch kit, lockers, orders and vaults.',
    panel: 'What is inside', steps: [['layers', 'Settlement core', 'one shared core'], ['rocket', 'Launch kit', 'launchpads, lockers'], ['arrow-left-right', 'Router + orders', 'fills, limit, DCA'], ['vault', 'Managed vaults', 'liquidity rewards']],
    what: 'The Solidity contracts of [Gully Core](https://gullycore.xyz), with tests, deploy scripts and the public deployment records. Forked from PancakeSwap Infinity. GPL-2.0-or-later.', install: 'git clone --recurse-submodules https://github.com/gully-labs/gully-core.git', first: 'cd gully-core/packages/<package> && forge test --threads 1', firstNote: 'Foundry 1.8.1',
    links: ['site', 'app', 'docs', 'x', 'github'], badges: { license: 'license', ci: 'ci.yml' }, topics: ['gully-core', 'solidity', 'dex', 'launchpad', 'amm', 'hooks', 'foundry', 'defi', 'evm', 'gully-labs'], homepage: 'https://gullycore.xyz',
    description: 'Gully Core: launchpads, DEXes and markets on one shared core, live on Anubis, Robinhood Chain, Base, BNB Chain, Kinetiq Elysium and Gully Chain Testnet' },
];

const out = [];
for (const o of OWNED) out.push({ org: 'gully-labs', kind: 'owned', pushedAt: M[o.repo].pushedAt, ...o });
for (const [repo, product, title, line, role, topics, homepage] of FORKS) {
  const m = M[repo]; if (!m) throw new Error('no meta ' + repo);
  const up = `${m.parent.owner.login}/${m.parent.name}`;
  const licM = m.description.match(/\(([A-Za-z0-9.\- ]+)\)\s*$/); const lic = licM && !/no licence/i.test(licM[1]) ? licM[1] : null;
  const ph = PRODUCT_HOST[product];
  out.push({
    org: 'gully-labs', kind: 'fork', repo, product, pushedAt: m.pushedAt, title, line,
    fork: { upstream: up, owner: m.parent.owner.login, licence: lic },
    panel: 'Where it fits', panelRight: ['chain', 'multisig'].includes(product) ? 'Gully Chain Testnet' : '',
    steps: [['git-fork', `Fork of ${up}`.length > 34 ? `Fork of ${m.parent.name}` : `Fork of ${up}`, lic ? `${lic} licence kept` : 'upstream terms kept'], role, [ph[0], `Part of ${ph[1]}`, ph[2]], (product === 'rpc' ? ['app-window', 'Gully RPC app', DOCS[product]] : ['book-open', 'Docs', DOCS[product]])],
    topics: [...new Set([...topics, 'gully-labs'])].slice(0, 12),
    homepage: homepage || m.homepageUrl,
    description: (product === 'multisig' ? m.description.replace(/^Gully Chain: (Gully Safe: )?/, 'Gully Multisig: ') : m.description).replace(/Gully Safe/g, 'Gully Multisig').replace("Built on PancakeSwap Infinity's audited core.", '').trim(),
  });
}
out.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
writeFileSync('repos.json', JSON.stringify(out, null, 1));
console.log(out.length, out.map((r) => r.repo).join(' '));
