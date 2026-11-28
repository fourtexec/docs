import type { ProjectDoc } from '../types/docs';

export const PROJECTS: ProjectDoc[] = [
  {
    slug: 'meshfoss',
    index: '01',
    name: 'MESHFOSS',
    repoName: 'fourtexec/MESHFOSS',
    repoUrl: 'https://github.com/fourtexec/MESHFOSS',
    websiteUrl: 'https://meshfoss.fourtexec.site/',
    category: 'mobile-web',
    categoryLabel: 'Mobile & Web',
    status: 'Active',
    language: 'Kotlin',
    license: 'GPL-3.0',
    branch: 'main',
    tagline: 'Native open-source Android client for school.mos.ru (MESH)',
    summary:
      'A native Kotlin and Jetpack Compose client for Moscow Electronic School featuring schedule tracking, homework, native digital test solving, attendance logs, Glance widgets, and optional Liquid Glass rendering.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3 Expressive', 'Retrofit', 'Glance', 'AndroidLiquidGlass'],
    quickInstall: {
      label: 'Clone and build debug APK',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/MESHFOSS.git
cd MESHFOSS
./gradlew assembleDebug`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/MESHFOSS' },
      { key: 'Build stack', value: 'AGP 9.5.1 / Gradle 9.9.2 / Kotlin 2.4.21' },
      { key: 'UI toolkit', value: 'Jetpack Compose BOM 2026.11.01 + Material 3 Expressive' },
      { key: 'Networking', value: 'Retrofit + Gson + OkHttp' },
      { key: 'Current release series', value: '2.7.0' },
      { key: 'License', value: 'GPL-3.0' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Overview and architecture',
        paragraphs: [
          'MESHFOSS is organized into feature-focused packages (`core`, `data`, `ui`, `feature/*`, `app`, `widget`) backed by an explicit `MeshApiService` REST contract and Gson DTOs. It replaces the official mobile experience with a transparent, GPLv3-licensed codebase.',
          'Navigation uses four customizable bottom tabs plus a "More" hub (attendance, Moskvenok card balance, canteen meals, and settings). In landscape orientation (2.7.0+), the bar automatically transitions to a left-hand `NavigationRail` in M3E mode or a side glass rail in Liquid mode.',
        ],
        bullets: [
          'Multi-account support: isolated tokens, cookies, and local caches per profile, switchable under More -> Accounts.',
          'Attendance view: per-lesson absences paired with actual school entry and exit timestamps across the week.',
          'Three Android Glance home-screen widgets: live lesson countdown status, daily schedule, and pending homework.',
          'Offline demo preview: accessible directly from the login screen without credentials or network connectivity.',
        ],
      },
      {
        id: 'authentication',
        title: 'Authentication modes',
        paragraphs: [
          'MESHFOSS supports standard QR-code sign-in against school.mos.ru alongside an experimental cookie JSON import flow for power users who already hold an exported `mos_cookies.json` session.',
        ],
        bullets: [
          'QR Code Login: primary supported sign-in flow using the mos.ru authentication handshake.',
          'Cookie JSON Import: load a cookie file from storage or paste raw JSON directly during login.',
          'Preview Without Sign-In: launches the full UI against deterministic synthetic student data.',
        ],
      },
      {
        id: 'cdz-solver',
        title: 'Native digital homework (CDZ)',
        paragraphs: [
          'Native CDZ solving is enabled by default and documented in `docs/cdz_api.md` inside the repository. It renders compact inline fields (including fixed SUB/SUP script rendering from 2.6.1), supports manual saves, and warns before finalizing a timed attempt.',
          'When starting a new attempt or resuming an in-progress attempt (2.6.2+), verified answers from prior attempts are pre-filled only when the task payload matches identically, updating immediately in the currently open question view (2.6.3+).',
        ],
      },
      {
        id: 'liquid-glass',
        title: 'Material 3 Expressive and Liquid Glass',
        paragraphs: [
          'MESHFOSS defaults to `Design.PLAIN` (clean Material 3 Expressive without glass blur on the bottom bar) while allowing users to opt into `Design.LIQUID` powered by `Kyant0/AndroidLiquidGlass` (`io.github.kyant0:backdrop:2.0.1` and `shapes:1.2.1`).',
        ],
        table: {
          headers: ['Design Mode', 'Surface Engine', 'Navigation Chrome', 'Android Support'],
          rows: [
            ['Design.PLAIN (Default)', 'Material 3 Expressive', 'Standard NavigationBar / NavigationRail', 'All supported Android versions'],
            ['Design.LIQUID (Opt-in)', 'Two-layer LayerBackdrop + AGSL lens', 'Capsule sliding lens with chromatic dispersion', 'Full AGSL on Android 13+, safe fallback below'],
          ],
        },
        note: {
          title: 'Anonymous telemetry policy',
          body: 'Starting in 2.6, MESHFOSS uses a PII-free random install ID for install/update/error diagnostics and a single 24-hour client-alive heartbeat over Retrofit, documented in docs/ANALYTICS.md.',
        },
      },
    ],
  },
  {
    slug: 'meshfossweb',
    index: '02',
    name: 'MESHFOSS Web',
    repoName: 'fourtexec/meshfossweb',
    repoUrl: 'https://github.com/fourtexec/meshfossweb',
    websiteUrl: 'https://meshfoss.fourtexec.site/',
    category: 'mobile-web',
    categoryLabel: 'Mobile & Web',
    status: 'Active',
    language: 'JavaScript',
    license: 'GPL-3.0',
    branch: 'gh-pages',
    tagline: 'Zero-dependency browser client for MESH with WebGL2 Liquid Glass',
    summary:
      'Pure ES-module web port of MESHFOSS hosted on GitHub Pages at meshfoss.fourtexec.site. Includes a self-hosted Node.js CORS proxy, synthetic demo mode, 5 UI languages, and optional WebGL2 shader optics.',
    stack: ['JavaScript', 'ES Modules', 'WebGL2', 'Node.js Proxy', 'IconKit', 'GitHub Pages'],
    quickInstall: {
      label: 'Run local app and CORS proxy',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/meshfossweb.git
cd meshfossweb
node proxy/server.mjs
# Open http://127.0.0.1:8787`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/meshfossweb' },
      { key: 'Live deployment', value: 'https://meshfoss.fourtexec.site/' },
      { key: 'Build dependencies', value: 'None (native ES modules)' },
      { key: 'Local proxy port', value: 'http://127.0.0.1:8787' },
      { key: 'Locales', value: 'ru, en, hu, es, fr' },
      { key: 'License', value: 'GPL-3.0' },
    ],
    sections: [
      {
        id: 'features',
        title: 'Browser capabilities',
        paragraphs: [
          'MESHFOSS Web requires zero bundler steps and zero npm packages. It runs directly as static files on GitHub Pages while preserving the core daily workflow of the native Android client.',
        ],
        bullets: [
          'Daily schedule displaying lesson times, room numbers, teachers, lesson grades, and attached homework.',
          'Homework tracking split into due-for-lesson and assigned lists with completion toggles.',
          'Digital homework (CDZ) metadata, LRS completion timestamps and durations, one-time launch links, timer warnings, and progress counters.',
          '30-day grade analytics showing simple average, weighted GPA, subject breakdowns, and class ranking.',
          'Built-in demo mode powered by synthetic datasets so the interface works without a proxy or account.',
        ],
      },
      {
        id: 'cors-proxy',
        title: 'Why a self-hosted proxy is required',
        paragraphs: [
          'Because `school.mos.ru` does not emit browser CORS headers, browsers cannot send authenticated requests directly from a static web origin. Your session token passes through the proxy, so you must only connect to a proxy instance that you run yourself.',
        ],
        codeBlocks: [
          {
            label: 'Start local static + proxy server',
            language: 'bash',
            code: `git clone https://github.com/fourtexec/meshfossweb
cd meshfossweb && node proxy/server.mjs`,
          },
        ],
      },
      {
        id: 'webgl-glass',
        title: 'WebGL2 Liquid Glass renderer',
        paragraphs: [
          'Visual surfaces render on an underlying WebGL2 canvas adapted from Liquid Glass Studio shaders: background pass, Gaussian blur, and a main refraction fragment pass implementing Snell refraction, RGB chromatic dispersion, Fresnel highlights, and superellipse corners fused via smooth minimum (`smin`).',
          'If WebGL2 is unavailable or the effect is disabled in settings, the layout seamlessly falls back to standard frosted CSS glass while loading crisp Lucide SVG icons from fourtexec/iconkit.',
        ],
      },
    ],
  },
  {
    slug: 'nash',
    index: '03',
    name: 'nash',
    repoName: 'fourtexec/nash',
    repoUrl: 'https://github.com/fourtexec/nash',
    category: 'systems',
    categoryLabel: 'Systems & CLI',
    status: 'Active',
    language: 'Rust',
    license: 'MIT',
    branch: 'main',
    tagline: 'Modern sh-compatible command-line shell written in Rust',
    summary:
      'A fast, POSIX sh-compatible shell written in Rust with libc as its sole dependency. Runs existing sh and bash scripts while incorporating interactive ergonomics from zsh plus concise modern function syntax.',
    stack: ['Rust', 'libc', 'POSIX sh', 'Linux', 'macOS', 'Android'],
    quickInstall: {
      label: 'Install stable release',
      language: 'sh',
      code: `wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install.sh | sh`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/nash' },
      { key: 'Language', value: 'Rust' },
      { key: 'External crate dependencies', value: 'libc only' },
      { key: 'Supported platforms', value: 'Linux, macOS, Android (Termux)' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'installation',
        title: 'Installation channels',
        paragraphs: [
          'nash distributes lightweight shell installers for both stable releases and bleeding-edge development builds, or can be compiled directly from source with Cargo.',
        ],
        codeBlocks: [
          {
            label: 'Install stable or dev build',
            language: 'sh',
            code: `# Stable channel
wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install.sh | sh

# Development / latest build
wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install-dev.sh | sh`,
          },
          {
            label: 'Build from source with Cargo',
            language: 'bash',
            code: `git clone https://github.com/fourtexec/nash.git
cd nash
cargo build --release
./target/release/nash`,
          },
        ],
      },
      {
        id: 'syntax-ergonomics',
        title: 'Interactive features and modern syntax',
        paragraphs: [
          'While preserving backward compatibility with standard sh/bash scripts, nash streamlines daily terminal use with typed-style function parameter defaults, git-aware prompts, and typo suggestions inspired by zsh.',
        ],
        codeBlocks: [
          {
            label: 'Interactive nash session',
            language: 'sh',
            code: `~/code/nash (main) > fn greet(name, greeting=Hello) { echo "$greeting, $name!"; }
~/code/nash (main) > greet world
Hello, world!
~/code/nash (main) > gti status
nash: gti: command not found (did you mean \`git'?)`,
          },
        ],
      },
      {
        id: 'design-goals',
        title: 'Minimal dependency philosophy',
        paragraphs: [
          'By restricting dependencies strictly to `libc`, nash keeps compile times short, binary footprints compact, and cross-compilation straightforward across standard Linux desktops, macOS machines, and ARM64 Android environments.',
        ],
      },
    ],
  },
  {
    slug: 'newteller',
    index: '04',
    name: 'NewTeller',
    repoName: 'fourtexec/newteller',
    repoUrl: 'https://github.com/fourtexec/newteller',
    category: 'desktop-infra',
    categoryLabel: 'Desktop & Infra',
    status: 'Alpha',
    language: 'C++20 / QML',
    license: 'Open Source',
    branch: 'main',
    tagline: 'Wayland desktop environment with a custom wlroots compositor and Qt 6 shell',
    summary:
      'An open-source graphical desktop environment for Debian-like Linux systems combining a dedicated wlroots 0.18/0.19 Wayland compositor, C++20/Qt 6 core services, QML panel/start menu, and native StatusNotifier system tray.',
    stack: ['C++20', 'Qt 6', 'QML', 'wlroots 0.18/0.19', 'Wayland', 'XWayland', 'IconKit'],
    quickInstall: {
      label: 'Clone NewTeller source',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/newteller.git
cd newteller`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/newteller' },
      { key: 'Compositor', value: 'newteller-compositor (wlroots 0.18/0.19)' },
      { key: 'Session entry', value: 'newteller-session' },
      { key: 'Core & UI', value: 'C++20 + Qt 6 + QML scene graph (no Chromium)' },
      { key: 'Icon theme', value: 'fourtexec/iconkit with system theme fallback' },
      { key: 'Current status', value: 'Early Alpha (headless & nested verified)' },
    ],
    sections: [
      {
        id: 'compositor-stack',
        title: 'Compositor and Wayland protocol stack',
        paragraphs: [
          'Rather than embedding a heavy browser engine like Chromium/WebEngine, NewTeller pairs a lean wlroots compositor (`newteller-compositor`) with a Qt Quick QML shell layered via `wlr-layer-shell`. The panel reserves screen geometry, the desktop occupies the background layer, and launchers/menus render on top layers.',
        ],
        table: {
          headers: ['Protocol / Subsystem', 'Role in NewTeller'],
          rows: [
            ['wlr-layer-shell & xdg-shell', 'Panel space reservation, background desktop, top-layer menus, and regular windows'],
            ['XWayland', 'Compatibility layer for legacy X11 Linux applications'],
            ['security-context', 'Isolates sandboxed Flatpak apps from screen capture, clipboard snooping, and input injection'],
            ['xdg-foreign & foreign-toplevel', 'Attaches portal dialogs centered over parent windows and exposes running app state'],
            ['wlopm / screenshots / clipboard / idle-inhibit', 'Output power management, capture hooks, clipboard sync, and sleep inhibition'],
          ],
        },
      },
      {
        id: 'shell-components',
        title: 'Desktop shell and StatusNotifier tray',
        paragraphs: [
          'The shell ships a configurable panel (`panel.position`: bottom, top, left, or right with optional auto-hide), Start menu, pinned application indicators, plugin loader slots, and a clock with optional date display.',
          'NewTeller acts directly as the session `StatusNotifierWatcher`. Qt (`QSystemTrayIcon`), Electron, and GTK tray applets implementing `org.kde.StatusNotifierItem` appear natively at the end of the panel with left-click activation, middle-click secondary actions, wheel scrolling, and native rendering of `com.canonical.dbusmenu` menus including checkable items, submenus, and separators.',
        ],
      },
      {
        id: 'testing-status',
        title: 'Verification scope',
        paragraphs: [
          'Implemented shell and compositor features are covered by automated tests and verified inside headless and nested Wayland compositor sessions. Direct bare-metal DRM/KMS hardware and VirtualBox validation remain active milestones.',
        ],
      },
    ],
  },
  {
    slug: 'reaven',
    index: '05',
    name: 'Reaven',
    repoName: 'fourtexec/reaven',
    repoUrl: 'https://github.com/fourtexec/reaven',
    category: 'systems',
    categoryLabel: 'Systems & CLI',
    status: 'Active',
    language: 'Rust',
    license: 'MIT',
    branch: 'main',
    tagline: 'TLS-relayed remote shell, file transfer, live screen, and webcam utility',
    summary:
      'A server-relayed remote administration tool built in Rust providing remote shell access, file transfer, screenshots, live screen streaming with mouse/keyboard control, and webcam capture from a CLI, browser, or Android operator app.',
    stack: ['Rust', 'WSS / TLS', 'ACME Let\'s Encrypt', 'WebSockets', 'Android Operator'],
    quickInstall: {
      label: 'Build Reaven from source',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/reaven.git
cd reaven
cargo build --release`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/reaven' },
      { key: 'Transport', value: 'TLS-protected WebSocket (wss://) on port 443' },
      { key: 'Clients', value: 'Desktop CLI, Web browser, Android app' },
      { key: 'Certificates', value: 'Automatic ACME / Let\'s Encrypt or PEM cert/key' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'topology',
        title: 'Relay architecture',
        paragraphs: [
          'Reaven connects agents (target PCs) and operators (phone app, CLI, or browser) through a central relay server (`reaven server`) over standard TLS WebSockets (`wss://relay.example/ws`). The relay routes frames strictly by peer name; screen pixels and input events do not terminate at the relay.',
        ],
        codeBlocks: [
          {
            label: 'Network topology',
            language: 'text',
            code: `+------------+         +-----------------+         +----------------+
| phone app  | <-----> |     relay       | <-----> |   agent (PC)   |
| CLI / web  |   WSS   |  reaven server  |   WSS   | reaven connect |
+------------+   :443  +-----------------+   :443  +----------------+
                                                            |
                                              screen / webcam / mouse / kb`,
          },
        ],
      },
      {
        id: 'secure-transport',
        title: 'Secure transport modes',
        paragraphs: [
          'Reaven refuses to expose a public plaintext listener. Agents and operators verify TLS certificates by default. Choose the certificate strategy that fits your deployment:',
        ],
        table: {
          headers: ['Transport Mode', 'Server Flags', 'Recommended Use'],
          rows: [
            ['ACME / Let\'s Encrypt', '--acme-domain relay.example.com [--acme-email you@example.com]', 'Public relay server with an internet-facing domain'],
            ['Existing Certificate', '--tls-cert fullchain.pem --tls-key privkey.pem', 'Deployments managing their own TLS certificates'],
            ['Loopback Plaintext', '--plaintext', 'Local-only listener behind a TLS-terminating reverse proxy'],
          ],
        },
      },
      {
        id: 'capabilities',
        title: 'Operator capabilities',
        paragraphs: [
          'Extending the original minimal reverse-shell concept, Reaven exposes unified remote management primitives over the relayed link:',
        ],
        bullets: [
          'Interactive remote shell session routed through the relay peer namespace.',
          'Bidirectional file transfer between operator and connected agent.',
          'On-demand screenshots and live remote desktop streaming with mouse and keyboard forwarding.',
          'Remote webcam capture accessible from CLI, browser, or Android operator interface.',
        ],
      },
    ],
  },
  {
    slug: 'uxaoro',
    index: '06',
    name: 'Uxaoro Android',
    repoName: 'fourtexec/uxaoroandroid',
    repoUrl: 'https://github.com/fourtexec/uxaoroandroid',
    websiteUrl: 'https://uxaoro.fourtexec.site/',
    category: 'mobile-web',
    categoryLabel: 'Mobile & Web',
    status: 'Beta',
    language: 'Kotlin',
    license: 'MIT',
    branch: 'main',
    tagline: 'Local-first Android client for the Uxaoro cross-platform social network',
    summary:
      'Official Kotlin and Jetpack Compose Android client for Uxaoro (Android, PC, and Web). Built around a strict optimistic local-first mutation model, role-gated community management, chats, stories, and Retrofit contract tests.',
    stack: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Local-First UI', 'MockWebServer'],
    quickInstall: {
      label: 'Run Android unit test suite',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/uxaoroandroid.git
cd uxaoroandroid/Uxaoro
./gradlew testDebugUnitTest`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/uxaoroandroid' },
      { key: 'Android SDK', value: 'minSdk 26 / targetSdk 34 / JDK 17' },
      { key: 'Default API host', value: 'https://api.fourtexec.site' },
      { key: 'Developer menu', value: 'Login/signup gear -> tap Version 10x for API host settings' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'local-first',
        title: 'Local-first optimistic mutations',
        paragraphs: [
          'Every standard user write responds immediately before network round-trips finish. `ui/LocalFirst.kt` executes a structured three-stage mutation: `apply` updates in-memory state, `send` dispatches the network request, and `undo` rolls state back cleanly on error while surfacing a `Snackbar` and `Log.e` entry under tag `uxaoro`.',
          'Because Kotlin parses a trailing `{ ... }` block as a trailing lambda, `apply` and `undo` are enforced as separate named parameters at every call site—omitting `undo =` triggers both a compile error and a failure in `tools/check_android_kotlin.py`.',
        ],
        bullets: [
          'Unconfirmed entities live in `AppVm` collections: `pendingIds`, `draftPosts`, `draftStories`, and `pendingCommunity`.',
          'Drafts clear automatically once the canonical server row arrives, or reopen the composer with preserved text if submission fails.',
          'Covered mutations: posts, comments, stories, reactions, reposts, polls, saved messages, chats, friendships, communities, profiles, and session revocations.',
          'Intentionally non-optimistic: sign-in, password/2FA changes, key backups, payment redirects, promo redemptions, and admin screens.',
        ],
      },
      {
        id: 'community-management',
        title: 'Community roles and governance',
        paragraphs: [
          'Community owners and admins share the same API endpoints and permission hierarchy as the Uxaoro web control panel, accessible via Community -> Manage or Members -> Manage.',
        ],
        table: {
          headers: ['Management Area', 'Scope and Safety Rules'],
          rows: [
            ['Details & Look', 'Edit title/description, built-in photo editor for avatar and cover; only owner can change public link'],
            ['Access Policies', 'Open or closed membership plus granular posting and invite permissions (members / editors / admins)'],
            ['Members & Roles', 'Invite by username, assign member/editor/moderator/admin; admins cannot elevate or remove equal/higher ranks'],
            ['Danger Zone', 'Owner-only deletion that clears all posts, returns to Circles, and purges stale routes/caches'],
          ],
        },
        note: {
          title: 'Serialized saves and navigation safety',
          body: 'Community settings serialize mutations so Back waits for in-flight saves rather than letting overlapping edits clobber rollback state. Offline cached roles are never trusted as authorization.',
        },
      },
    ],
  },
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
    tagline: 'Zero-API-key Shodan CLI scraper and MCP JSON-RPC 2.0 server in Rust',
    summary:
      'Dual-binary Rust toolkit (shodan-rs CLI and shodan-mcp stdio server) that scrapes first-page Shodan search results without requiring an API key, outputting table, JSON, or CSV and integrating cleanly with OpenCode and Claude Desktop.',
    stack: ['Rust', 'MCP', 'JSON-RPC 2.0', 'stdio', 'CLI', 'OpenCode'],
    quickInstall: {
      label: 'Build binaries and install into OpenCode',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/shodan-mcp.git
cd shodan-mcp
cargo build --release
./target/release/shodan-rs install`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/shodan-mcp' },
      { key: 'Binaries', value: 'target/release/shodan-rs, target/release/shodan-mcp' },
      { key: 'Protocol', value: 'Model Context Protocol (JSON-RPC 2.0 over stdio)' },
      { key: 'API key required', value: 'No (first-page HTML & facet parser)' },
      { key: 'Output formats', value: 'Table, JSON, CSV' },
    ],
    sections: [
      {
        id: 'cli-installer',
        title: 'Automatic OpenCode integration',
        paragraphs: [
          'The `shodan-rs install` subcommand safely merges `mcp.servers.<name>` into your OpenCode configuration without disturbing existing settings and writes a `.bak` backup beforehand.',
        ],
        codeBlocks: [
          {
            label: 'Installer subcommands',
            language: 'bash',
            code: `# Merge into ./opencode.json in current directory
shodan-rs install

# Target a custom config or global config
shodan-rs install --config /path/to/opencode.json
shodan-rs install --global

# Specify custom binary path and server name
shodan-rs install --bin /usr/local/bin/shodan-mcp --name shodan

# Preview diff without writing or remove entry
shodan-rs install --config ./opencode.json --dry-run
shodan-rs install --config ./opencode.json --uninstall`,
          },
        ],
      },
      {
        id: 'mcp-tools',
        title: 'Exposed MCP tools',
        paragraphs: [
          '`shodan-mcp` runs as a local stdio MCP server exposing two focused reconnaissance tools for AI coding and security workflows:',
        ],
        table: {
          headers: ['Tool Name', 'Arguments', 'Return Payload'],
          rows: [
            ['shodan_search', 'query, cookie?, proxy?', 'JSON array of parsed result cards (page=1); falls back to facet IPs if rate-limited'],
            ['shodan_facet', 'query, cookie?, proxy?', 'JSON array of { ip, count } entries; supports filters without standard page limits'],
          ],
        },
        codeBlocks: [
          {
            label: 'Manual OpenCode config (opencode.jsonc)',
            language: 'jsonc',
            code: `{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "shodan": {
        "type": "local",
        "command": ["/path/to/shodan-mcp/target/release/shodan-mcp"]
      }
    }
  }
}`,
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
    license: 'AGPL-3.0',
    branch: 'main',
    tagline: 'Open-source historical grand-strategy web game based on OpenHistoria',
    summary:
      'A free alternative to PaxHistoria running with zero npm dependencies on Node.js 22.18+. Supports multi-action turn planning, rule-based or Ollama-powered diplomacy, multiplayer rooms, and a versioned Scenario Workshop.',
    stack: ['JavaScript', 'Node.js 22.18+', 'Ollama (Optional)', 'Multiplayer Rooms', 'GitHub Pages'],
    quickInstall: {
      label: 'Run local dev frontend and API',
      language: 'sh',
      code: `git clone https://github.com/fourtexec/FREEHISTORIA.git
cd FREEHISTORIA
npm run dev
# Panel: http://localhost:5173  |  API: http://127.0.0.1:8787`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/FREEHISTORIA' },
      { key: 'Runtime requirement', value: 'Node.js 22.18+ and tar (zero npm install needed)' },
      { key: 'Local dev ports', value: '5173 (web panel), 8787 (API server)' },
      { key: 'Production script', value: './start.sh or ./start.sh --api-only' },
      { key: 'License', value: 'AGPL-3.0' },
    ],
    sections: [
      {
        id: 'gameplay',
        title: 'Campaigns, diplomacy, and workshop',
        paragraphs: [
          'Players pick a historical scenario and nation from the map or search bar, configure one of five difficulty levels (setting initial treasury and public support), and plan up to six validated actions per turn across day, week, month, quarter, or year steps.',
          'Free-form decrees parse seven action categories via keywords in completely free offline/rule mode, while servers connected to Ollama can upgrade single-player diplomatic delegations to stateful LLM conversations.',
        ],
        bullets: [
          'Infrastructure mechanics: roads boost trade income while academies amplify institutional reforms.',
          'Multiplayer rooms share turn duration and preserve private diplomatic threads independently of turn state.',
          'Scenario Workshop lets authors configure year, recommended country, difficulty, goals, and published immutable versions.',
        ],
      },
      {
        id: 'self-hosting',
        title: 'Self-hosting and GitHub Pages split mode',
        paragraphs: [
          'Use `./start.sh` to build the static web bundle and serve both UI and API on port 8787, or pass `--api-only` when hosting the frontend statically on GitHub Pages.',
        ],
        codeBlocks: [
          {
            label: 'Production .env behind HTTPS reverse proxy',
            language: 'dotenv',
            code: `API_HOST=127.0.0.1
API_PORT=8787
DATA_DIR=./data`,
          },
          {
            label: 'Run production server or test suite',
            language: 'sh',
            code: `./start.sh
# Or API-only mode for separate GitHub Pages frontend:
./start.sh --api-only

# Verify engine tests:
npm test`,
          },
        ],
      },
    ],
  },
  {
    slug: 'iconkit',
    index: '09',
    name: 'IconKit',
    repoName: 'fourtexec/iconkit',
    repoUrl: 'https://github.com/fourtexec/iconkit',
    category: 'desktop-infra',
    categoryLabel: 'Desktop & Infra',
    status: 'Stable',
    language: 'SVG / JSON',
    license: 'MIT / ISC',
    branch: 'main',
    tagline: 'Unified repository of 9,404 open-source static and SMIL-animated SVG icons',
    summary:
      'Shared icon distribution used across fourtexec desktop and web projects (including NewTeller and MESHFOSS Web). Bundles Tabler, Lucide, Material Line, SVG Spinners, and EOS Icons with a machine-readable index.json.',
    stack: ['SVG', 'SMIL Animation', 'Tabler Icons', 'Lucide', 'line-md', 'index.json'],
    quickInstall: {
      label: 'Fetch the machine-readable icon index',
      language: 'js',
      code: `const index = await fetch('icons/index.json').then((r) => r.json());
const set = index.sets.find((s) => s.id === 'line-md');
// set.icons -> ['account', 'alarm-light', 'alert', ...]`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/iconkit' },
      { key: 'Total SVG assets', value: '9,404 standalone 24x24 files' },
      { key: 'Animated SMIL icons', value: '1,287 (no CSS or JS required)' },
      { key: 'Catalog manifest', value: 'icons/index.json' },
      { key: 'Licenses', value: 'MIT / ISC (per-set LICENSE bundled)' },
    ],
    sections: [
      {
        id: 'catalog',
        title: 'Included icon collections',
        paragraphs: [
          'Every icon is shipped as an independent, self-contained `.svg` file (default 24x24 grid) alongside its upstream license file, ready for direct `<img>` linking or inline `currentColor` styling.',
        ],
        table: {
          headers: ['Icon Set', 'Directory Path', 'Count', 'Animation', 'License'],
          rows: [
            ['Tabler Icons (outline)', 'icons/tabler/outline/', '5,184', 'Static', 'MIT'],
            ['Tabler Icons (filled)', 'icons/tabler/filled/', '1,054', 'Static', 'MIT'],
            ['Lucide', 'icons/lucide/', '1,879', 'Static', 'ISC'],
            ['Material Line Icons (line-md)', 'icons/animated/line-md/', '1,231', 'SMIL', 'MIT'],
            ['SVG Spinners', 'icons/animated/svg-spinners/', '46', 'SMIL', 'MIT'],
            ['EOS Icons', 'icons/animated/eos-icons/', '10', 'SMIL', 'MIT'],
          ],
        },
      },
      {
        id: 'usage',
        title: 'HTML and inline usage',
        paragraphs: [
          'Use standard image tags for cached static loading or inline the SVG markup directly when icons need dynamic theme coloring via `currentColor`.',
        ],
        codeBlocks: [
          {
            label: 'Direct HTML usage',
            language: 'html',
            code: `<img src="icons/lucide/rocket.svg" width="24" height="24" alt="Launch">`,
          },
          {
            label: 'Directory layout',
            language: 'text',
            code: `icons/
  tabler/outline/        # 5,184 outline icons
  tabler/filled/         # 1,054 filled icons
  lucide/                # 1,879 stroke icons
  animated/line-md/      # 1,231 SMIL animated icons
  animated/svg-spinners/ # 46 SMIL loaders
  animated/eos-icons/    # 10 SMIL animated symbols
  index.json             # machine-readable catalog`,
          },
        ],
      },
    ],
  },
  {
    slug: 'ollamacommons',
    index: '10',
    name: 'Ollama Commons',
    repoName: 'fourtexec/ollamacommons',
    repoUrl: 'https://github.com/fourtexec/ollamacommons',
    websiteUrl: 'https://ollama.fourtexec.site/',
    category: 'ai-security',
    categoryLabel: 'AI & Security',
    status: 'Active',
    language: 'HTML / Python',
    license: 'Open Source',
    branch: 'ghpages',
    tagline: 'Self-hostable directory for opt-in Ollama-compatible endpoints',
    summary:
      'A zero-dependency static directory and Python registry updater for listing Ollama-compatible endpoints, searching models and tags, and copying OpenAI-compatible /v1/ base URLs straight from GitHub Pages.',
    stack: ['HTML', 'JavaScript', 'YAML', 'Python 3.10+', 'GitHub Pages'],
    quickInstall: {
      label: 'Run locally or build for GitHub Pages',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/ollamacommons.git
cd ollamacommons
npm start         # Serve locally on http://localhost:3000
npm run build     # Generate self-contained index.html for GitHub Pages`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/ollamacommons' },
      { key: 'Custom domain', value: 'ollama.fourtexec.site' },
      { key: 'Node.js runtime', value: 'Node 18+ (no npm dependencies)' },
      { key: 'Updater runtime', value: 'Python 3.10+ with PyYAML' },
      { key: 'Pages branch', value: 'ghpages' },
    ],
    sections: [
      {
        id: 'yaml-schema',
        title: 'Endpoint YAML configuration',
        paragraphs: [
          'The live frontend fetches `https://ollama.fourtexec.site/servers.yaml` directly without ever probing or connecting to listed GPU servers. Required fields are `id`, `name`, and an HTTP/HTTPS `url`.',
        ],
        codeBlocks: [
          {
            label: 'servers.yaml entry example',
            language: 'yaml',
            code: `servers:
  - id: my-ollama
    name: My Ollama Server
    url: https://ollama.example.com
    description: Community inference node running quantized coding models.
    region: US East
    free: true
    tags: [community, gpu]
    models: [qwen2.5-coder, llama3.2]
    featured: true
    example: false`,
          },
        ],
      },
      {
        id: 'optin-updater',
        title: 'Hourly opt-in registry updater',
        paragraphs: [
          '`update_servers.py` strictly ingests entries from HTTPS feeds explicitly listed in `optin_sources.yaml` where `opt_in: true` is present. It never scans IP ranges, never queries Shodan, and commits back to `fourtexec/ollamacommons` only when the YAML diff changes.',
        ],
        codeBlocks: [
          {
            label: 'Run opt-in sync utility',
            language: 'bash',
            code: `python -m pip install -r requirements.txt
export GITHUB_TOKEN="<fine-grained-contents-rw-token>"

python update_servers.py --dry-run  # Preview without writing
python update_servers.py --once     # Single pass
python update_servers.py            # Immediate pass, then hourly`,
          },
        ],
      },
    ],
  },
];
