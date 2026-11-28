import type { GuideDoc } from '../types/docs';

export const GUIDES: GuideDoc[] = [
  {
    slug: 'team-conventions',
    index: '01',
    title: 'Team & Architecture',
    subtitle: 'How fourtexec builds, integrates, and ships software',
    summary:
      'Meet the people behind fourtexec, explore how all ten repositories fit together across Rust, Kotlin, Qt/Wayland, and zero-dependency web tooling, and review our licensing and contribution standards.',
    sections: [
      {
        id: 'team-roster',
        title: 'Team members and focus areas',
        paragraphs: [
          'fourtexec is an independent open-source team publishing systems utilities, native Android applications, a Wayland desktop environment, and zero-dependency web software under `github.com/fourtexec`.',
        ],
        table: {
          headers: ['Member', 'Role', 'Primary Focus Areas'],
          rows: [
            ['photon444', 'Founder / Systems', 'Architecture, Rust tools (`nash`, `reaven`, `shodan-mcp`), Wayland compositor (`NewTeller`), infrastructure'],
            ['Lexus', 'Vibecoder', 'Rapid prototyping, frontend experiments, web tooling'],
            ['Za kotov', 'Tester / Coder', 'Quality assurance, regression checks, application features'],
            ['DANYA', 'Developer', 'Client engineering, features, open-source maintenance'],
          ],
        },
      },
      {
        id: 'ecosystem-map',
        title: 'Cross-project ecosystem architecture',
        paragraphs: [
          'Although every fourtexec repository builds and runs independently, several projects share foundational components, protocols, or design systems.',
        ],
        table: {
          headers: ['Project', 'Primary Stack', 'License', 'Ecosystem Connections'],
          rows: [
            ['MESHFOSS', 'Kotlin / Jetpack Compose / Retrofit', 'GPL-3.0', 'Native Android MESH client; shares API/CDZ spec with MESHFOSS Web and Desktop shell'],
            ['MESHFOSS Web', 'ES Modules / WebGL2 / Node 18+', 'GPL-3.0', 'Ports `MeshCore.kt`/`Cdz.kt` to browser; consumes Lucide icons from `IconKit`'],
            ['nash', 'Rust (`libc` + `rustix`)', 'MIT', 'Standalone POSIX/bash/zsh-compatible shell for Linux, macOS, and Android Termux'],
            ['NewTeller', 'C++20 / Qt 6 / QML / wlroots / Rust', 'MIT', 'Complete Wayland desktop session; bundles and overrides icons from `IconKit`'],
            ['Reaven', 'Rust (`rustls`/`x11rb`) + Android Compose', 'MIT', 'Self-hosted WSS remote desktop, shell, file transfer, and webcam operator'],
            ['Uxaoro Android', 'Kotlin / Jetpack Compose / WebRTC', 'MIT', 'Local-first E2EE mobile client for `api.fourtexec.site`'],
            ['shodan-mcp', 'Rust (`reqwest` / `scraper` / MCP)', 'Open Source', 'Zero-API-key Shodan CLI & MCP stdio server for OpenCode and Claude Desktop'],
            ['FREEHISTORIA', 'ES Modules / Node 22.18+ / SQLite', 'AGPL-3.0-or-later', 'Grand-strategy game with optional Ollama or BYOK LLM integration'],
            ['IconKit', '9,404 Static & SMIL SVG assets', 'MIT / ISC', 'Shared icon catalog consumed by NewTeller and MESHFOSS Web'],
            ['Ollama Commons', 'Static HTML / Node 18+ / Python 3.10+', 'Open Source', 'Zero-dependency directory of opt-in Ollama-compatible inference endpoints'],
          ],
        },
      },
      {
        id: 'engineering-principles',
        title: 'Engineering principles and technical standards',
        paragraphs: [
          'Every repository adheres to a small set of architectural invariants designed to keep software fast, inspectable, and resilient over time.',
        ],
        bullets: [
          'Minimal runtime dependencies: `nash` depends only on `libc`/`rustix`; `Reaven` compiles into a zero-shared-library static musl binary; `MESHFOSS Web`, `FREEHISTORIA`, and `Ollama Commons` run with zero npm dependencies; `NewTeller` renders QML directly without embedding Chromium.',
          'Explicit contracts over hidden scraping: `MESHFOSS` enforces Retrofit + Gson DTOs with zero background WebViews; `Uxaoro Android` enforces named `apply`/`undo` parameters via pre-flight AST checks; `Reaven` documents every JSON WebSocket frame in `docs/PROTOCOL.md`.',
          'Deterministic offline verification: `MESHFOSS` and `MESHFOSS Web` ship offline demo modes, `NewTeller` verifies headless compositor frames via `grim` + `qml_smoke.py`, `Uxaoro` verifies Retrofit endpoints via `MockWebServer`, and `Reaven` verifies browser & Android wire formats automatically.',
          'User-owned infrastructure: self-hosted proxies (`MESHFOSS Web`), self-hosted relays (`Reaven`), self-hosted game servers (`FREEHISTORIA`), and strict opt-in feeds (`Ollama Commons`).',
        ],
      },
      {
        id: 'contributing-joining',
        title: 'Contributing and joining fourtexec',
        paragraphs: [
          'Issues, bug reports, security disclosures, translations, and pull requests are welcome across all public repositories under `github.com/fourtexec`. If you want to join the team, send a link to something you built or write to `join@fourtexec.site`.',
        ],
        codeBlocks: [
          {
            label: 'Standard contribution and verification workflow',
            language: 'bash',
            code: `git clone https://github.com/fourtexec/<repo>.git
cd <repo>
git checkout -b feat/your-change

# Run the repository test suite before opening a PR:
# Rust projects (nash, reaven, shodan-mcp):       cargo test
# Android projects (MESHFOSS, uxaoroandroid):     ./gradlew testDebugUnitTest
# Node zero-dep projects (meshfossweb, FREEHISTORIA): npm test
# NewTeller:                                      bash tests/platform.sh && python3 tests/qml_smoke.py`,
          },
        ],
      },
    ],
  },
  {
    slug: 'security-privacy',
    index: '02',
    title: 'Security, Privacy & Trust Model',
    subtitle: 'Cryptographic boundaries, credentials, and safe self-hosting',
    summary:
      'Everything users and self-hosters need to know about TLS verification, E2EE key backups, CORS proxies, telemetry sanitization, Wayland sandboxing, and password storage across fourtexec software.',
    sections: [
      {
        id: 'trust-matrix',
        title: 'Cross-project trust boundary summary',
        paragraphs: [
          'Different fourtexec tools operate under distinct threat models. Review the table below before deploying relays, proxies, or mobile clients in sensitive environments.',
        ],
        table: {
          headers: ['Project', 'Transport & Auth', 'Local Secret Storage', 'Key Operational Rule'],
          rows: [
            ['MESHFOSS', 'HTTPS Retrofit to `school.mos.ru` / `uchebnik.mos.ru`; auto-refreshing tokens', 'Isolated per-account `SessionStore` + cookie jar', 'Logs and optional CI analytics scrub all PII, JWTs, cookies, and student IDs before writing'],
            ['MESHFOSS Web', 'Browser -> self-hosted CORS proxy -> `school.mos.ru`', 'Browser `localStorage` only', 'Never enter your MESH token into a proxy hosted by someone else; run `proxy/server.mjs` or your own Cloudflare Worker'],
            ['Reaven', 'TLS 1.2/1.3 WSS (`rustls` + WebPKI) + single shared relay password', 'ACME certs in `~/.reaven/acme`; Android password in `SharedPreferences`', 'Transport is hop-by-hop TLS (not E2EE); relay sees routed frames. Always run your own relay and use `--no-input` for view-only agents'],
            ['Uxaoro Android', 'HTTPS + WSS with active `TlsGuard` MITM reset; E2EE chats & Saved Messages', 'App lock salted PBKDF2-SHA256; E2EE keys locally + optional AES-256-GCM server backup', 'Backup password never leaves the device (600,000 PBKDF2 iterations); pair a second device before replacing an old debug-signed APK'],
            ['NewTeller', 'Wayland `security-context`, `ext-session-lock-v1`, built-in Polkit agent', 'No plaintext secret store; clipboard excludes password-manager secrets', 'Updates verify SHA-256 as root via `pkexec`; Flatpak apps are blocked from screen capture and input injection'],
            ['FREEHISTORIA', 'HTTPS reverse proxy + Bearer tokens + scrypt passwords + captcha/Turnstile', 'SQLite in `DATA_DIR` + AES-256-GCM key vault (`DATA_DIR/provider.key`)', 'Back up `DATA_DIR/provider.key` alongside SQLite (outside public git); set `TRUSTED_PROXY` only if proxy overwrites `X-Real-IP`'],
            ['Ollama Commons', 'Static YAML fetch over HTTPS; Python updater uses `GITHUB_TOKEN` env var', 'None in browser; `GITHUB_TOKEN` never committed', 'Frontend never connects to listed endpoints; never send private secrets to third-party community inference nodes'],
            ['shodan-mcp', 'HTTPS to `shodan.io`; local stdio JSON-RPC 2.0 (no open network port)', 'Optional `SHDN_COOKIE` env var', 'Keep `SHDN_COOKIE` in shell env rather than committed config files; `install` creates `.bak` backups'],
          ],
        },
      },
      {
        id: 'encryption-key-hygiene',
        title: 'Encryption, key backups, and certificate verification',
        paragraphs: [
          'Several projects handle long-lived cryptographic material or automated certificates. Follow these rules to avoid accidental lockout or MITM exposure:',
        ],
        bullets: [
          'Uxaoro Key Backup (`E2EE.sealBackup`): derives a 256-bit key with `PBKDF2-HMAC-SHA256(password, salt, 600000, 32)` on-device and encrypts your PKCS#8 private key with AES-256-GCM bound to your account ID via AAD. Keep your account password strong and enable Key Backup or Linked Devices before wiping your phone.',
          'Uxaoro TLS Guard (`net/TlsGuard.kt`): resets API, WebSocket, and media sockets before sending bytes if a corporate/AV/debugging MITM proxy intercepts TLS. Only disable it under Settings -> Security if you intentionally run a local debugging proxy.',
          'Reaven TLS & ACME: never run `--insecure` or the Android "Allow self-signed certificate" toggle over untrusted networks. Persist `~/.reaven/acme` with strict owner-only permissions (`chmod 700`) so Let\'s Encrypt TLS-ALPN-01 renewals remain seamless. Never expose `--plaintext` beyond `127.0.0.1` (the server refuses non-loopback binds).',
          'FREEHISTORIA `provider.key`: this file decrypts every user\'s saved BYOK API key inside SQLite. Store backups encrypted and separate from repository checkouts.',
        ],
      },
      {
        id: 'privacy-sandboxing',
        title: 'Telemetry, logging, and desktop sandboxing',
        paragraphs: [
          'fourtexec projects avoid invasive tracking and enforce strict data minimization when diagnostics or desktop portals are active.',
        ],
        bullets: [
          'MESHFOSS anonymous telemetry: disabled entirely in local/fork builds unless `ANALYTICS_API_KEY` is provided at build time. Release builds send only manufacturer/model, Android API level, app version, random non-backed-up install UUID, and PII-scrubbed error stacks via Retrofit JSON Lines.',
          'NewTeller notification & clipboard safety: HTML in desktop notifications is stripped down to plain bold/italic/underline/newlines so remote tracking pixels can never load; clipboard history automatically ignores entries flagged as confidential by KeePassXC, Bitwarden, and compatible password managers.',
          'NewTeller Flatpak isolation: Wayland `security-context` prevents sandboxed Flatpak applications from reading other windows\' clipboards, recording the desktop without portal permission, or injecting synthetic keyboard/mouse events.',
          'Ollama Commons feed verification: `update_servers.py` rejects non-HTTPS feed URLs, rejects entries without explicit `opt_in: true`, rejects embedded URL credentials, and rejects `localhost`/`.local`/private IP targets.',
        ],
      },
    ],
  },
  {
    slug: 'troubleshooting-faq',
    index: '03',
    title: 'Troubleshooting & FAQ',
    subtitle: 'Fast fixes for setup, runtime, networking, and build issues',
    summary:
      'Direct solutions to the most common installation, authentication, signing, networking, compositor, and runtime issues across all fourtexec repositories.',
    sections: [
      {
        id: 'mobile-web-fixes',
        title: 'MESHFOSS, MESHFOSS Web, and Uxaoro Android',
        paragraphs: [
          'Troubleshooting steps for Android signing conflicts, MESH sessions, CORS proxies, and CDZ launching.',
        ],
        faqs: [
          {
            question: 'Android says "App not installed as package appears to be invalid" or signature conflict when updating Uxaoro or MESHFOSS.',
            answer: 'Android only allows in-place updates when the package ID and signing certificate match and `versionCode` does not decrease. For Uxaoro, debug builds use `org.uxaoro.app.debug` and release builds use `org.uxaoro.app`. If migrating off an old debug-signed CI build, link a second trusted device or enable Key Backup first, uninstall the old APK, and install the stable-signed release.',
          },
          {
            question: 'MESHFOSS Web fails to connect or shows CORS errors.',
            answer: 'Browsers cannot call `school.mos.ru` directly. Run `node proxy/server.mjs` locally and open `http://127.0.0.1:8787`, or deploy `proxy/worker.js` to Cloudflare Workers and ensure your frontend origin is listed in `ALLOWED_ORIGINS`.',
          },
          {
            question: 'Uxaoro Android refuses to connect on corporate Wi-Fi or with a proxy enabled.',
            answer: 'Uxaoro\'s `TlsGuard` detects SSL-inspecting proxies (mitmproxy, corporate MDM/AV inspection, Charles, Burp) and intentionally resets connections before transmitting credentials. Disconnect the intercepting proxy or check Settings -> Security.',
          },
          {
            question: 'How do I point Uxaoro Android at a self-hosted or staging API server?',
            answer: 'Open the gear icon on the Login/Signup screen and tap the Version row 10 times to unlock the hidden developer settings where you can override the default `https://api.fourtexec.site` API host.',
          },
        ],
      },
      {
        id: 'systems-cli-fixes',
        title: 'nash, Reaven, and shodan-mcp',
        paragraphs: [
          'Solutions for shell PATH/login issues, TLS relay ports, Wayland capture limits, and Shodan search filtering.',
        ],
        faqs: [
          {
            question: 'After installing nash, why is `nash` not found in my current terminal?',
            answer: 'The installer places `nash` in `~/.local/bin` (or `$PREFIX/bin` on Termux) and appends PATH exports to `~/.profile`, `~/.bashrc`, and `~/.zshrc`. Open a new terminal or run `export PATH="$HOME/.local/bin:$PATH"`. To run a local script named `install` or `update`, pass an explicit path: `nash ./install`.',
          },
          {
            question: 'Reaven ACME fails to issue a Let\'s Encrypt certificate on startup.',
            answer: 'Reaven uses TLS-ALPN-01 directly on TCP port 443 (not HTTP-01 on port 80). Verify your domain A/AAAA record points to the relay, external TCP 443 reaches the relay, and the process has permission to bind 443 (`sudo` or `CAP_NET_BIND_SERVICE`) or receives forwarded port 443 traffic. If nginx already owns port 443, run Reaven with `--plaintext --listen 127.0.0.1:8443` behind nginx instead.',
          },
          {
            question: 'Reaven screen capture shows black or missing native Wayland windows.',
            answer: 'Reaven captures and injects input via pure-Rust X11 (`x11rb`) to avoid `libdbus`/`libxcb` runtime dependencies. On Wayland desktops, XWayland applications work normally, while native Wayland windows are not visible without a PipeWire/portal backend. Use an X11 session for full desktop streaming.',
          },
          {
            question: 'shodan-rs returns "Please log in to use search filters" or "Search usage limit reached".',
            answer: 'Shodan blocks operators like `port:`, `product:`, and `country:` on anonymous `/search` calls. Either pass `--facet` (which works anonymously with filters and no page limit) or export a logged-in browser Cookie header into `SHDN_COOKIE`. Rate-limit notices automatically fall back to facet IPs and clear after a short pause.',
          },
        ],
      },
      {
        id: 'desktop-infra-ai-fixes',
        title: 'NewTeller, FREEHISTORIA, IconKit, and Ollama Commons',
        paragraphs: [
          'Fixes for Linux distro compatibility, broken desktop updates, Node.js versions, and YAML sync errors.',
        ],
        faqs: [
          {
            question: 'NewTeller build fails on Debian 12 or Ubuntu 24.04 due to LayerShellQt or wlroots.',
            answer: 'Debian 12 and Ubuntu 24.04 ship Qt5 LayerShellQt and older wlroots libraries that NewTeller does not support. Use Debian 13 (trixie), Ubuntu 26.04 LTS, Arch Linux, or Fedora 42+ and run `sudo bash scripts/install-build-deps.sh`.',
          },
          {
            question: 'A NewTeller update broke login—how do I recover immediately?',
            answer: 'Switch to a virtual console with `Ctrl+Alt+F3`, sign in, and run `sudo newteller-update-install --rollback`. NewTeller keeps both the current and previous release archives in `/var/lib/newteller` specifically for instant rollback.',
          },
          {
            question: 'NewTeller wallpaper picker hangs when clicking "Choose from file manager".',
            answer: 'That button uses the freedesktop FileChooser portal and falls back automatically if unavailable. If your system has a misbehaving portal daemon, launch with `NEWTELLER_NO_PORTAL=1` to always use NewTeller\'s built-in image picker.',
          },
          {
            question: 'FREEHISTORIA refuses to start or returns HTTP 409 on turns.',
            answer: 'Verify `node -v` is `22.18.0` or newer (required for built-in SQLite and runtime APIs). HTTP `409` indicates an optimistic concurrency conflict (`expectedTurn` or room `revision` changed from another tab or player)—reload the campaign or room state and resubmit.',
          },
          {
            question: 'Ollama Commons `update_servers.py` skips entries from my custom YAML feed.',
            answer: 'External feed URLs in `optin_sources.yaml` must use `https://`, every accepted server entry must explicitly include boolean `opt_in: true`, URLs must not contain credentials or point to `localhost`/private IPs, and duplicate IDs or canonical URLs are skipped automatically. Run `python3 update_servers.py --dry-run` to inspect skip reasons.',
          },
        ],
      },
    ],
  },
];
