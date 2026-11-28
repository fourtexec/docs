import type { ProjectDoc } from '../../types/docs';

export const MOBILE_WEB_PROJECTS: ProjectDoc[] = [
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
      'A native GPLv3 Kotlin and Jetpack Compose client for Moscow Electronic School (school.mos.ru) featuring schedule, marks, homework, native CDZ test solving, attendance logs, canteen meals, Moskvenok card support, Glance home-screen widgets, multi-account isolation, and optional Liquid Glass rendering.',
    stack: [
      'Kotlin 2.4.21',
      'Jetpack Compose',
      'Material 3 Expressive',
      'Retrofit + Gson',
      'OkHttp',
      'Glance Widgets',
      'AndroidLiquidGlass',
    ],
    quickInstall: {
      label: 'Clone and build debug APK (requires Android SDK 37 and JDK 17)',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/MESHFOSS.git
cd MESHFOSS
./gradlew assembleDebug
adb install app/build/outputs/apk/debug/app-debug.apk`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/MESHFOSS' },
      { key: 'Android SDK', value: 'minSdk 24 (Android 7.0) / targetSdk 37 / JDK 17' },
      { key: 'Build stack', value: 'AGP 9.5.1 / Gradle 9.9.2 / Kotlin 2.4.21 / Compose BOM 2026.11.01' },
      { key: 'Networking stack', value: 'Retrofit + Gson + OkHttp (strictly enforced, no hidden WebView)' },
      { key: 'Supported languages', value: 'ru, en, hu, es, fr' },
      { key: 'Current release series', value: '2.7.0 (stable tags v*, rolling nightly on main)' },
      { key: 'Companion targets', value: 'MESHFOSS Web + Electron Desktop shell (src/ and desktop/)' },
      { key: 'License', value: 'GPL-3.0' },
    ],
    sections: [
      {
        id: 'overview-capabilities',
        title: 'Overview and full feature set',
        paragraphs: [
          'MESHFOSS is a complete free-software replacement for the official Moscow Electronic School (`school.mos.ru` / `dnevnik.mos.ru`) mobile client. It targets `school.mos.ru` exclusively and communicates over an explicit, auditable Retrofit + Gson REST contract rather than scraping hidden browser views.',
          'Navigation uses up to four customizable bottom tabs (default: Ranking, Marks, Homework, Schedule) plus a "More" hub containing Attendance, Moskvenok, Canteen Food, Accounts, and Settings. You can reorder or move tabs between the bottom bar and "More" using Edit inside the More sheet; layout state is saved under `mesh_settings` (`nav_bottom` and `nav_more`). Starting in 2.7.0, rotating into landscape moves navigation to a left-hand vertical rail (`NavigationRail` in M3E mode or `LiquidNavRail` in Liquid mode) so content gets the full screen height.',
        ],
        bullets: [
          'Schedule & Marks: daily lessons with room numbers, teacher names, lesson grades, grade detail inspection, and academic-year final marks.',
          'Homework & CDZ: homework lists with completion checkboxes plus full native digital homework (CDZ) solving, LRS scores/durations, publisher info, and timer warnings.',
          'Attendance & Entrances: weekly per-lesson absence records paired with real school gate entry/exit timestamps and visit durations.',
          'Moskvenok & Canteen Meals: card balance, QR code display, weekly meal menus, preorder support, and order history.',
          'Class Ranking & Profiles: subject and class rankings alongside student and parent profile switching.',
          'Multi-Account Isolation: each signed-in account stores its own token, cookie jar, and local cache; switch anytime under More -> Accounts.',
          'Three Glance Home-Screen Widgets: `MeshWidget` (live current/next lesson with native `Chronometer` countdown), `ScheduleWidget` (day schedule with active lesson highlight), and `HomeworkWidget` (pending homework list). Widgets read from a private `SessionStore` snapshot and never hit the network during rendering.',
        ],
      },
      {
        id: 'installation-releases',
        title: 'Installation, build channels, and local builds',
        paragraphs: [
          'Prebuilt APKs and Electron desktop archives (Windows, Linux, macOS) are published via GitHub Actions on the `fourtexec/MESHFOSS` Releases page. Release workflows trigger only when relevant Android or desktop files change or when a tag is pushed.',
        ],
        table: {
          headers: ['Channel / Trigger', 'Artifact Published', 'Notes'],
          rows: [
            ['Tag `v*` (e.g. `v2.7.0`)', 'Stable release APK & Desktop builds', 'Suffixes `alpha`, `beta`, or `rc` are marked as GitHub prereleases'],
            ['Push to `main`', 'Rolling `nightly` and `desktop-nightly`', 'Skipped automatically if the same commit already carries a `v*` tag'],
            ['Branches & Pull Requests', 'CI build check only', 'Builds and verifies without publishing release assets'],
            ['Local Gradle build', `app/build/outputs/apk/debug/app-debug.apk`, 'Requires JDK 17 and Android SDK 37'],
          ],
        },
        codeBlocks: [
          {
            label: 'Build debug APK and run JVM unit tests',
            language: 'bash',
            code: `# Clone repository
git clone https://github.com/fourtexec/MESHFOSS.git
cd MESHFOSS

# Build debug APK
./gradlew assembleDebug

# Run JVM tests (including Analytics, Sanitizer, and Core parsing suites)
./gradlew testDebugUnitTest`,
          },
        ],
      },
      {
        id: 'authentication-modes',
        title: 'Authentication modes and session refresh',
        paragraphs: [
          'MESHFOSS provides four sign-in paths on the login screen, keeping standard QR sign-in front and center while letting power users import cookies or inspect the UI completely offline.',
        ],
        table: {
          headers: ['Sign-in Method', 'Location', 'How It Works'],
          rows: [
            ['QR Code Login (Primary)', 'Main login screen', 'Completes the official mos.ru QR handshake using `QrLogin` and stores the resulting session token and cookie jar'],
            ['Preview Without Sign-In', 'Main login screen', 'Opens the entire application immediately using deterministic synthetic demo data with zero network requests'],
            ['Cookie JSON Import (Experimental)', 'Login options', 'Import an exported `mos_cookies.json` file from device storage or paste raw JSON directly'],
            ['Explicit WebView / Manual Token', 'Red experimental button', 'Opens a user-visible interactive `school.mos.ru` login window or accepts a pasted token; never runs hidden background WebViews'],
          ],
        },
        bullets: [
          'Automatic 401 recovery: on HTTP 401, `MeshClient` checks the cookie jar for a fresher `aupd_token` (often refreshed by CDZ sessions), then runs full cookie OAuth (`CookieRefresh`), then calls `GET /v2/token/refresh?roleId=1&subsystem=2`, and retries the original request once.',
          'Background renewal: `TokenRefreshWorker` (WorkManager) renews the MESH session every 12 hours through `MeshClient` and `SessionStore`.',
        ],
      },
      {
        id: 'native-cdz-solver',
        title: 'Native digital homework (CDZ) solver and protocol',
        paragraphs: [
          'Native CDZ solving is enabled by default and implements the `uchebnik.mos.ru` webtests REST workflow documented in `docs/cdz_api.md`. Users can solve inline tasks natively with Material 3 Expressive gestures or launch the one-time link in an external browser.',
          'From 2.6.1 onward, SUB/SUP mathematical and chemical scripts align cleanly in inline fields and long answer options no longer clip. From 2.6.2/2.6.3, previously verified correct answers are pre-filled only when a task payload matches identically—both on new attempts and resumed attempts—and appear immediately in the currently open question.',
        ],
        codeBlocks: [
          {
            label: 'uchebnik.mos.ru CDZ HTTP lifecycle (docs/cdz_api.md)',
            language: 'text',
            code: `0. Session refresh (~15 min JWT RS256 TTL for accessTokenEom; 7-day cookie session):
   POST https://uchebnik.mos.ru/acl/api/session/v2/refresh   (body: null)

1. Open challenge:
   GET  /webtests/exam/rest/secure/auth/aclx/user_info
   GET  /webtests/exam/rest/secure/challenge/{challenge_id}/info

2. Attempt history:
   GET  /webtests/exam/rest/secure/challenge/{challenge_id}/assignments/my
   GET  /webtests/exam/rest/secure/challenge/assignment/context/{assignment_context_id}/result

3. Start or resume attempt (same endpoint):
   POST /webtests/exam/rest/secure/challenge/{challenge_id}/start-attempt

4. Submit task answer (multipart/form-data):
   POST /webtests/exam/rest/secure/challenge/task/answer

5. Complete attempt & fetch result:
   POST /webtests/exam/rest/secure/challenge/{challenge_id}/complete_attempt
   GET  /webtests/exam/rest/secure/challenge/{challenge_id}/attempt/{attempt_id}/result`,
          },
        ],
        note: {
          title: 'Required CDZ request headers',
          body: 'Every `/webtests/...` call requires `Authorization: Bearer <accessTokenEom>`, `User-Id`, `Profile-Id`, `Profile` (`{"id":"...","type":"student"}`), `X-Mes-Subsystem: testw`, and the `Session-Id-External` / `Session-Eom-Profile` cookies. Timed "Oblako Znaniy" tasks display a countdown warning before attempt submission.',
        },
      },
      {
        id: 'architecture-api',
        title: 'Package architecture and MESH REST API contract',
        paragraphs: [
          'Since v2.5, MESHFOSS follows a strict package-by-feature layout under `ru.mesh.foss`. Feature packages never import each other directly; shared logic lives strictly in `core`, `data`, or `ui`. All new JSON endpoints must go through `MeshApiService` (Retrofit + Gson `@SerializedName` DTOs).',
        ],
        codeBlocks: [
          {
            label: 'Source package layout (ru.mesh.foss)',
            language: 'text',
            code: `ru.mesh.foss/
  app/         MainActivity, Application, TokenRefreshWorker (WorkManager)
  core/        Words, UiLanguage, MeshCore, MeshLog, Sensitive secret scrubber
    analytics/ Event models, AnalyticsSanitizer, JSON Lines serializer
  data/        MeshClient, SessionStore, cookie jar, updater, MoskvenokApi
    api/       MeshApiService (explicit Retrofit REST contract)
    model/     Gson DTOs (AttendanceModels, etc.)
    analytics/ RetrofitAnalyticsTransport, AnalyticsIdentity, AnalyticsQueue
  ui/          Theme, Design.PLAIN / Design.LIQUID backdrop, shared controls
  feature/     login, ranking, marks, homeworks, schedule, food,
               moskvenok, attendance, profile, settings
  widget/      WidgetUpdater, MeshWidget, ScheduleWidget, HomeworkWidget`,
          },
        ],
        table: {
          headers: ['Feature', 'Endpoint (`https://school.mos.ru`)', 'Required Parameters / Header Notes'],
          rows: [
            ['Profile', '`GET /api/family/web/v1/profile`', 'Standard `Authorization: Bearer`, `Profile-Id`, `X-Mes-Subsystem: familyweb`'],
            ['Schedule', '`GET /api/family/web/v1/schedule`', '`student_id`, `date`'],
            ['Marks & Details', '`GET /api/family/web/v1/marks` / `marks/{markId}`', '`student_id`, `from`, `to` (or `person_id`, `markId`)'],
            ['Final Marks', '`GET /api/family/web/v1/final_marks/v2`', '`person_id`, `student_id`, `academic_year_id`, `is_year_marks_only`'],
            ['Homeworks', '`GET /api/family/web/v1/homeworks`', '`student_id`, `from`, `to`; mark done via `POST`/`DELETE .../homeworks/{entryStudentId}/done`'],
            ['Ranking', '`GET /api/ej/rating/v1/rank/subjects` & `rank/class`', '`personId`, `date`, `subjectId`'],
            ['Attendance Absences', '`GET /api/family/web/v1/attendance`', '`student_id`, `from`, `to` (`YYYY-MM-DD`)'],
            ['School Gate Visits', '`GET /api/pass/entrances/v1/visit_durations`', '`personId`, `from`, `to`; MUST send Bearer only (`includeAuthToken = false`) or gateway returns 401'],
            ['Canteen Food', '`GET /api/food/meals/v3/clients/{allowed-food-state,balance}`', '`clientId` is JSON `{"personId":"<guid>"}`; uses `aupd_token` cookie and NO `Authorization` header'],
          ],
        },
      },
      {
        id: 'design-engines',
        title: 'Design engines: Material 3 Expressive vs Liquid Glass',
        paragraphs: [
          'MESHFOSS ships two complete visual modes switchable in Settings. `Design.PLAIN` is the default (clean Material 3 Expressive `ShortNavigationBar` / `NavigationRail` without blur), while `Design.LIQUID` is opt-in and powered by `Kyant0/AndroidLiquidGlass` (`io.github.kyant0:backdrop:2.0.1` and `shapes:1.2.1`).',
        ],
        table: {
          headers: ['Mode', 'Surface Stack', 'Navigation Chrome', 'Android Compatibility'],
          rows: [
            ['`Design.PLAIN` (Default)', 'Material 3 Expressive solid & tonal surfaces', 'Standard `ShortNavigationBar` (portrait) / `NavigationRail` (landscape)', 'All Android versions (API 24+)'],
            ['`Design.LIQUID` (Opt-in)', 'Two-layer `LayerBackdrop` (`bgBackdrop` + `contentBackdrop`) with `vibrancy()`, `blur()`, and AGSL `lens`', 'Floating `Capsule()` tab bar with chromatic dispersion lens; `LiquidNavRail` in landscape', 'Full AGSL refraction on Android 13+; safe frosted fallback on Android 7–12'],
          ],
        },
        bullets: [
          'Interaction invariants: tab icons never scale up during tap or drag—only the glass lens moves.',
          'Gesture physics: the sliding capsule tracks finger motion, decelerates near tab centers, and snaps to the nearest left tab when dragged right-to-left.',
        ],
      },
      {
        id: 'privacy-analytics-logs',
        title: 'Logging, secret redaction, and anonymous analytics',
        paragraphs: [
          'Local diagnostic logging can be toggled in Settings, writing truncated logs to `filesDir/mesh.log` and logcat (`adb logcat -s MeshLog`) under tags `HTTP`, `AUTH`, `CDZ`, and `Moskvenok`. Every line passes through `core/Sensitive` before hitting disk or telemetry.',
          'Anonymous analytics (v2.6+) sends PII-free JSON Lines over Retrofit (`Content-Type: application/stream+json`) to `https://analytics.4mes.dpdns.org/insert/jsonline` only when `BuildConfig.ANALYTICS_API_KEY` is injected at CI release build time. Local builds without the secret disable analytics completely.',
        ],
        table: {
          headers: ['Event Type', 'Trigger Condition', 'Queue & Rate Rules'],
          rows: [
            ['`app_install`', 'First launch with a newly generated random UUID', 'Stored in `noBackupFilesDir/analytics_id` (excluded from cloud backup; reset on reinstall)'],
            ['`app_update`', 'Installed `VERSION_NAME` differs from last reported version', 'Queued immediately, never blocked by 24h window'],
            ['`app_active`', 'UI launch in `MainActivity.onCreate` when >= 24h elapsed since last heartbeat', 'Never fired from background workers so background refresh does not fake usage'],
            ['`error`', 'Filtered `MeshLog.error` or uncaught exception handler (stack capped at 3.5 KB)', 'Disk queue capped at 200 events / 256 KB, batches <= 60 KB, max 5 req/min with 429/413 backoff'],
          ],
        },
        note: {
          title: 'Strict PII and token scrubbing',
          body: 'Both `Sensitive.scrub` and `AnalyticsSanitizer` strip Authorization/Auth-Token headers, cookies, JWTs, OAuth `code`/`state`, UUIDs, long numeric IDs (`student_id`, `person_id`, `profile_id`, `material_id`, `work_id`, `markId`, `challenge`, `attemptId`), `context`/`activity_url`, emails, phones, and name/school/class/address/SNILS/INN/passport keys. Only manufacturer + model (`Google Pixel 7`), OS API level, app version, and random install UUID are transmitted.',
        },
      },
      {
        id: 'troubleshooting-faq',
        title: 'Troubleshooting and FAQ',
        paragraphs: [
          'Common questions and fixes when signing in, running widgets, or building MESHFOSS from source.',
        ],
        faqs: [
          {
            question: 'Why does attendance visit history return 401 in custom builds or forks?',
            answer: 'The `pass/entrances/v1/visit_durations` gateway rejects requests that carry both `Authorization` and `Auth-Token` headers at the same time. MESHFOSS passes `includeAuthToken = false` on that call so only the Bearer header is sent.',
          },
          {
            question: 'Can I test MESHFOSS without a Moscow Electronic School account?',
            answer: 'Yes. Tap "Preview without sign-in" on the login screen to browse schedules, marks, homework, attendance, widgets, and settings against deterministic local demo data with zero network traffic.',
          },
          {
            question: 'My Liquid Glass navigation bar does not refract on an older phone. Is it broken?',
            answer: 'AGSL shader refraction requires Android 13 (API 33) or newer. On Android 7 through 12, MESHFOSS automatically falls back to a safe translucent style, or you can switch back to `Design.PLAIN` in Settings.',
          },
          {
            question: 'Why are my home-screen widgets not updating immediately?',
            answer: 'Glance widgets intentionally avoid making network calls during UI composition. Open the app or wait for the scheduled update snapshot written to `SessionStore`; the live lesson countdown itself uses native Android `Chronometer` so it ticks locally without network polling.',
          },
        ],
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
    tagline: 'Zero-dependency ES-module browser client for MESH with WebGL2 Liquid Glass',
    summary:
      'A zero-bundler, zero-dependency static web port of MESHFOSS hosted at meshfoss.fourtexec.site. Ships with a local Node.js static+CORS proxy server, a Cloudflare Worker proxy option, synthetic demo mode, 5 UI languages, and WebGL2 Snell-refraction Liquid Glass shaders.',
    stack: ['JavaScript', 'Native ES Modules', 'WebGL2 Shaders', 'Node.js 18+ Proxy', 'Cloudflare Workers', 'IconKit'],
    quickInstall: {
      label: 'Run local web app and same-origin CORS proxy (Node 18+)',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/meshfossweb.git
cd meshfossweb
node proxy/server.mjs
# Open http://127.0.0.1:8787`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/meshfossweb' },
      { key: 'Hosted web client', value: 'https://meshfoss.fourtexec.site/' },
      { key: 'Build dependencies', value: 'None (pure browser ES modules + Node 18+ standard library)' },
      { key: 'Default local address', value: 'http://127.0.0.1:8787 (proxies /mesh/* -> https://school.mos.ru)' },
      { key: 'Locales & themes', value: 'ru, en, hu, es, fr / Dark and Light' },
      { key: 'Icons & Shaders', value: 'Lucide via fourtexec/iconkit (ISC) + Liquid Glass Studio (MIT)' },
      { key: 'License', value: 'GPL-3.0' },
    ],
    sections: [
      {
        id: 'browser-features',
        title: 'Capabilities and screen reference',
        paragraphs: [
          'MESHFOSS Web ports the core data parsing (`MeshCore.kt` / `Cdz.kt`) and API client (`MeshClient.kt`) directly into clean browser ES modules. Because there is no build step, every file can be audited in browser DevTools or hosted on any static web server.',
        ],
        bullets: [
          'Daily Schedule: lesson start/end times, rooms, teacher names, grades earned during each lesson, and attached homework.',
          'Homework Manager: switches cleanly between "due for lesson" and "assigned" lists with live completion toggles.',
          'Digital Homework (CDZ): displays material type, publisher, description, LRS completion timestamps and duration, score readouts, timer warnings for Oblako Znaniy, progress counters (e.g. `2 of 3`), Result links, and one-time launch links.',
          '30-Day Marks Analytics: computes simple average, weighted GPA, grade distribution bars, and per-subject breakdowns.',
          'Class Ranking: displays class standing without leaving the browser.',
          'Built-In Demo Mode: powered by `assets/js/demo.js` synthetic responses so you can explore every view without a token or proxy.',
        ],
      },
      {
        id: 'self-hosted-proxy',
        title: 'Setting up your self-hosted CORS proxy',
        paragraphs: [
          '`school.mos.ru` does not return browser CORS headers, so browsers block direct cross-origin API requests from static pages. You must run your own proxy—either locally with Node.js (easiest and most private) or on your own Cloudflare Workers account.',
          'The proxy enforces strict allow-listing: it forwards only the specific MESH API paths used by the client (profile, schedule, marks, homework, CDZ `additional_materials`/LRS/launch, ranking, token refresh) and returns `404` for everything else. It also rewrites 3xx responses into `200` with `X-Mesh-Status` and `X-Mesh-Location` headers so the browser can inspect one-time CDZ launch redirects, and sets `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `X-Frame-Options: DENY`.',
        ],
        codeBlocks: [
          {
            label: 'Option 1: Local Node.js server + same-origin proxy (recommended)',
            language: 'bash',
            code: `git clone https://github.com/fourtexec/meshfossweb.git
cd meshfossweb

# Default: listens on http://127.0.0.1:8787
node proxy/server.mjs

# Custom port or LAN bind:
PORT=9000 HOST=0.0.0.0 node proxy/server.mjs`,
          },
          {
            label: 'Option 2: Deploy your own Cloudflare Worker proxy',
            language: 'bash',
            code: `cd meshfossweb/proxy
npx wrangler deploy
# In Cloudflare dashboard, set ALLOWED_ORIGINS if hosting on a custom domain
# Default allowed origins: https://meshfoss.fourtexec.site, http://localhost:8787
# Then paste https://mesh-proxy.<your-account>.workers.dev into Proxy URL on login`,
          },
        ],
        note: {
          title: 'Security rule: never use a stranger\'s proxy',
          body: 'Your MESH session token passes through the proxy on every request. The proxy code logs and stores nothing, so always run `proxy/server.mjs` locally or deploy `proxy/worker.js` to your own Cloudflare account.',
          tone: 'warning',
        },
      },
      {
        id: 'token-cdz-workflow',
        title: 'Obtaining a token and solving CDZ in the browser',
        paragraphs: [
          'When running locally via `node proxy/server.mjs`, the app automatically detects `/proxy.json` (`{"base":"/mesh"}`) so you do not need to enter a proxy URL.',
        ],
        bullets: [
          'Step 1: Sign in at `https://school.mos.ru` in your browser.',
          'Step 2: Click "Open token page" on the MESHFOSS Web login screen to retrieve your session token.',
          'Step 3: Paste either the raw MESH token or a cookie string containing `aupd_token` into the Token field. Tokens and settings stay exclusively in your browser `localStorage`.',
          'Automatic refresh: if MESH replies with HTTP 401, the client automatically attempts a single `/v2/token/refresh` call and retries.',
          'CDZ launch requirement: one-time CDZ partner launch links rely on your active `school.mos.ru` browser cookies. Stay signed into `school.mos.ru` in the same browser profile when opening CDZ links in a new tab; returning to MESHFOSS Web automatically re-reads updated LRS completion status.',
        ],
      },
      {
        id: 'webgl2-liquid-glass',
        title: 'WebGL2 Liquid Glass shader pipeline',
        paragraphs: [
          'The visual renderer in `assets/js/studio.js` adapts shaders from Liquid Glass Studio (`MIT`) onto a full-viewport WebGL2 canvas positioned behind the DOM. Each frame runs a background pass, a Gaussian blur pass, and `fragment-main.glsl` computing Snell refraction, RGB chromatic dispersion, Fresnel rim reflections, specular highlights, and superellipse geometry fused via smooth minimum (`smin`).',
          'When dragging the bottom navigation bar lens, the lens smoothly bulges out of the bar as a second fused shape. On browsers without WebGL2—or when Liquid Glass is toggled off in settings—the UI cleanly falls back to CSS frosted surfaces.',
        ],
      },
      {
        id: 'project-structure-dev',
        title: 'Directory layout, tests, and icon sprite generation',
        paragraphs: [
          'All application code lives under `assets/` with Node built-in test runner tests in `tests/`. Icons are compiled into an SVG sprite directly from a local checkout of `fourtexec/iconkit`.',
        ],
        codeBlocks: [
          {
            label: 'Repository structure and developer commands',
            language: 'bash',
            code: `# Directory layout:
# index.html              App shell
# assets/js/core.js       MESH response parsers and CDZ logic
# assets/js/api.js        Proxy-backed HTTP client
# assets/js/demo.js       Synthetic school.mos.ru mock dataset
# assets/js/studio.js     WebGL2 Liquid Glass shader renderer
# assets/js/views.js      Screen views (schedule, marks, homework, ranking)
# assets/js/main.js       Router, state store, draggable lens nav
# assets/js/i18n.js       ru / en / hu / es / fr translations
# proxy/server.mjs        Local zero-dependency static + proxy server
# proxy/worker.js         Cloudflare Worker CORS proxy

# Run unit tests (node --test)
npm test

# Start local dev server + proxy
npm start

# Rebuild SVG icon sprite from a sibling iconkit checkout
node tools/build-icons.mjs ../iconkit`,
          },
        ],
      },
      {
        id: 'troubleshooting-faq',
        title: 'Troubleshooting and FAQ',
        paragraphs: ['Answers to the most common browser proxy and session issues.'],
        faqs: [
          {
            question: 'Why does clicking a CDZ launch link ask me to sign in again?',
            answer: 'Partner CDZ platforms authenticate via OAuth against your active `school.mos.ru` cookie session in the same browser. Open `school.mos.ru` in another tab, make sure you are logged in, and relaunch the CDZ link.',
          },
          {
            question: 'Why does my Cloudflare Worker return CORS errors on a custom domain?',
            answer: 'By default `proxy/worker.js` only allows `https://meshfoss.fourtexec.site` and `http://localhost:8787`. Add your domain to the comma-separated `ALLOWED_ORIGINS` environment variable in your Cloudflare Worker settings.',
          },
          {
            question: 'Can other computers on my Wi-Fi access my local proxy?',
            answer: 'By default `proxy/server.mjs` binds only to loopback (`127.0.0.1:8787`). Only override `HOST=0.0.0.0` on a trusted private network, and remember `proxy/server.mjs` rejects foreign `Origin` headers.',
          },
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
    tagline: 'Local-first, end-to-end encrypted Android client for the Uxaoro social network',
    summary:
      'Official Kotlin and Jetpack Compose Android client for Uxaoro (Android, PC, and Web). Built around deterministic optimistic local-first writes, E2EE chats and Saved Messages, password-encrypted key backup, TLS MITM guard, role-based community governance, self-updating APK verification, and a fast kotlinc pre-flight checker.',
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Retrofit 2.11',
      'OkHttp 4.12',
      'WebRTC',
      'Haze Glass',
      'AES-256-GCM E2EE',
    ],
    quickInstall: {
      label: 'Run Android unit tests (open Uxaoro/ subfolder in Android Studio)',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/uxaoroandroid.git
cd uxaoroandroid/Uxaoro
./gradlew testDebugUnitTest`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/uxaoroandroid (Android project inside Uxaoro/)' },
      { key: 'Package IDs', value: 'org.uxaoro.app (release) / org.uxaoro.app.debug (debug)' },
      { key: 'Android SDK', value: 'minSdk 26 (Android 8.0) / targetSdk 34 / compileSdk 34 / JDK 17' },
      { key: 'Default API host', value: 'https://api.fourtexec.site' },
      { key: 'Update manifest URL', value: 'https://fourtexec.site/downloads/uxaoro/upd/upd.manifest.json' },
      { key: 'Hidden developer settings', value: 'Login/signup gear -> tap Version 10x to configure custom API host' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'local-first-engine',
        title: 'Local-first optimistic mutation model',
        paragraphs: [
          'Every routine user write in Uxaoro Android answers the tap instantly before waiting on the network. `ui/LocalFirst.kt` executes a structured three-stage pipeline: `apply` mutates in-memory `AppVm` state immediately, `send` fires the Retrofit request, and on failure `undo` cleanly restores prior state while surfacing a glass toast (`Snackbar`) and logging under tag `uxaoro`.',
          'Because Kotlin parses an unlabeled `{ ... }` block after a function call as a trailing lambda, every call site must pass `apply` and `undo` as separate named arguments. Omitting `undo =` causes both a compile failure and a pre-flight error in `tools/check_android_kotlin.py`.',
        ],
        bullets: [
          'Unconfirmed optimistic entities live in `AppVm`: `pendingIds` ("sending..." markers), `draftPosts`, `draftStories`, and `pendingCommunity`.',
          'Draft cleanup: drafts disappear automatically once the canonical server ID arrives in a feed fetch; if submission fails, the composer reopens with your typed text intact.',
          'Optimistic actions covered: posts, comments, stories, likes, reactions, reposts, Saved Messages forwarding, poll votes, pin/delete, chat messages/reactions/mute/rename/members, friend requests/accept/decline/unfriend, blocks, community create/join/leave/settings/roles/kick, profile & privacy saves, gifts, daily claims, badges, customization, and session revocations.',
          'Intentionally blocking (non-optimistic): sign-in, password & 2FA changes, E2EE key-backup writes, payment redirects, promo redemptions, and admin screens.',
        ],
      },
      {
        id: 'e2ee-saved-messages-backup',
        title: 'E2EE Saved Messages, Key Backup, and Presence',
        paragraphs: [
          'Saving content lives inside a private end-to-end encrypted chat with yourself (`GET /chats/saved`, `kind = "saved"`), replacing the deprecated Saved Posts and Cloud Notes routes (which now return `410 Gone`). This self-chat pins to the top of your chat list, shows no presence, and cannot be left or deleted.',
          'Forwarding a post (`... -> Forward to Saved Messages`) or saving a text message (`long-press -> Save to Saved Messages`) encrypts a JSON payload (`{ text, media_url, media_type, forward: { post_id, author, username, created_at } }`) to your own published public key. Attachments from other chats are excluded from message saving because their ciphertext is bound to the source chat key. The server only ever stores ciphertext; bookmark markers (`AppVm.savedMessages` / `savedPosts`) rebuild automatically on fresh logins via `syncSavedMarkers()` and `syncSavedRefs()`.',
        ],
        table: {
          headers: ['Key Backup Action', 'Cryptographic Flow (Settings -> Key backup)'],
          rows: [
            ['Back up now', '`E2EE.sealBackup` derives a 32-byte key via `PBKDF2-HMAC-SHA256(password, salt, 600000, 32)`, encrypts your PKCS#8 PEM private key with AES-256-GCM (bound to account ID via AAD), and uploads to `PUT /e2ee/backup`'],
            ['Restore on sign-in', 'Sign-in calls `GET /e2ee/backup` and `E2EE.restoreBackup` BEFORE generating a new keypair so old chat history remains readable, then republishes your public key via `PUT /users/me/pubkey`'],
            ['Delete backup', 'Deletes the encrypted server envelope while keeping your local device keys untouched'],
          ],
        },
        bullets: [
          'Zero server knowledge: your backup password is never sent to or hashed by the server.',
          'Live presence: profiles and chats update online/last-seen status in real time over WebSocket `presence` events (`AppVm.presenceOverrides`). Setting `who_can_see_online = nobody` under Settings -> Privacy stops the server from broadcasting your presence altogether.',
        ],
      },
      {
        id: 'security-tls-guard',
        title: 'Sign-in security, App Lock, and TLS MITM Guard',
        paragraphs: [
          'Uxaoro Android includes defense-in-depth protections under Settings -> Sign-in security and Settings -> Security, designed to block both local shoulder-surfing and corporate/rogue SSL inspection proxies.',
        ],
        table: {
          headers: ['Protection', 'Behavior and Implementation'],
          rows: [
            ['TLS Guard (`net/TlsGuard.kt`)', 'Detects SSL-intercepting proxies (mitmproxy, Charles, Fiddler, Burp, MDM/AV inspection) and resets API, WebSocket, and media connections before any request bytes are written; live status & toggle in Settings -> Security'],
            ['New sign-in alerts (`security_alerts`)', 'Notifies you (and emails you if server mail is enabled) on the first sign-in from an unrecognized device'],
            ['Security activity log', 'Lists every recorded sign-in with device, IP, method, timestamp, and a `NEW DEVICE` indicator'],
            ['4-Digit App Lock', 'Prompts on cold start and after your idle timeout; stored locally as a salted PBKDF2-SHA256 hash in `SharedPreferences` (never uploaded). Rendered as the outermost layer in `AppRoot` so nothing—not even update dialogs—leaks behind it'],
            ['Block screenshots', 'Applies Android `FLAG_SECURE`, preventing screenshots, screen recording, and task-switcher recents previews'],
          ],
        },
      },
      {
        id: 'community-governance',
        title: 'Community management, Premium, and media UI',
        paragraphs: [
          'Community owners and admins manage communities from `Community -> Manage` or `Members -> Manage`, sharing the exact REST endpoints and authorization rules as the Uxaoro web control panel. Saves are strictly serialized so pressing Back waits for any in-flight mutation rather than corrupting rollback state.',
        ],
        table: {
          headers: ['Management Area', 'Permissions and Safety Rules'],
          rows: [
            ['Details & Look', 'Edit name and description, upload avatar/cover via the built-in photo editor; only the owner can edit the public username/link'],
            ['Access Policies', 'Toggle open vs closed membership and choose who can post or invite (members, editors/moderators, or admins/owner)'],
            ['Members & Roles', 'Invite by username (respecting user privacy), assign `member`, `editor`, `moderator`, or `admin`; admins cannot grant admin or kick equal/higher ranks'],
            ['Danger Zone', 'Owner-only deletion that purges all posts, returns to Circles, and clears stale cached routes; offline cached roles are never trusted as authorization'],
          ],
        },
        bullets: [
          'Uxaoro Premium (`GET /premium/status`, `POST /premium/buy`): purchase or renew with UX balance (topped up via UX Wallet Telegram/CryptoBot invoices). Unlocks 7 server-synced cosmetics (name color, bio color, name glow, name style, profile badge, chat bubble, profile theme with presets or `#RRGGBB`) and raises backend-enforced quotas from 4 to 40 stories/day and 40 to 4,000 owned communities.',
          'Glass UI & Video Player: custom `GlassMenu` and `GlassToast` (`ui/components/GlassMenu.kt`) replace opaque Material popups without triggering cross-window Haze black-sheet bugs on OEM Android builds. `ui/media/VideoPlayer.kt` provides aspect-correct playback, poster frames, double-tap +/-10s seek, fullscreen state preservation, and looping stories.',
        ],
      },
      {
        id: 'updates-signing-ci',
        title: 'Self-updates (upd.manifest.json) and release APK signing',
        paragraphs: [
          'Release builds check `https://fourtexec.site/downloads/uxaoro/upd/upd.manifest.json` on start/resume (at most once every 6 hours, configurable under More -> App updates -> Check automatically) and on demand. The updater validates `apk.package == "org.uxaoro.app"`, downloads to `cacheDir/updates/`, verifies both file size and SHA-256 checksum, and hands off to the system installer via `FileProvider` (`REQUEST_INSTALL_PACKAGES` on Android 8+).',
          'Manifests with `"severity": "normal"` can be postponed or skipped; `"severity": "required"` (or builds below `min_supported_version_code` / past `mandatory_from`) present a blocking update gate until installed. Debug builds (`org.uxaoro.app.debug`) never auto-check and stay isolated from release signatures.',
        ],
        codeBlocks: [
          {
            label: 'Generate a stable release keystore and encode for GitHub Actions',
            language: 'bash',
            code: `keytool -genkeypair -v -keystore uxaoro-release.jks -storetype JKS \\
  -alias uxaoro-release -keyalg RSA -keysize 2048 -validity 10000

# Base64-encode for GitHub Actions secret UXAORO_KEYSTORE_BASE64:
base64 -w 0 uxaoro-release.jks      # Linux
base64 < uxaoro-release.jks | tr -d '\\n'  # macOS

# Required GitHub Actions repository secrets:
# UXAORO_KEYSTORE_BASE64
# UXAORO_KEYSTORE_PASSWORD
# UXAORO_KEY_ALIAS        (uxaoro-release)
# UXAORO_KEY_PASSWORD`,
          },
        ],
        note: {
          title: 'Keystore migration warning for older CI APKs',
          body: 'Android refuses to install a release APK signed with a new keystore over an older debug-signed APK. Before uninstalling an old CI build, pair a second trusted device under Settings -> E2EE & Devices -> Linked devices (or enable Key Backup) so you do not lose encrypted chat history.',
          tone: 'warning',
        },
      },
      {
        id: 'preflight-testing',
        title: 'Fast Kotlin pre-flight checks and testing',
        paragraphs: [
          'Because full Gradle builds are heavy during rapid edits, `tools/check_android_kotlin.py` runs fast AST/source guards plus a classpath-free `kotlinc` pass that filters out expected `androidx.*`/`android.*`/`retrofit2.*` unresolved imports while catching real syntax breakage, writes to `val`/`private set`, missing `undo =` trailing-lambda bugs, and Retrofit return-type mismatches against `data/Api.kt`.',
        ],
        codeBlocks: [
          {
            label: 'Run pre-flight checks and MockWebServer unit tests',
            language: 'bash',
            code: `# Fast Kotlin pre-flight check (uses $KOTLINC, /tmp/kt/kotlinc, or PATH)
python3 tools/check_android_kotlin.py
python3 tools/check_android_kotlin.py --no-kotlinc  # Source checks only
python3 tools/check_android_kotlin.py --heap 2g     # Larger JVM heap
python3 tools/check_android_kotlin.py --self-test   # Verify checker fixtures

# Full Android JVM regression suite (role policies, serialization, Retrofit MockWebServer)
cd Uxaoro
./gradlew testDebugUnitTest`,
          },
        ],
      },
    ],
  },
];
