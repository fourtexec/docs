import type { ProjectDoc } from '../../types/docs';

export const DESKTOP_INFRA_PROJECTS: ProjectDoc[] = [
  {
    slug: 'newteller',
    index: '04',
    name: 'NewTeller',
    repoName: 'fourtexec/newteller',
    repoUrl: 'https://github.com/fourtexec/newteller',
    category: 'desktop-infra',
    categoryLabel: 'Desktop & Infra',
    status: 'Alpha',
    language: 'C++20 / QML / Rust',
    license: 'MIT',
    branch: 'main',
    tagline: 'Complete standalone Wayland desktop session with wlroots compositor, Qt 6/QML shell, and Rust core',
    summary:
      'An open-source Wayland desktop environment for Debian 13, Ubuntu 26.04, Arch Linux, and Fedora 42+. Combines a dedicated wlroots 0.18/0.19/0.20 compositor (newteller-compositor), C++20/Qt 6 + QML shell (no Chromium), optional Rust core + newteller-ctl CLI, native StatusNotifier tray, built-in polkit agent, themes, plugins, live ISO builder, and atomic self-updates with rollback.',
    stack: [
      'C++20',
      'Qt 6 / QML',
      'wlroots 0.18–0.20',
      'Wayland / XWayland',
      'Rust (newteller-core)',
      'IconKit',
      'Polkit',
    ],
    quickInstall: {
      label: 'Install build dependencies and compile NewTeller (Debian 13 / Ubuntu 26.04 / Arch / Fedora 42+)',
      language: 'sh',
      code: `git clone https://github.com/fourtexec/newteller.git
cd newteller
sudo bash scripts/install-build-deps.sh
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX=/usr
cmake --build build -j"$(nproc)"
sudo cmake --install build`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/newteller (version 0.3.0)' },
      { key: 'Supported distros', value: 'Debian 13 (trixie), Ubuntu 26.04 LTS, Arch Linux, Fedora 42+' },
      { key: 'Compositor & protocols', value: 'newteller-compositor (C11, wlroots 0.18/0.19/0.20, XWayland, layer-shell)' },
      { key: 'Shell & UI', value: 'C++20 + Qt 6.4+ QML scene graph (embedded via Qt resources; zero Chromium)' },
      { key: 'Rust core (optional)', value: '-DNEWTELLER_WITH_RUST=AUTO|ON|OFF -> libnewteller_core.a + newteller-ctl' },
      { key: 'Config & theme paths', value: '~/.config/newteller/{shell.json,compositor.conf,outputs.conf,themes/,plugins/}' },
      { key: 'Update & rollback paths', value: 'https://fourtexec.site/newteller/update.json | /var/lib/newteller' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'architecture-protocols',
        title: 'Desktop architecture and Wayland protocol stack',
        paragraphs: [
          'NewTeller owns the entire graphical session—no GNOME, KDE, or external desktop environment is required. `newteller-session` launches `newteller-compositor` over DRM/KMS and libinput, starts the Qt 6/QML `newteller` shell as its first client via `wlr-layer-shell`, and runs both native Wayland apps and legacy X11 apps (through XWayland) seamlessly.',
          'The shell QML and built-in themes (`default`, `light`, `nord`, `ocean`, `sunrise`, `highcontrast`) are compiled directly into the `newteller` binary via Qt resources, preventing accidental UI breakage. Note that Debian 12 and Ubuntu 24.04 ship older Qt5 LayerShellQt and wlroots packages and are not supported.',
        ],
        table: {
          headers: ['Protocol / Subsystem', 'Role in NewTeller'],
          rows: [
            ['`wlr-layer-shell` & `xdg-shell`', 'Panel space reservation, desktop background layer, top-layer dropdowns/menus, and standard windows'],
            ['`XWayland`', 'Runs legacy X11 Linux apps; live X11/XWayland window previews in dock (`dock.thumbnails`)'],
            ['`security-context`', 'Blocks sandboxed Flatpak apps from capturing the screen, reading other apps\' clipboards, injecting input, or drawing over the desktop'],
            ['`ext-session-lock-v1`', 'Hardened lock screen (`newteller-lock` via gtklock 3.0+ or swaylock); restarts crashed locker instead of unlocking'],
            ['`xdg-foreign` & `foreign-toplevel` (wlr/ext)', 'Centers portal dialogs over parent windows and exposes active/minimized/maximized toplevel tracking'],
            ['`wlr-screencopy` & `ext-image-copy-capture`', 'Screenshots (`grim`), screen recording (`wf-recorder`), and `xdg-desktop-portal-wlr` screen sharing'],
            ['`tablet-v2`, `pointer-constraints`, `shortcuts-inhibit`', 'Pressure/tilt drawing tablets (Krita/GIMP), mouse look in 3D games/Blender, full key capture in VMs (`Super+Escape` releases)'],
            ['`text-input-v3` & `input-method-v2`', 'IBus and fcitx5 IME pre-edit & candidate windows (never routed through lock screen)'],
            ['`wlr-output-management` & `wlopm`', 'Multi-monitor layout/scale (`~/.config/newteller/outputs.conf`, 200% HiDPI default) and DPMS power control'],
            ['`idle-inhibit` & `org.freedesktop.ScreenSaver`', 'Keeps screen awake during video playback (VLC, browsers, XWayland, Flatpak portal `Inhibit=gtk`)'],
          ],
        },
      },
      {
        id: 'shell-desktop-features',
        title: 'Shell components, system services, and desktop UX',
        paragraphs: [
          'Every floating popup (Start menu, Quick Settings, Notification Centre, Clock, Dock menu, Tray menu) uses `qml/DropdownWindow.qml` anchored directly to its panel trigger button with screen-edge clamping, flip fallback, and Escape dismissal.',
        ],
        bullets: [
          'Panel & Dock: configurable edge (`bottom`, `top`, `left`, `right`), optional auto-hide, draggable pinned apps, running badges, single-button or per-window dock grouping, live thumbnails, and panel shortcuts (scroll over indicators = +/-5% volume, middle-click = mute, right-click bell = Do Not Disturb).',
          'Start Menu & Search: fuzzy typo-tolerant search, automatic QWERTY/Russian layout fallback ("ашкуащч" finds Firefox), inline calculator (`2^10`, `(15,5-3)/4` + Enter copies), recent files (`recently-used.xbel`), Settings page deep links, and optional DuckDuckGo web search row.',
          'System Tray (`StatusNotifierWatcher`): native `org.kde.StatusNotifierItem` host for Qt, Electron, and GTK tray applets with full `com.canonical.dbusmenu` rendering (submenus, checkable items, separators) and automatic yield if another tray host owns the session.',
          'Quick Settings & Media: MPRIS media controls, PipeWire/PulseAudio sound output/mic/per-app mixer (`pactl`/`wpctl`), display brightness, NetworkManager Wi-Fi scanner/WPA2/WPA3/hidden-network joiner, Bluetooth pairing agent (shows PIN/passkey notifications even in DND), Night Light (`wlsunset`), Power Profiles (`power-profiles-daemon`, auto battery saver at 20%, alerts at 10%/5%), Keep Screen Awake, and Screen Recorder (`wf-recorder` MP4 to `~/Videos/Screencasts`).',
          'Notification Daemon: grouped history, inline reply (Telegram Desktop, KDE Connect), stripped safe markup (`body-markup`, no remote image loading), progress `value` bars, `quietInFullscreen`, and removable USB drive mount/eject notifications via UDisks2.',
          'Built-In Administrator Prompt (Polkit Agent): renders a dimmed UAC-style authentication card (`libpolkit-agent-1`, toggleable via `security.builtinAgent`) and supports "Open with root" (`newteller-run-as-root` via `pkexec`) from dock/start-menu context menus.',
          'Desktop Grid & Wallpapers: shared snap grid for `~/Desktop` icons and widgets (`desktop.gridPositions`), per-monitor wallpapers, slideshow mode, right-click trash/rename/new folder, and `Super+V` clipboard history (automatically ignores secret entries flagged by KeePassXC/Bitwarden).',
        ],
      },
      {
        id: 'session-modes-install',
        title: 'Session modes, release archives, ISO builder, and updates',
        paragraphs: [
          'Install from source, from per-distro CI ZIP releases (`debian13-x86_64`, `ubuntu26.04-x86_64`, `arch-x86_64`, `fedora<N>-x86_64`), or build a bootable live installer ISO.',
        ],
        table: {
          headers: ['Mode', 'Command / Entry Point', 'Purpose'],
          rows: [
            ['Full login session', 'Select **NewTeller** in your display manager or run `newteller-session` on a free TTY', 'Compositor owns DRM/KMS and libinput directly (never run from inside another GUI)'],
            ['Nested window (dev)', '`newteller-compositor --nested=1280x800 --shell ./build/newteller`', 'Runs inside an existing Wayland desktop for development and visual checks'],
            ['Headless CI mode', '`newteller-compositor --headless=1280x800 --shell ./build/newteller`', 'Zero display output; supports `grim` captures and `WLR_RENDERER=pixman`'],
            ['Fallback layer client', '`newteller` (or `QT_QPA_PLATFORM=... newteller`)', 'Runs the shell panel inside sway, Hyprland, KDE Plasma, labwc, Wayfire, niri, or GNOME XWayland'],
          ],
        },
        codeBlocks: [
          {
            label: 'Install prebuilt release ZIP, build bootable live ISO, or manage updates & rollback',
            language: 'sh',
            code: `# 1. Verify and install a distro-matched release archive (example: Debian 13)
sha256sum -c newteller-commit-<SHA>-debian13-x86_64.zip.sha256
unzip newteller-commit-<SHA>-debian13-x86_64.zip
cd newteller-commit-<SHA>-debian13-x86_64
sudo bash install.sh

# 2. Build a bootable live ISO with graphical NewTeller installer
sudo iso/build-iso.sh debian   # Supports: debian | ubuntu | arch | fedora

# 3. Check for or install updates from terminal / SSH
newteller --check-update       # Exit codes: 0 = up to date, 10 = update available, 1 = failed
newteller --install-update     # Downloads HTTPS archive, verifies SHA-256, runs pkexec install

# 4. Roll back to the previous cached build (even from a Ctrl+Alt+F3 text console)
sudo newteller-update-install --rollback`,
          },
        ],
        note: {
          title: 'Atomic updates and emergency rollback',
          body: 'NewTeller checks `https://fourtexec.site/newteller/update.json` (overridable via `NEWTELLER_UPDATE_URL`), compares against `/usr/share/newteller/BUILDINFO`, verifies SHA-256 as root via `pkexec newteller-update-install`, and keeps both the current and previous archives in `/var/lib/newteller` so `--rollback` can always restore a working session.',
        },
      },
      {
        id: 'keyboard-shortcuts',
        title: 'Global keyboard shortcuts and gestures',
        paragraphs: [
          'The compositor intercepts global shortcuts even while an application holds focus, and matches letter shortcuts by physical US key position so `Super+V`, `Super+L`, and custom bindings work identically under Russian, Greek, or other non-Latin keyboard layouts.',
        ],
        table: {
          headers: ['Shortcut / Gesture', 'Action'],
          rows: [
            ['`Super` (tap) / `Alt+F2` / `Super+R`', 'Toggle Start menu / Open Run dialog (supports URLs, paths, history)'],
            ['`Super+Return` / `Super+E` / `Super+S` or `Super+I`', 'Open terminal / Home folder / Settings window'],
            ['`Super+Q` or `Alt+F4` / `Ctrl+Shift+Esc`', 'Close focused window / Force Quit dialog (auto-opens on hung windows)'],
            ['`Super+Left/Right/Up/Down`', 'Snap left/right half (then Up/Down for quarter), maximize, restore'],
            ['`Super+Shift+Left/Right` / `Super+Drag`', 'Move window to another monitor / Move (left-drag) or resize (right-drag) anywhere in window'],
            ['`Alt+Tab` / `` Alt+` `` / `Super+Tab`', 'MRU window switcher with live preview / Cycle same-app windows / Desktop Overview'],
            ['`Super+1..9` / `Super+D` / `Super+F` / `Alt+Space`', 'Launch or focus Nth dock app / Show desktop / Fullscreen / Window menu (always on top, sticky)'],
            ['`Ctrl+Super+Left/Right` or `Ctrl+Super+1..9`', 'Switch virtual workspace (add `Shift` to carry focused window; 4-finger swipe switches desktops)'],
            ['`Print` / `Super+Shift+S` / `Alt+Print` / `Super+Alt+R`', 'Full screenshot / Area screenshot (`slurp`) / Active window screenshot / Start-stop MP4 screen recording'],
            ['`Super+L` / `Super+V` / `Super+.` / `Super+Space`', 'Lock session / Clipboard history / Symbol & emoji picker (`wtype`) / Next keyboard layout'],
            ['`Super+A` / `Super+N` / `Super+Escape` / `Ctrl+Alt+F1..F12`', 'Quick settings / Notifications / Release VM shortcut inhibit / Switch Linux virtual console'],
          ],
        },
      },
      {
        id: 'configuration-materials-themes',
        title: 'Configuration (shell.json), surface materials, and themes',
        paragraphs: [
          '`~/.config/newteller/shell.json` is a flat JSON file with dotted keys that live-reloads on edit without restarting the shell. You can also manage every key graphically via `newteller --settings` or programmatically via `newteller-ctl`.',
        ],
        table: {
          headers: ['Key (`shell.json`)', 'Default', 'Purpose'],
          rows: [
            ['`panel.position` / `panel.height` / `panel.margin`', '`"bottom"` / `48` / `0`', 'Panel edge (`bottom`/`top`/`left`/`right`), thickness in px, edge gap'],
            ['`panel.autoHide` / `panel.autoHideDelay`', '`false` / `400`', 'Collapse panel to edge strip after delay (ms)'],
            ['`panel.material` / `dock.material` / `windows.material`', '`"theme"` / `"translucent"` / `"theme"`', 'Surface material: `theme`, `opaque`, `translucent`, `frosted`, `liquid`, or `none` (dock only)'],
            ['`dock.showWindows` / `dock.group` / `dock.thumbnails`', '`true` / `false` / `true`', 'Show running windows, group windows per app, live X11/XWayland hover previews'],
            ['`tray.enabled` / `tray.menus` / `panel.indicators`', '`true` / `true` / `true`', 'StatusNotifierWatcher tray, DBusMenu rendering, bell & quick settings triggers'],
            ['`theme.name` / `theme.autoReload`', '`"default"` / `true`', 'Built-in (`default`, `light`, `nord`, `ocean`, `sunrise`, `highcontrast`) or custom theme JSON'],
            ['`desktop.wallpaper` / `desktop.perMonitorWallpaper`', '`""` / `false`', 'Global or per-monitor wallpaper (`multiMonitor.wallpapers`) + slideshow option'],
            ['`icons.path` / `icons.set`', '`""` / `"lucide"`', 'Optional local IconKit override path (e.g. `~/iconkit/icons`) and preferred set'],
            ['`shell.language` / `keyboard.layoutPerWindow`', '`"auto"` / `false`', 'Live UI language (`auto`, `en`, `ru`); per-window keyboard layout memory'],
            ['`power.screenOffAfter` / `power.lockAfter` / `power.batterySaver`', 'Configurable', 'Idle DPMS blanking, auto-lock timeout, and automatic 20% battery-saver switch'],
            ['`updates.autoCheck` / `updates.autoDownload`', '`true` / `false`', '12-hour update checks and optional background pre-download'],
          ],
        },
        codeBlocks: [
          {
            label: 'Custom theme file (~/.config/newteller/themes/custom.json)',
            language: 'json',
            code: `{
  "background": "#101820",
  "foreground": "#e6edf3",
  "accent": "#ff7a00",
  "surface": "#1a2533",
  "border": "#2c3e50",
  "muted": "#7f8c8d",
  "opacity": 0.9,
  "radius": 12,
  "fontSize": 10,
  "fontFamily": "Inter"
}`,
          },
        ],
      },
      {
        id: 'cli-ipc-dbus',
        title: 'CLI (newteller-ctl), compositor IPC, and D-Bus automation',
        paragraphs: [
          'The Rust workspace builds `newteller-ctl`, a standalone CLI for inspecting and mutating configuration, searching apps, and exporting diagnostics (`--json` supported on every subcommand). Meanwhile, `newteller-compositor` exposes an IPC socket (`$NEWTELLER_IPC`) and the shell exports `org.newteller.Shell` on the session D-Bus.',
        ],
        codeBlocks: [
          {
            label: 'newteller-ctl commands, compositor IPC, and D-Bus control',
            language: 'sh',
            code: `# Standalone CLI (works with or without a running session)
newteller-ctl list                     # Effective configuration
newteller-ctl schema                   # Machine-readable key schema
newteller-ctl set panel.position top   # Type-coerced live setting edit
newteller-ctl validate                 # Validate shell.json for errors
newteller-ctl search terminal --json   # Ranked fuzzy app search
newteller-ctl running                  # Active applications
newteller-ctl metrics                  # CPU, RAM, network, battery, disk snapshot
newteller-ctl doctor                   # Full bug-report diagnostics

# Compositor IPC socket ($NEWTELLER_IPC)
newteller-compositor --msg reload
newteller-compositor --msg lock
newteller-compositor --msg "dpms off"
newteller-compositor --msg "workspace 2"
newteller-compositor --msg windows     # Flags: f=focused m=min x=max F=full t=top s=sticky h=hung
newteller-compositor --msg "always-on-top 12 toggle"
newteller-compositor --msg "kill 12"   # Force-quit hung window (never kills shell/compositor)

# Shell CLI flags
newteller --settings                   # Open built-in Settings GUI
newteller --theme nord --diagnostics   # Launch with theme override / dump diagnostics`,
          },
        ],
      },
      {
        id: 'plugin-sdk-testing',
        title: 'Plugin SDK (QML) and automated test suite',
        paragraphs: [
          'Plugins are directories containing `manifest.json` and a QML entry file, discovered in order from `$NEWTELLER_PLUGIN_PATH`, `~/.config/newteller/plugins/`, and `/usr/share/newteller/plugins/`. Bundled plugins include `desktop-clock`, `desktop-sysinfo`, `desktop-weather` (Open-Meteo, no API key), and `panel-system-monitor`.',
        ],
        table: {
          headers: ['QML Global Object', 'Exposed Properties & Methods'],
          rows: [
            ['`Theme`', '`background`, `foreground`, `accent`, `surface`, `border`, `muted`, `opacity`, `radius`, `fontSize`, `fontFamily`'],
            ['`Settings`', '`values` (reactive map), `value(key)`, `setValue(key, v)`'],
            ['`Apps`', '`search(text, n)`, `searchDetailed(text, n)`, `byId(id)`, `categories`, `recent(n)`, `isRunning(id)`, `launch(id)`, `matchWindowApp(appId, title)`'],
            ['`Shell`', '`now`, `iconUrl(name)`, `openUrl`, `openPath`, `runShell`, `terminal`, `clipboardText`, `saveTextFile`, `openSettings`, `lock`, `logout`, `suspend`, `reboot`, `powerOff`, `version`, `hostname`, `distro`, `kernelVersion`'],
            ['`System`', '`cpuPercent`, `cpuCount`, `load1/5/15`, `memoryPercent`, `memoryText`, `networkDownText`, `networkUpText`, `uptimeText`, `processes`, `battery*`, `temperatureText`, `disks`, `refresh()`'],
            ['`Windows` & `Plugins`', '`windows`, `activate(id)`, `closeWindow(id)`, `minimize(id)`, `toggleMaximized(id)`, `ofType(type)`, `setEnabled(id, bool)`, `rescan()`'],
          ],
        },
        codeBlocks: [
          {
            label: 'Plugin manifest.json and full NewTeller test suite',
            language: 'sh',
            code: `# Example plugin manifest.json:
# { "id": "my-widget", "name": "My Widget", "version": "1.0.0",
#   "type": "desktop", "entry": "Widget.qml", "x": 60, "y": 60, "order": 10 }

# Run all NewTeller tests:
bash tests/platform.sh             # Distro detection checks
cd rust && cargo test --workspace  # Rust core & newteller-ctl unit tests
python3 tests/qml_smoke.py         # Offscreen PySide6 QML verification (0 warnings allowed)
WLR_RENDERER=pixman bash tests/session_smoke.sh  # Headless compositor + grim frame test`,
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
    tagline: 'Unified distribution of 9,404 standalone static and SMIL-animated SVG icons',
    summary:
      'The shared open-source icon repository powering fourtexec desktop and web projects (including NewTeller and MESHFOSS Web). Bundles 9,404 standalone 24x24 SVG files across Tabler, Lucide, Material Line (line-md), SVG Spinners, and EOS Icons with zero JS/CSS animation dependencies and a machine-readable icons/index.json manifest.',
    stack: ['SVG', 'SMIL Animation', 'Tabler Icons', 'Lucide', 'Material Line (line-md)', 'SVG Spinners', 'EOS Icons'],
    quickInstall: {
      label: 'Clone IconKit and query icons/index.json programmatically',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/iconkit.git
# Example integration with NewTeller:
# Set "icons.path": "/home/<user>/iconkit/icons" in ~/.config/newteller/shell.json`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/iconkit' },
      { key: 'Total SVG assets', value: '9,404 standalone self-contained .svg files (24x24 default viewBox)' },
      { key: 'Static icons', value: '8,117 (Tabler Outline, Tabler Filled, Lucide)' },
      { key: 'SMIL animated icons', value: '1,287 (line-md, svg-spinners, eos-icons — zero CSS or JS required)' },
      { key: 'Catalog manifest', value: 'icons/index.json' },
      { key: 'Snapshot origin', value: 'Collected 2026-10-12 from upstream GitHub/GitLab & @iconify-json/*' },
      { key: 'Licenses', value: 'MIT & ISC (commercial use allowed; per-set LICENSE bundled)' },
    ],
    sections: [
      {
        id: 'catalog-breakdown',
        title: 'Included icon collections and licensing',
        paragraphs: [
          'Every icon in IconKit is extracted into an individual standalone `.svg` file with a normalized `viewBox`, preserving upstream vector paths untouched and placing each collection\'s upstream `LICENSE` file directly inside its directory.',
        ],
        table: {
          headers: ['Collection', 'Directory Path', 'Count', 'Animation', 'License', 'Author / Maintainer'],
          rows: [
            ['Tabler Icons (outline)', '`icons/tabler/outline/`', '5,184', 'Static', 'MIT', 'Pawel Kuna / Tabler'],
            ['Tabler Icons (filled)', '`icons/tabler/filled/`', '1,054', 'Static', 'MIT', 'Pawel Kuna / Tabler'],
            ['Lucide', '`icons/lucide/`', '1,879', 'Static', 'ISC', 'Lucide Contributors'],
            ['Material Line Icons (`line-md`)', '`icons/animated/line-md/`', '1,231', 'SMIL', 'MIT', 'Vjacheslav Trushkin'],
            ['SVG Spinners', '`icons/animated/svg-spinners/`', '46', 'SMIL', 'MIT', 'Utkarsh Verma'],
            ['EOS Icons', '`icons/animated/eos-icons/`', '10', 'SMIL', 'MIT', 'SUSE UX/UI team'],
          ],
        },
        note: {
          title: 'Commercial use and redistribution requirements',
          body: 'Both MIT and ISC permit commercial and open-source use without requiring in-app UI attribution, provided you retain the bundled `LICENSE` file alongside any redistributed icon set.',
        },
      },
      {
        id: 'usage-patterns',
        title: 'HTML, inline currentColor, and programmatic index.json usage',
        paragraphs: [
          'Because every asset is a self-contained SVG file, you can reference it via `<img>` for browser HTTP caching, inline it directly into HTML/JSX/QML for dynamic `currentColor` theming, or build custom SVG sprites (as MESHFOSS Web does via `node tools/build-icons.mjs ../iconkit`).',
        ],
        codeBlocks: [
          {
            label: 'Direct <img>, inline currentColor, and index.json catalog lookup',
            language: 'html',
            code: `<!-- 1. Direct static image (works for both static and SMIL-animated SVGs) -->
<img src="icons/lucide/rocket.svg" width="24" height="24" alt="Launch">
<img src="icons/animated/svg-spinners/ring-resize.svg" width="24" height="24" alt="Loading">

<!-- 2. Inline SVG for dynamic theme coloring via parent CSS color -->
<span style="color: #fafafa">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
       fill="none" stroke="currentColor" stroke-width="2">...</svg>
</span>`,
          },
          {
            label: 'Programmatic discovery using icons/index.json',
            language: 'js',
            code: `const index = await fetch('icons/index.json').then((r) => r.json());
const lineMd = index.sets.find((s) => s.id === 'line-md');
// lineMd.icons -> ['account', 'alarm-light', 'alert', ...]

// Filter looping vs one-shot transition icons:
const loops = lineMd.icons.filter((name) => name.endsWith('-loop'));
const transitions = lineMd.icons.filter((name) => name.endsWith('-transition'));`,
          },
        ],
      },
      {
        id: 'smil-animations',
        title: 'How SMIL animated icons work',
        paragraphs: [
          'All 1,287 icons under `icons/animated/` encode motion natively using SVG SMIL tags (`<animate>`, `<animateTransform>`). They require zero external CSS keyframes or JavaScript runtimes.',
        ],
        bullets: [
          'Cross-context playback: animations run whether embedded inline, via `<img>`, via `<object>`, or as CSS `background-image` in all modern browsers (Chrome, Firefox, Safari, Edge).',
          'Naming convention: icons ending in `-loop` animate continuously (ideal for spinners and active indicators), while icons ending in `-transition` play their entrance stroke animation once.',
          'Color inheritance: most icons use `currentColor` so setting CSS `color` on a parent element recolors the animated strokes automatically.',
          'Upstream extraction: animated collections were expanded from `@iconify-json/*` packages into individual standalone `.svg` files with exact `viewBox` attributes.',
        ],
      },
      {
        id: 'directory-tree',
        title: 'Repository directory structure',
        paragraphs: [
          'Use the exact folder layout below when mounting IconKit in NewTeller, bundling sprites for MESHFOSS Web, or hosting icons on a static CDN.',
        ],
        codeBlocks: [
          {
            label: 'IconKit directory tree',
            language: 'text',
            code: `icons/
  tabler/
    outline/             # 5,184 outline icons
    filled/              # 1,054 filled icons
    LICENSE              # MIT
  lucide/                # 1,879 24x24 stroke icons
    LICENSE              # ISC
  animated/
    line-md/             # 1,231 SMIL transitions, loaders, live icons + LICENSE
    svg-spinners/        # 46 SMIL spinners/loaders + LICENSE
    eos-icons/           # 10 SMIL symbols (loaders, atom, compass) + LICENSE
  index.json             # Machine-readable catalog of all sets & icon names`,
          },
        ],
      },
    ],
  },
];
