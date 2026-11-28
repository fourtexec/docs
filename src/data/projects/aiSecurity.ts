import type { ProjectDoc } from '../../types/docs';

export const AI_SECURITY_PROJECTS: ProjectDoc[] = [
  {
    slug: 'shodan-mcp',
    index: '07',
    name: 'shodan-mcp',
    repoName: 'fourtexec/shodan-mcp',
    repoUrl: 'https://github.com/fourtexec/shodan-mcp',
    category: 'ai-security',
    categoryLabel: 'AI & Security',
    status: 'Active',
    language: 'Rust',
    license: 'Open Source',
    branch: 'main',
    tagline: 'Zero-API-key Shodan first-page CLI scraper and MCP JSON-RPC 2.0 server in Rust',
    summary:
      'Dual-binary Rust toolkit (shodan-rs CLI and shodan-mcp stdio MCP server) that parses first-page shodan.io/search HTML and /search/facet IP listings without requiring a Shodan API key. Outputs formatted tables, JSON, or CSV, auto-installs into OpenCode configs with .bak backups, and works with Claude Desktop.',
    stack: ['Rust 2024', 'MCP JSON-RPC 2.0', 'stdio', 'reqwest', 'scraper', 'clap', 'OpenCode', 'Claude Desktop'],
    quickInstall: {
      label: 'Build both Rust binaries and auto-install into OpenCode',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/shodan-mcp.git
cd shodan-mcp
cargo build --release
# Produces target/release/shodan-rs and target/release/shodan-mcp
./target/release/shodan-rs install`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/shodan-mcp (crate shodan-rs 0.1.0, Rust 2024)' },
      { key: 'Compiled binaries', value: 'target/release/shodan-rs (CLI), target/release/shodan-mcp (MCP stdio server)' },
      { key: 'MCP protocol', value: 'Model Context Protocol (JSON-RPC 2.0 over stdio, 2024-11-05)' },
      { key: 'API key required', value: 'No (first-page HTML + facet parser; optional session cookie for filters)' },
      { key: 'Output formats', value: 'Terminal table, JSON (--json), CSV (--csv FILE), file (-o FILE)' },
      { key: 'Environment variable', value: 'SHDN_COOKIE (session cookie string for filter operators)' },
    ],
    sections: [
      {
        id: 'cli-usage-flags',
        title: 'CLI usage, extracted fields, and complete flag reference',
        paragraphs: [
          '`shodan-rs` always requests `page=1` of `shodan.io/search` (or switches to `/search/facet?facet=ip` on `--facet` or when temporary rate-limiting hits). Each parsed result card extracts 12 structured fields: `ip`, `port`, `scheme`, `title`, `hostnames`, `org`, `country`, `city`, `tags`, `timestamp`, `link`, and `banner`.',
        ],
        codeBlocks: [
          {
            label: 'Common shodan-rs CLI invocations',
            language: 'bash',
            code: `# Free-text search (works anonymously without login or cookie)
./target/release/shodan-rs ollama

# JSON array directly to stdout (pipeable to jq)
./target/release/shodan-rs "openssh" --json

# Save formatted table to text file AND export CSV simultaneously
./target/release/shodan-rs "nginx" -o result.txt --csv result.csv

# Route requests through an HTTP proxy
./target/release/shodan-rs ollama --proxy http://127.0.0.1:8080

# Facet mode: retrieve IP counts with filter operators, bypassing search page limits
./target/release/shodan-rs 'port:11434 product:"Ollama"' --facet

# Filtered full-card search using a logged-in Shodan browser cookie
export SHDN_COOKIE='session=...; ...'
./target/release/shodan-rs 'port:11434 product:"Ollama"'`,
          },
        ],
        table: {
          headers: ['CLI Flag', 'Effect'],
          rows: [
            ['`--json`', 'Emit structured JSON array instead of an ASCII table'],
            ['`--csv FILE`', 'Write parsed results to a CSV file in addition to stdout'],
            ['`-o, --out FILE`', 'Write primary stdout output (table or JSON) to a file'],
            ['`--cookie COOKIE`', 'Pass Shodan session cookie header (alternative to `SHDN_COOKIE` env var)'],
            ['`--facet`', 'Force `/search/facet?facet=ip` mode returning `[{ip, count}]` without login or page limits'],
            ['`--proxy URL`', 'Send scraping requests through an HTTP proxy URL'],
          ],
        },
      },
      {
        id: 'shodan-limits-cookies',
        title: 'How Shodan anonymous limits, filters, and fallback work',
        paragraphs: [
          'Understanding what `shodan.io` serves with and without a session cookie helps avoid unexpected empty results or login prompts.',
        ],
        table: {
          headers: ['Query Type', 'Anonymous Behavior (No Cookie)', 'Recommended Strategy'],
          rows: [
            ['Free-text (`query=ollama&page=1`)', 'HTTP 200: returns first-page result cards (up to 10 cards + total count)', 'Run directly without cookie'],
            ['Filter operators (`port:`, `product:`, `country:`) on `/search`', 'Returns `Please log in to use search filters`', 'Use `--facet` for anonymous IP counts, OR supply `SHDN_COOKIE` for full banner cards'],
            ['Facet endpoint (`/search/facet?query=...&facet=ip`)', 'HTTP 200: returns IP + count list even with filter operators and without login', 'Triggered automatically when `/search` hits `Search usage limit reached`, or forced via `--facet`'],
          ],
        },
        note: {
          title: 'Obtaining SHDN_COOKIE and handling throttling',
          body: 'To copy your session cookie for filtered full-card queries: sign into `shodan.io` -> open DevTools -> Network -> select any `shodan.io` request -> copy the `Cookie` request header into `export SHDN_COOKIE=...`. If Shodan temporarily returns `Search usage limit reached`, that is IP-based throttling; `shodan-rs` automatically falls back to facet IPs and full search resumes after a short pause.',
        },
      },
      {
        id: 'opencode-claude-mcp',
        title: 'OpenCode installer, Claude Desktop, and MCP JSON-RPC tools',
        paragraphs: [
          '`shodan-rs install` safely merges `mcp.servers.<name>` into your OpenCode config without altering unrelated keys, automatically creating a `.bak` backup file first. By default it points to the sibling `shodan-mcp` binary next to `shodan-rs`. Verify installation afterward with `opencode2 mcp list`.',
        ],
        table: {
          headers: ['MCP Tool', 'Arguments', 'Return Value'],
          rows: [
            ['`shodan_search`', '`query` (required), `cookie?`, `proxy?`', 'JSON array of parsed `page=1` result cards; automatically falls back to facet IPs if Shodan rate-limits'],
            ['`shodan_facet`', '`query` (required), `cookie?`, `proxy?`', 'JSON array of `{ ip, count }` objects; supports Shodan filter operators with no login or page limit'],
          ],
        },
        codeBlocks: [
          {
            label: 'Automatic OpenCode installer subcommands',
            language: 'bash',
            code: `shodan-rs install                                              # Merge into ./opencode.json
shodan-rs install --config /path/to/opencode.json              # Specific config file
shodan-rs install --global                                     # Global OpenCode config
shodan-rs install --bin /usr/local/bin/shodan-mcp --name shodan
shodan-rs install --config ./opencode.json --dry-run           # Preview without writing
shodan-rs install --config ./opencode.json --uninstall         # Remove MCP server entry`,
          },
          {
            label: 'Manual configuration for OpenCode (opencode.jsonc) and Claude Desktop',
            language: 'json',
            code: `// OpenCode V2 (opencode.jsonc):
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "shodan": {
        "type": "local",
        "command": ["/path/to/shodan-mcp/target/release/shodan-mcp"]
      }
    }
  }
}

// Claude Desktop (claude_desktop_config.json):
{
  "mcpServers": {
    "shodan": {
      "command": "/path/to/shodan-mcp/target/release/shodan-mcp",
      "args": []
    }
  }
}`,
          },
          {
            label: 'Manual stdio JSON-RPC 2.0 smoke test',
            language: 'bash',
            code: `printf '%s\\n' \\
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"0"}}}' \\
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \\
  | ./target/release/shodan-mcp`,
          },
        ],
      },
    ],
  },
  {
    slug: 'freehistoria',
    index: '08',
    name: 'FREEHISTORIA',
    repoName: 'fourtexec/FREEHISTORIA',
    repoUrl: 'https://github.com/fourtexec/FREEHISTORIA',
    websiteUrl: 'https://fourtexec.site/FREEHISTORIA/',
    category: 'ai-security',
    categoryLabel: 'AI & Security',
    status: 'Active',
    language: 'JavaScript',
    license: 'AGPL-3.0-or-later',
    branch: 'main',
    tagline: 'Zero-dependency open-source historical grand-strategy web game based on OpenHistoria',
    summary:
      'A free AGPL-3.0 alternative to PaxHistoria running on Node.js 22.18+ with zero npm packages. Features a calendar spanning -999999 to 999999, Cliopatria & modern 2025/2026 atlases with Wikidata dossiers, 6-action turn planning, rule-based or Ollama/BYOK AI diplomacy, multiplayer rooms with matchmaking, and a versioned Scenario Workshop.',
    stack: [
      'JavaScript (ESM)',
      'Node.js 22.18+',
      'SQLite (built-in)',
      'Cliopatria & Wikidata',
      'Ollama / BYOK AI',
      'Multiplayer Rooms',
    ],
    quickInstall: {
      label: 'Run local web panel and API server (requires Node.js 22.18+ and tar; zero npm install)',
      language: 'sh',
      code: `git clone https://github.com/fourtexec/FREEHISTORIA.git
cd FREEHISTORIA
npm run dev
# Web panel: http://localhost:5173
# API server: http://127.0.0.1:8787`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/FREEHISTORIA' },
      { key: 'Runtime requirement', value: 'Node.js >= 22.18.0 and tar (zero third-party npm dependencies)' },
      { key: 'Local & LAN scripts', value: 'npm run dev (loopback) | npm run lan (LAN) | ./start.sh [--api-only]' },
      { key: 'Historical datasets', value: '13,797 Cliopatria rows (1,637 polities), 54 Basemaps, 2025 (258) & 2026 (260) modern maps' },
      { key: 'Persistence & crypto', value: 'SQLite in DATA_DIR, scrypt password hashing, AES-256-GCM key vault (provider.key)' },
      { key: 'License', value: 'AGPL-3.0-or-later' },
    ],
    sections: [
      {
        id: 'gameplay-workshop',
        title: 'Gameplay mechanics, historical calendar, and Scenario Workshop',
        paragraphs: [
          'FREEHISTORIA runs completely free and offline-capable using deterministic rules—no paid AI API is required. Start in any year from `-999999` to `999999` (year `1 BCE` advances directly to `1 CE`). Dates inside the Cliopatria span use exact historical borders; earlier dates snap to the nearest of 54 Historical Basemaps slices; 2025 and 2026 ship dedicated modern country and regional directories (5,217 and 5,276 regions respectively); later dates use the 2026 map while preserving your exact chosen start year.',
        ],
        bullets: [
          'Turn Planning: execute one decree immediately or queue up to 6 actions in a single turn plan (validated atomically before saving). Single-player steps support day, week, month, quarter, or year; multiplayer rooms share a single round length.',
          'Infrastructure & Core Actions: valid server actions are `trade`, `reform`, `diplomacy`, and `unite`. Roads increase trade revenue; academies boost institutional reforms; five difficulty levels scale starting treasury and public support.',
          'Free-Form Decrees & Negotiations: in free rule mode, free-form decrees parse 7 action types via keywords and delegations respond deterministically based on bilateral relations, proposing multi-turn joint projects with visible costs. With Ollama or a configured AI provider, single-player delegations can upgrade to stateful LLM conversations.',
          'Scenario Workshop: configure start year, recommended nation, description, difficulty, and goals. Drafts save in browser storage; signed-in authors publish immutable versions to the connected server. Players can launch older versions, fork scenarios, favorite them, or click "Play with others" to open a multiplayer room prefilled with the scenario.',
        ],
      },
      {
        id: 'multiplayer-matchmaking',
        title: 'Multiplayer rooms, LAN play, and AI billing modes',
        paragraphs: [
          'All players in a room sign into accounts on the same API server. The host selects year, nation, and round duration, then shares the invite code or lobby link (or marks the room "Open for matchmaking" to appear in public discovery filtered by year range, free seats, and AI mode). Rooms require at least 2 players to start, advance the shared calendar after the last player in join order finishes their turn, and keep private diplomatic threads separate from turn state.',
        ],
        bullets: [
          'Home LAN mode: run `npm run lan` (instead of loopback-bound `npm run dev`) and open the printed LAN address on both devices (requires `WEB_PORT` 5173 and `API_PORT` 8787 reachable).',
          'Host-paid AI rooms: before starting, the host can choose Free mode or "I pay for all players\' AI" using only the host\'s configured provider with a strict total call cap. Failed calls count toward the cap; retried identical turns never double-charge; once exhausted, normal rule-based turns continue uninterrupted. Replacing or deleting the host\'s key disables AI for existing rooms.',
        ],
      },
      {
        id: 'self-hosting-env',
        title: 'Self-hosting, environment variables, and backup safety',
        paragraphs: [
          '`./start.sh` builds the static web bundle into `dist/` and serves both the web UI and API from a single Node process (default `127.0.0.1:8787`). Pass `./start.sh --api-only` when serving the static panel separately (for example from static hosting configured with `API_URL`). Both modes load `.env` automatically.',
        ],
        codeBlocks: [
          {
            label: 'Production .env behind an HTTPS reverse proxy',
            language: 'dotenv',
            code: `API_HOST=127.0.0.1
API_PORT=8787
DATA_DIR=./data
ALLOWED_ORIGINS=https://fourtexec.site,https://game.example.org

# Optional: only set TRUSTED_PROXY if your reverse proxy overwrites X-Real-IP
# TRUSTED_PROXY=127.0.0.1

# Optional: replace built-in 5-minute captcha with Cloudflare Turnstile
# TURNSTILE_SITE_KEY=...
# TURNSTILE_SECRET_KEY=...

# Optional: enable server-side Ollama free-form decrees & diplomacy
# OLLAMA_URL=http://127.0.0.1:11434
# OLLAMA_MODEL=qwen2.5:7b

# Optional: allowlist additional custom AI provider base URLs (comma-separated)
# PROVIDER_ENDPOINTS=https://my-gateway.example.org/v1/chat/completions`,
          },
          {
            label: 'Production launch, API-only launch, and tests',
            language: 'sh',
            code: `./start.sh                # Build static web + serve web & API on port 8787
./start.sh --api-only     # Serve API only (pair with static frontend)
npm test                  # Run built-in Node test suite (tests/*.test.js)

# Rebuild historical / modern atlas datasets (optional):
python3 scripts/import-cliopatria.py cliopatria.geojson.zip
python3 scripts/import-modern.py /tmp/freehistoria-atlas
node scripts/refresh-facts.js`,
          },
        ],
        note: {
          title: 'Critical backup rule: always back up DATA_DIR/provider.key with SQLite',
          body: 'User passwords are salted with `scrypt` (30-day revocable sessions), and saved BYOK AI provider keys are encrypted server-side with AES-256-GCM using `DATA_DIR/provider.key`. Back up a consistent SQLite snapshot together with `DATA_DIR/provider.key` (kept strictly outside public source trees), or saved keys cannot be decrypted after recovery.',
          tone: 'warning',
        },
      },
      {
        id: 'ai-providers-byok',
        title: 'AI providers: Ollama and Bring-Your-Own-Key (BYOK)',
        paragraphs: [
          'In the "AI Provider" menu, players can configure Chat Completions, Anthropic Messages, Gemini, or a custom JSON HTTP POST endpoint (`{{prompt}}`, `{{model}}`, header prefix, and JSON response path such as `choices.0.message.content`). Built-in allowlisted endpoints include OpenAI, Anthropic, Gemini, OpenRouter, Groq, Mistral, and DeepSeek; server admins can extend the list with `PROVIDER_ENDPOINTS`.',
        ],
        bullets: [
          'Guest vs Account keys: guests keep a personal key only in browser memory until the tab closes; signed-in accounts store keys encrypted on the server (the browser never receives the plaintext secret back) and all AI requests execute server-side.',
          'Server-authoritative validation: AI responses only resolve into one of the four game actions plus narrative flavor; action costs, union requirements, turn order, and state transitions are always enforced by the game server.',
        ],
      },
      {
        id: 'http-api-reference',
        title: 'Complete REST API reference',
        paragraphs: [
          'Campaign endpoints accept `Authorization: Bearer <64-lowercase-hex-key>` (in guest mode, the browser generates a random 256-bit key per API server in `localStorage`); account and multiplayer endpoints use the session Bearer token. Optimistic concurrency uses `expectedTurn` (campaigns) and `revision` (rooms), returning HTTP `409` on conflict.',
        ],
        table: {
          headers: ['Endpoint', 'Purpose & Required Fields'],
          rows: [
            ['`GET /v1/health`', 'Unauthenticated server availability probe'],
            ['`GET /v1/auth/challenge`', 'Fetch built-in one-time captcha challenge (valid 5 min)'],
            ['`POST /v1/auth/register`, `/login`, `/logout`', 'Username, password, captcha verification / revoke active session'],
            ['`GET /v1/me`, `POST /v1/me`', 'Read or update synced theme, campaign storage mode, AI settings, and matchmaking filters'],
            ['`GET /v1/campaigns`, `POST /v1/campaigns`', 'List or create campaign (`year`, `nation`, optional UUID v4 `id` for idempotent retry)'],
            ['`GET /v1/campaigns/{id}`, `POST .../turns`', 'Fetch state/chronicle; execute turn with `expectedTurn`, `action` (`trade`/`reform`/`diplomacy`/`unite`), and `target`'],
            ['`GET /v1/rooms`, `POST /v1/rooms`', 'List joined rooms or create a multiplayer room'],
            ['`GET /v1/rooms/discover`, `POST /v1/rooms/match`', 'Browse open rooms (`minYear`, `maxYear`, `seats`, `billing`) or auto-match (`filters`, `requestId`)'],
            ['`POST /v1/rooms/preview`, `/join`, `/{id}/start`, `/{id}/turns`', 'Inspect invite, join with `name` + `nation`, start or submit turn with current `revision`'],
            ['`GET /v1/history?year=Y&nation=N&facts=1`', 'Historical borders, provenance metadata, and 7-day SQLite-cached Wikidata dossiers'],
            ['`GET /v1/history/person/{Wikidata-QID}`', 'Ruler biography, offices, titles, dynasty, and dates from Wikidata'],
          ],
        },
      },
    ],
  },
  {
    slug: 'ollamacommons',
    index: '10',
    name: 'Ollama Commons',
    repoName: 'fourtexec/ollamacommons',
    repoUrl: 'https://github.com/fourtexec/ollamacommons',
    category: 'ai-security',
    categoryLabel: 'AI & Security',
    status: 'Active',
    language: 'HTML / Python',
    license: 'Open Source',
    branch: 'ghpages',
    websiteUrl: 'https://ollama.fourtexec.site/',
    tagline: 'Zero-dependency self-hostable directory and opt-in YAML updater for Ollama endpoints',
    summary:
      'A free, zero-dependency static directory and Python 3.10+ opt-in registry synchronizer for listing Ollama-compatible inference endpoints. Search configured servers, tags, and model catalogs, expand full model lists, and copy OpenAI-compatible /v1/ base URLs directly from the browser.',
    stack: ['HTML / CSS / JS', 'Node.js 18+ Builder', 'YAML', 'Python 3.10+ (PyYAML)', 'GitHub Contents API'],
    quickInstall: {
      label: 'Run directory locally or build standalone HTML bundle (Node 18+, zero npm install)',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/ollamacommons.git
cd ollamacommons
npm start          # Serve locally on http://localhost:3000
npm run build      # Build self-contained index.html and ollama-commons.html`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/ollamacommons (branch ghpages)' },
      { key: 'Hosted directory', value: 'https://ollama.fourtexec.site/ (reads /servers.yaml)' },
      { key: 'Frontend runtime', value: 'Node.js >= 18 (zero npm packages; zero database or accounts)' },
      { key: 'Updater runtime', value: 'Python 3.10+ with PyYAML (update_servers.py)' },
      { key: 'Build outputs', value: 'Self-contained index.html and ollama-commons.html' },
      { key: 'Opt-in feed config', value: 'optin_sources.yaml (strict HTTPS + explicit opt_in: true required)' },
    ],
    sections: [
      {
        id: 'overview-disclaimer',
        title: 'How Ollama Commons works',
        paragraphs: [
          'Ollama Commons is lightweight directory software—not a hosted GPU cluster. The static browser UI fetches `https://ollama.fourtexec.site/servers.yaml` directly and never probes, connects to, or pings the listed Ollama servers from visitors\' browsers.',
          'Users can filter entries by server name, region, tags, or listed model names, expand each server\'s complete `models` array, and copy an OpenAI-compatible `/v1/` base URL with one click for use in OpenCode, Cursor, Continue, or custom SDK clients.',
        ],
        note: {
          title: 'Directory policy and placeholder notice',
          body: 'Any `.example.com` entries in templates are placeholders, not live GPU servers. Only list endpoints you operate yourself or have explicit operator permission to include.',
        },
      },
      {
        id: 'yaml-schema-reference',
        title: 'servers.yaml schema and field reference',
        paragraphs: [
          'The built-in zero-dependency YAML parser supports both block-list syntax (`- item`) and inline array syntax (`[a, b]`). Every entry requires a unique `id`, human-readable `name`, and absolute HTTP or HTTPS `url` (URLs containing embedded `user:pass@` credentials are rejected).',
        ],
        table: {
          headers: ['Field', 'Required', 'Type & Behavior'],
          rows: [
            ['`id`', 'Yes', 'Unique case-insensitive identifier (deduplicated during feed merges)'],
            ['`name`', 'Yes', 'Display name shown on the directory card'],
            ['`url`', 'Yes', 'Absolute `http://` or `https://` base URL (trailing slash stripped; `/v1/` generated automatically)'],
            ['`models`', 'Optional', 'List of available Ollama model tags (drives model search and expandable model list)'],
            ['`description` / `region`', 'Optional', 'Hardware/usage notes and geographic region label'],
            ['`tags`', 'Optional', 'List of searchable tags (e.g. `[community, gpu]`)'],
            ['`free` / `featured` / `example`', 'Optional', 'Boolean flags for free-tier filtering, featured pin priority, and example markers'],
            ['`opt_in`', 'Required in external feeds', 'Must be boolean `true` for `update_servers.py` to accept an entry from an external feed'],
          ],
        },
        codeBlocks: [
          {
            label: 'Complete servers.yaml entry example',
            language: 'yaml',
            code: `servers:
  - id: my-ollama
    name: My Ollama Server
    url: https://ollama.example.com
    description: Community inference node running quantized coding models.
    region: US East
    free: true
    opt_in: true
    tags: [community, gpu]
    models: [qwen2.5-coder:7b, llama3.2:latest]
    featured: true
    example: false`,
          },
        ],
      },
      {
        id: 'optin-updater-cli',
        title: 'Hourly opt-in registry updater (update_servers.py)',
        paragraphs: [
          '`update_servers.py` reads HTTPS YAML feeds declared in `optin_sources.yaml`, validates each feed response (2 MB max download size, 20-second timeout), accepts ONLY entries where `opt_in: true` AND the endpoint resolves to a public host (rejecting `localhost`, `.local`, `.internal`, and RFC1918/private IPs), deduplicates by case-folded `id` and canonicalized URL, and commits to GitHub only when the rendered YAML actually changes.',
          'The script never queries Shodan, never scans IP ranges, and never probes discovered endpoints.',
        ],
        codeBlocks: [
          {
            label: 'Install Python requirements and run the opt-in sync updater',
            language: 'bash',
            code: `python3 -m pip install -r requirements.txt

# Fine-grained GitHub token with Contents: read/write on fourtexec/ollamacommons
export GITHUB_TOKEN="<your-fine-grained-token>"

python3 update_servers.py --dry-run   # Preview feeds without writing or committing
python3 update_servers.py --once      # Single merge + commit pass
python3 update_servers.py             # Immediate pass, then repeat every 60 minutes`,
          },
        ],
        table: {
          headers: ['Environment Variable', 'Default', 'Purpose'],
          rows: [
            ['`GITHUB_TOKEN`', 'Prompted securely via `getpass` if unset', 'Fine-grained PAT (`Contents: Read and write`) used to read and commit `servers.yaml`'],
            ['`GITHUB_OWNER`', '`fourtexec`', 'Target GitHub repository owner'],
            ['`GITHUB_REPO`', '`ollamacommons`', 'Target GitHub repository name'],
            ['`GITHUB_BRANCH`', 'Auto-detected repository default branch', 'Override branch target for commits'],
            ['`GITHUB_REGISTRY_PATH`', '`servers.yaml`', 'Path to the YAML file inside the repository'],
          ],
        },
      },
      {
        id: 'self-hosting-security',
        title: 'Self-hosting and trust model',
        paragraphs: [
          'Running `npm run build` produces a standalone single-file `index.html` plus `ollama-commons.html`. Because the frontend fetches its live YAML list from `servers.yaml`, anyone trusting the directory implicitly trusts the maintainers of that YAML host.',
        ],
        bullets: [
          'Never hardcode `GITHUB_TOKEN` inside `update_servers.py` or commit tokens into git.',
          'Only add feed URLs to `optin_sources.yaml` over `https://` when operators explicitly consent to public listing.',
          'When pointing OpenAI-compatible clients at a community endpoint, treat prompt payloads as visible to that endpoint\'s operator—never send secrets, credentials, or private source code to untrusted third-party GPU nodes.',
        ],
      },
    ],
  },
];
