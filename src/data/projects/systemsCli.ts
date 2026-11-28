import type { ProjectDoc } from '../../types/docs';

export const SYSTEMS_CLI_PROJECTS: ProjectDoc[] = [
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
    tagline: 'Modern POSIX sh-compatible shell written in Rust with bash, zsh, and modern extensions',
    summary:
      'A fast, self-updating POSIX sh-compatible command-line shell written in Rust using only libc and rustix. Runs existing sh and bash scripts while combining zsh-grade interactive ergonomics, named-parameter functions, scoped try/catch, defer cleanup, frecency directory jumping, and context-aware history.',
    stack: ['Rust 2021', 'libc', 'rustix', 'POSIX sh', 'Linux', 'macOS', 'Android Termux'],
    quickInstall: {
      label: 'Install latest stable release with SHA-256 verification',
      language: 'sh',
      code: `wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install.sh | sh
# Or with curl:
curl -fsSL https://raw.githubusercontent.com/fourtexec/nash/main/install.sh | sh`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/nash' },
      { key: 'Crate version', value: '1.0.1 (Rust 2021, LTO + strip enabled)' },
      { key: 'Dependencies', value: 'libc 0.2 + rustix 0.38 (zero heavy third-party frameworks)' },
      { key: 'Supported platforms', value: 'Linux (x86_64/aarch64), macOS (x86_64/arm64), Android Termux (aarch64)' },
      { key: 'Config & state paths', value: '~/.nashrc, ~/.profile, ~/.local/share/nash/{history,z,last_dir}' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'installation-updating',
        title: 'Installation, login shell setup, and self-updating',
        paragraphs: [
          'The official one-line installers (`install.sh` for stable, `install-dev.sh` for rolling `devN` prereleases) auto-detect OS and CPU architecture (`linux`, `macos`, `android` on `x86_64` or `aarch64`), download the matching binary and `SHA256SUMS` over HTTPS, verify the SHA-256 digest before placing the binary into `~/.local/bin` (or `$PREFIX/bin` on Termux), update shell rc `PATH` blocks, and configure `chsh` when permitted.',
          'Once installed, `nash` manages its own upgrades and login-shell registration via built-in `install` and `update` subcommands. Because `install` and `update` are subcommands, run a local script with those names as `nash ./install` or `nash ./update`.',
        ],
        codeBlocks: [
          {
            label: 'Install channels, building from source, and login-shell setup',
            language: 'bash',
            code: `# 1. Stable installer (verifies SHA256SUMS)
wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install.sh | sh

# 2. Bleeding-edge dev build installer (latest devN tag)
wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install-dev.sh | sh

# 3. Build from source with Cargo
git clone https://github.com/fourtexec/nash.git
cd nash
cargo build --release
cargo test

# 4. Register nash as your default login shell (prints undo command)
./target/release/nash install
./target/release/nash install --prefix /opt/nash   # custom DIR/bin
./target/release/nash install --no-chsh            # install binary + hook only
./target/release/nash install --no-logo            # skip ~/.bashrc startup logo hook`,
          },
          {
            label: 'Self-updater commands (SHA-256 verified before swap)',
            language: 'bash',
            code: `nash update              # Install newest stable release (use sudo if in /usr/local/bin)
nash update dev          # Switch to newest dev build (dev1, dev2, ...)
nash update 0.1.0        # Pin or downgrade to an exact release or dev7
nash update --list       # List all releases available for your OS/CPU
nash update --check      # Check for updates only (exits 1 if update available)
nash update --force      # Reinstall current version
nash update ./nash-linux-x86_64  # Install and verify a local binary offline`,
          },
        ],
      },
      {
        id: 'language-compatibility',
        title: 'POSIX sh, bash, and zsh language support',
        paragraphs: [
          'nash executes existing POSIX `sh` and most `bash` scripts without modification while adopting the most productive semantics from `zsh`.',
        ],
        table: {
          headers: ['Origin', 'Supported Language & Runtime Features'],
          rows: [
            ['POSIX `sh`', 'Pipelines, lists (`&&`, `||`, `;`, `&`), all redirections (`<`, `>`, `>>`, `>|`, `<>`, `n>&m`, here-docs, `<<-`), `if`/`case`/`for`/`while`/`until`, functions, subshells, parameter expansions (`${x:-d}`, `${x#pat}`, `${x%%pat}`), command substitution, arithmetic, globbing, `trap`, `getopts`, `set -e/-u/-x/-f/-C`, job control (`jobs`, `fg`, `bg`, `wait`, `kill`, Ctrl-Z)'],
            ['`bash`', 'Indexed & associative arrays (`a=(1 2)`, `declare -A m=([k]=v)`, `${!m[@]}`, `${a[@]:1:2}`), `[[ ... ]]` with `=~` (`BASH_REMATCH`), `(( ... ))`, C-style `for ((;;))`, `${x/pat/rep}`, `${x:off:len}`, `${x^^}`, `${x,,}`, `${!ref}`, `${x@Q}`, brace expansion (`{a,b}`, `{1..10..2}`), here-strings `<<<`, `&>`, `|&`, process substitution `<(cmd)`/`>(cmd)`, `local`, `declare`, `printf -v`, `read -r -p -a -n -s -t -d`, `mapfile`, `pushd`/`popd`, `PIPESTATUS`, `pipefail`, `RANDOM`, `SECONDS`, `LINENO`, `PROMPT_COMMAND`, `!!`/`!$`'],
            ['`zsh`', 'Recursive `**/*.rs` and extended globs `!(x)`, `@(a|b)`, `+(...)` always enabled; last pipeline stage runs in the current shell (`echo hi | read x` works); floating-point arithmetic (`$((10 / 4.0))`, `sqrt()`, `min()`, `max()`, `round()`); `autocd`; `RPROMPT`; `precmd`/`preexec`/`chpwd` hooks; menu completion; prefix history search; aliases in scripts; `setopt`/`unsetopt`'],
          ],
        },
      },
      {
        id: 'nash-extensions',
        title: 'Modern nash-native extensions',
        paragraphs: [
          'Beyond POSIX, bash, and zsh compatibility, nash introduces clean primitives that eliminate common shell-scripting footguns.',
        ],
        table: {
          headers: ['Feature', 'Syntax / Example', 'Behavior'],
          rows: [
            ['Named parameters & defaults', '`fn deploy(env, tag=latest, ...hosts) { ... }`', 'Binds arguments to local variables, validates required parameters, and prints usage automatically on missing args'],
            ['Scoped `try` / `catch`', '`try { make; make test; } catch { echo "$ERROR"; }`', 'Stops on the first failing command inside `try` without global `set -e` quirks; captures exit code in `$ERROR`'],
            ['`defer` cleanup', '`tmp=$(mktemp); defer rm -f "$tmp"`', 'Runs deferred commands in reverse (LIFO) order when the function or shell exits regardless of return path'],
            ['One-word strict mode', '`set -o strict`', 'Enables `errexit` + `nounset` + `pipefail` together'],
            ['Built-in frecency `z`', '`z proj`', 'Jumps directly to frequently/recently visited directories stored in `~/.local/share/nash/z`'],
            ['cd without cd & typo hints', '`..`, `...`, `src/`, `gti` -> `git`', 'Bare paths change directories automatically; mistyped commands suggest the closest match'],
            ['Context-aware history', '`history --here`, `--failed`, `--long`', 'Records directory, timestamp, duration, and exit status per entry; autosuggestions prioritize commands from the current folder'],
          ],
        },
        codeBlocks: [
          {
            label: 'Named function arguments, try/catch, and defer in practice',
            language: 'sh',
            code: `fn backup(src, dest=/var/backups, ...flags) {
    tmp=$(mktemp)
    defer rm -f "$tmp"

    try {
        rsync -a "\${flags[@]}" "$src" "$dest" > "$tmp"
    } catch {
        echo "backup failed with exit code $ERROR" >&2
        return "$ERROR"
    }
}

# Calling without required argument prints:
# nash: backup: missing argument 'src'
# usage: backup <src> [dest] [flags...]`,
          },
        ],
      },
      {
        id: 'prompt-colors-editor',
        title: 'Prompt customization, file-type colors, and line editor keys',
        paragraphs: [
          '`PS1` is an ordinary shell variable defaulting to `\\U\\C\\G\\J\\M\\Q\\Z`. The prompt compiles once and recompiles only when changed, and git branch lookups are cached per directory so deep repositories stay instant. Run `unset PS1` to restore defaults or `PS1=""` for an empty prompt.',
          'Interactive shells automatically populate `LS_COLORS` (for directories, symlinks, executables, archives, media, source code, configs, and temp files) and alias `ls`, `la`, `ll`, `lla`, `l`, `dir`, `grep`, `diff`, and `tree` to colored output before reading `~/.nashrc`. Your own `LS_COLORS` is preserved and `NO_COLOR` disables coloring globally.',
        ],
        table: {
          headers: ['Prompt Escape', 'Meaning'],
          rows: [
            ['`\\U`', 'SSH `user@host` segment (shown over SSH)'],
            ['`\\C`', 'Styled current working directory'],
            ['`\\G` / `\\g`', 'Styled git branch (`\\G`) or plain git branch (`\\g`)'],
            ['`\\J`', 'Running background jobs indicator'],
            ['`\\M` / `\\L`', 'Duration of slow commands (`\\M`) or raw duration (`\\L`)'],
            ['`\\Q` / `\\?` / `\\P`', 'Failed exit status badge (`\\Q`), last exit code (`\\?`), pipeline statuses like `1|0` (`\\P`)'],
            ['`\\Z`', 'Colored prompt symbol (`RPROMPT` controls the right-hand side)'],
          ],
        },
      },
      {
        id: 'line-editor-keys',
        title: 'Interactive line editor keybindings and completion',
        paragraphs: [
          'The built-in editor supports live syntax highlighting, directory-weighted grey autosuggestions, multi-line continuation (unclosed quotes, `if` without `fi`, trailing `|`), and Tab menu completion across commands, files, `$VAR`/`${VAR}`/`$?`, `set -o` options, git subcommands/branches, cargo subcommands, and custom `complete -W "words..." cmd` lists.',
        ],
        table: {
          headers: ['Shortcut', 'Action'],
          rows: [
            ['`Tab` / `Shift-Tab`', 'Complete word; press again to open and cycle the colored completion menu'],
            ['`Right` / `End` / `Ctrl-E`', 'Accept full grey autosuggestion'],
            ['`Alt-F`', 'Accept next word of the autosuggestion (or move forward one word)'],
            ['`Up` / `Down`', 'Search history filtered by already-typed prefix (or move lines in multi-line input)'],
            ['`Ctrl-R`', 'Incremental reverse history search'],
            ['`Alt-.`', 'Insert last argument of the previous command'],
            ['`Alt-Enter`', 'Insert a literal newline inside the current command buffer'],
            ['`Ctrl-A` / `Ctrl-E` / `Ctrl-B` / `Ctrl-F` / `Alt-B`', 'Line start, line end, character and word movement'],
            ['`Ctrl-K` / `Ctrl-U` / `Ctrl-W` / `Alt-D` / `Alt-Backspace` / `Ctrl-Y`', 'Kill to end/start/word and yank from kill ring'],
            ['`Ctrl-L` / `Ctrl-C` / `Ctrl-D` / `Ctrl-Z`', 'Clear screen, cancel input, exit shell, suspend foreground job'],
          ],
        },
      },
      {
        id: 'files-env-differences',
        title: 'Configuration files, environment variables, and bash differences',
        paragraphs: [
          'When a new interactive session starts in `$HOME`, nash automatically resumes the directory your previous session exited in. Opening a terminal explicitly inside a project folder leaves it in that project folder.',
        ],
        table: {
          headers: ['File or Variable', 'Purpose'],
          rows: [
            ['`~/.nashrc`', 'Sourced by interactive shells (override `PS1`, `LS_COLORS`, aliases, hooks here)'],
            ['`~/.profile`', 'Sourced by login shells (`nash -l`)'],
            ['`~/.local/share/nash/history`', 'Context-aware command history database (override path via `NASH_HISTFILE`)'],
            ['`~/.local/share/nash/z`', 'Frecency directory database for built-in `z`'],
            ['`~/.local/share/nash/last_dir`', 'Saved previous session working directory'],
            ['`NASH_RESTORE_DIR=0`', 'Put in `~/.nashrc` to disable restoring the previous session directory'],
            ['`NASH_NO_LOGO=1`', 'Disables the startup logo hook added to `~/.bashrc` by `nash install`'],
            ['`NO_COLOR=1`', 'Turns off default `LS_COLORS` and color aliases'],
          ],
        },
        bullets: [
          'Dense arrays (zsh semantics): assigning `a[5]` pads intervening slots with empty strings, and `unset "a[i]"` shifts subsequent elements down.',
          'Always-on globs and script aliases: `**` and extended globs are always active, and aliases expand in scripts as well as interactively.',
          'In-shell pipeline tail: the final stage of a pipeline executes in the current shell when it is a builtin, function, or compound command.',
          'UTF-8 strings: invalid UTF-8 byte sequences are replaced when read into shell variables.',
          'Not implemented: `select`, `coproc`, `ulimit`, `bind`, programmable completion functions (`complete -F`), and `[n]{var}>` redirections.',
        ],
      },
      {
        id: 'source-layout',
        title: 'Internal source layout',
        paragraphs: [
          'The codebase is cleanly partitioned into parser, expander, executor, builtins, and interactive editor modules with zero external runtime bloat.',
        ],
        table: {
          headers: ['Module(s)', 'Responsibility'],
          rows: [
            ['`parser.rs`, `ast.rs`', 'Recursive-descent shell parser and abstract syntax tree'],
            ['`expand.rs`, `glob.rs`, `arith.rs`', 'Parameter/brace/tilde expansion, recursive & extended globbing, float/int arithmetic'],
            ['`exec.rs`', 'Pipelines, redirections, job control, named functions, `try`/`catch`, `defer`'],
            ['`builtins.rs`, `cond.rs`', 'Builtin commands, POSIX `test`, and `[[ ... ]]` conditional expressions'],
            ['`editor.rs`, `highlight.rs`, `prompt.rs`, `history.rs`', 'Raw-mode line editor, syntax highlighter, compiled prompt segments, contextual history'],
          ],
        },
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
    tagline: 'WSS/TLS-relayed remote shell, file transfer, live screen control, and webcam utility',
    summary:
      'A server-relayed remote administration suite written in Rust with an included Kotlin/Compose Android operator app and browser MJPEG viewer. Provides interactive PTY shells, file upload/download, screenshots, live remote desktop streaming with mouse/keyboard injection, and webcam capture over TLS-protected WebSockets with automatic Let\'s Encrypt ACME.',
    stack: ['Rust', 'WSS / rustls', 'ACME TLS-ALPN-01', 'Pure-Rust X11 (x11rb)', 'Android Compose Operator', 'MJPEG Viewer'],
    quickInstall: {
      label: 'Build zero-runtime-dependency static binary (Linux musl) or standard release',
      language: 'bash',
      code: `git clone https://github.com/fourtexec/reaven.git
cd reaven
cargo build --release
sudo install -m 0755 target/release/reaven /usr/local/bin/reaven

# Optional fully static musl build (zero shared libraries required at runtime):
rustup target add x86_64-unknown-linux-musl
cargo build --release --target x86_64-unknown-linux-musl`,
    },
    specs: [
      { key: 'Repository', value: 'fourtexec/reaven' },
      { key: 'Wire protocol', value: 'Reaven v2: JSON text frames over TLS WebSocket (`wss://host/ws`, max 32 MB/frame)' },
      { key: 'Crypto & TLS', value: 'rustls + ring + WebPKI roots (no OpenSSL runtime dependency)' },
      { key: 'Runtime shared libs', value: 'None on static musl builds (no libxcb, libX11, libdbus, libxdo, or libv4l)' },
      { key: 'Feature flags', value: 'default = ["screen", "input", "webcam"] (independently toggleable)' },
      { key: 'Android operator app', value: 'android/ (Kotlin/Compose, OkHttp 4.12 WSS, minSdk 26 / targetSdk 34)' },
      { key: 'License', value: 'MIT' },
    ],
    sections: [
      {
        id: 'architecture-transport',
        title: 'Relay architecture and secure transport modes',
        paragraphs: [
          'Reaven separates three roles: the central **relay** (`reaven server`), target **agents** (`reaven connect`), and **operators** (desktop CLI, loopback browser viewer, or Android app). Every public peer connects over TLS WebSockets (`wss://relay.example/ws`). The relay authenticates connections via an in-band `hello` frame and rewrites the `from` field on every forwarded frame so peers cannot spoof each other.',
          'Reaven refuses to expose a public plaintext TCP listener. Automatic certificates use **TLS-ALPN-01** on TCP 443, requiring no port 80 HTTP challenge server—only a DNS A/AAAA record pointing at the relay, TCP 443 reachability, and persistent storage for `~/.reaven/acme` (or `--acme-cache DIR`).',
        ],
        codeBlocks: [
          {
            label: 'Network topology and server startup modes',
            language: 'bash',
            code: `# Topology:
# [Phone / CLI / Browser] <-- WSS :443 --> [reaven server] <-- WSS :443 --> [reaven connect (PC)]

# Mode 1: Public relay with automatic Let's Encrypt (TLS-ALPN-01 on TCP 443)
sudo reaven server \\
  --acme-domain relay.example.com \\
  --acme-email you@example.com \\
  --password 'use-a-long-random-secret'

# Mode 2: Existing PEM certificate chain and key
reaven server \\
  --tls-cert fullchain.pem --tls-key privkey.pem \\
  --password 'use-a-long-random-secret'

# Mode 3: Local test relay with throwaway self-signed cert (clients pass --insecure)
reaven server --listen 127.0.0.1:17443 --self-signed --password 'test-secret'

# Mode 4: Behind nginx/Caddy TLS proxy (strictly loopback-only; refuses 0.0.0.0)
reaven server --listen 127.0.0.1:8443 --plaintext --password 'use-a-long-random-secret'`,
          },
          {
            label: 'Nginx TLS-terminating reverse proxy configuration',
            language: 'nginx',
            code: `server {
    listen 443 ssl;
    server_name relay.example.com;

    ssl_certificate     /etc/letsencrypt/live/relay.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/relay.example.com/privkey.pem;

    location /ws {
        proxy_pass http://127.0.0.1:8443;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_buffering off;
    }
}`,
          },
        ],
        table: {
          headers: ['Client `--server` Input', 'Resolved WebSocket Endpoint'],
          rows: [
            ['`relay.example.com`', '`wss://relay.example.com/ws` (port 443)'],
            ['`relay.example.com:8443`', '`wss://relay.example.com:8443/ws`'],
            ['`https://relay.example.com`', '`wss://relay.example.com/ws`'],
            ['`wss://relay.example.com/custom`', '`wss://relay.example.com/custom`'],
            ['`ws://127.0.0.1:8443/ws`', 'Direct local plaintext test against `--plaintext` loopback relay'],
          ],
        },
      },
      {
        id: 'build-feature-flags',
        title: 'Build options, feature flags, and platform notes',
        paragraphs: [
          'Reaven links zero X11, DBus, Xdo, or V4L shared libraries at runtime (`x11rb` speaks the X11 wire protocol in pure Rust). Headless servers can run the relay, `exec`, `cl`, `upload`, and `download` without any display server installed. Only building the `webcam` feature requires `libclang-dev` at compile time for v4l2 bindgen.',
        ],
        codeBlocks: [
          {
            label: 'Selective Cargo feature builds',
            language: 'bash',
            code: `# Full default build (screen + input + webcam)
cargo build --release

# Desktop control without webcam (no libclang-dev needed)
cargo build --release --no-default-features --features screen,input

# Headless relay & shell-only binary
cargo build --release --no-default-features`,
          },
        ],
        note: {
          title: 'Do not use legacy 0.2.0 prebuilt artifacts for network deployments',
          body: 'The checked-in `artifacts/reaven-0.2.0-linux-x86_64` and `android/artifacts/reaven-control-0.2.0-debug.apk` predate the WSS v2 transport and speak legacy plaintext TCP. Always compile from source for TLS-protected deployments. Linux/X11 is end-to-end verified; on Wayland, capture/control operates through XWayland (native Wayland windows require PipeWire/portal support not included in this build); Windows and macOS are experimental.',
          tone: 'warning',
        },
      },
      {
        id: 'cli-commands-reference',
        title: 'Complete CLI command reference',
        paragraphs: [
          'Set `REAVEN_PASSWORD` in your environment instead of passing `--password` on every invocation. Pass `--insecure` (or `REAVEN_INSECURE=true`) strictly for local self-signed testing.',
        ],
        codeBlocks: [
          {
            label: 'Agent registration, shell, exec, file transfer, and discovery',
            language: 'bash',
            code: `export REAVEN_PASSWORD='use-a-long-random-secret'

# Start agent on target machine (add --no-input to make it strictly view-only)
reaven connect --server relay.example.com --name desktop [--no-input]
reaven install-autostart --server relay.example.com --name desktop [--no-input]

# Discovery
reaven peers   --server relay.example.com
reaven screens --server relay.example.com --target desktop
reaven cameras --server relay.example.com --target desktop

# Interactive PTY shell, one-shot command, and file transfer
reaven cl       --server relay.example.com --target desktop
reaven exec     --server relay.example.com --target desktop --command 'uname -a'
reaven upload   --server relay.example.com --target desktop ./local.txt /tmp/local.txt
reaven download --server relay.example.com --target desktop /var/log/syslog ./syslog`,
          },
          {
            label: 'Screenshots, live browser screen viewer, webcam, and scripted input',
            language: 'bash',
            code: `# Single JPEG screenshot
reaven screenshot --server relay.example.com --target desktop \\
  --output shot.jpg --monitor 0 --quality 85 --max-width 1920

# Live MJPEG viewer with mouse/keyboard control (default http://127.0.0.1:8080/)
reaven screen --server relay.example.com --target desktop \\
  --monitor 0 --fps 12 --quality 70 --max-width 1600 \\
  --bind 127.0.0.1:8080 [--view-only] [--no-viewer] [--record frames/] [--duration 30]

# Live webcam stream or single snapshot (no pointer injection on camera streams)
reaven webcam --server relay.example.com --target desktop --index 0 --bind 127.0.0.1:8081 --fps 10
reaven webcam --server relay.example.com --target desktop --index 0 --snapshot face.jpg

# Direct resolution-independent input injection (normalized 0.0..1.0 coords; start a stream first)
reaven input --server relay.example.com --target desktop --at 0.5,0.5 --click left
reaven input --server relay.example.com --target desktop --at 0.1,0.1 --click right --double
reaven input --server relay.example.com --target desktop --scroll -3
reaven input --server relay.example.com --target desktop --key Return
reaven input --server relay.example.com --target desktop --text 'hello world'
reaven input --server relay.example.com --target desktop --combo ctrl+alt+t`,
          },
        ],
        bullets: [
          'Browser viewer shortcuts: click canvas to focus, press `C` to toggle control mode, click Snapshot to download the current JPEG frame, Fit/Actual to toggle zoom, and use footer buttons for text entry, `Ctrl+Alt+T`, `Alt+Tab`, `Enter`, and `Esc`. Touch supports one-finger drag (move), tap (click), and two-finger drag (scroll).',
          'Binding `--bind 0.0.0.0:8080` exposes the unauthenticated local viewer to your LAN (Reaven prints a loud warning); prefer loopback or use `--view-only`.',
        ],
      },
      {
        id: 'android-operator',
        title: 'Android operator app',
        paragraphs: [
          'The `android/` directory contains a Kotlin/Compose operator console (`minSdk 26`, `targetSdk 34`, OkHttp 4.12.0 WSS). The phone acts strictly as an operator: it runs no agent and no background service, and cleartext TCP is disabled in the manifest. System CA certificates are trusted automatically so Let\'s Encrypt relays work out of the box.',
        ],
        table: {
          headers: ['Screen', 'Capabilities'],
          rows: [
            ['Connect', 'Relay host/port (default 443), shared password, and a local-testing "Allow self-signed certificate" toggle; saved between launches'],
            ['Machines', 'Polls online agents every 3 seconds showing hostname, OS, and version'],
            ['Screen', 'Live JPEG stream with normalized touch mapping (tap=click, hold=right-click, drag=press/move/release), scroll buttons, Enter/Esc/Tab/Ctrl+C/Alt+Tab/Win keys, text input, gallery Snapshot, and live FPS/quality sliders'],
            ['Console', 'One-shot `exec` command runner with quick presets (`uname -a`, `uptime`, `df -h`) and scrollback'],
            ['Camera', 'Enumerates remote webcams, streams live video, and saves single-frame snapshots to the phone gallery'],
          ],
        },
        codeBlocks: [
          {
            label: 'Build and install the Android WSS operator app',
            language: 'bash',
            code: `cd reaven/android
gradle wrapper           # Or open android/ directly in Android Studio
./gradlew assembleDebug
adb install app/build/outputs/apk/debug/app-debug.apk`,
          },
        ],
      },
      {
        id: 'protocol-wire-format',
        title: 'Protocol v2 wire format',
        paragraphs: [
          'Every protocol message is one UTF-8 JSON object in a single WebSocket text frame (`MAX_FRAME_BYTES = 32 MB`). Envelopes carry a snake_case `type` discriminator (`hello`, `welcome`, `error`, `list_peers`, `peer_list`, `request`, `response`). `result` on `response` frames is deliberately untagged: an object on success, or a bare error string on failure.',
        ],
        codeBlocks: [
          {
            label: 'Handshake, discovery, and screenshot request/response frames',
            language: 'json',
            code: `// 1. Peer -> Relay handshake (kind: "agent" | "operator")
{"type":"hello","name":"operator-1","password":"secret","kind":"operator","info":{"name":"operator-1","kind":"operator","os":"linux","hostname":"laptop","version":"0.2.0"}}
// Relay -> Peer
{"type":"welcome"}

// 2. Discovery (returns agents only)
{"type":"list_peers","id":"<uuid>","from":""}

// 3. One-shot request & untagged response
{"type":"request","id":"<uuid>","from":"","target":"desktop","op":{"op":"screenshot","monitor":0,"quality":85,"max_width":1920}}
{"type":"response","id":"<uuid>","from":"desktop","to":"operator-1","result":{"kind":"image","data":"<base64 JPEG>","width":1920,"height":1080,"format":"jpeg"}}`,
          },
        ],
      },
      {
        id: 'security-model',
        title: 'Security model and operational boundaries',
        paragraphs: [
          'Reaven is an open-source remote administration utility with explicit trust assumptions you must read before deploying.',
        ],
        bullets: [
          'Hop-by-hop TLS, not E2EE: TLS 1.2/1.3 encrypts links between peers and the relay against passive interception and MITM, but the relay terminates TLS to route frames. Run your own trusted relay.',
          'Single shared password: there are no per-device keys, no per-user ACLs, and no command sandboxes. Anyone holding the relay password can control every connected agent unless the agent was started with `--no-input`.',
          'Never expose no-password mode to a network, and restrict `~/.reaven/acme` permissions to the relay service user.',
          'Console visibility only: the agent logs stream start/stop, shell opens, and rejected input to its local console, and draws nothing on the watched framebuffer. Only run agents on machines you own or administer with full user knowledge.',
          'Android password storage: the operator app stores the relay password in standard `SharedPreferences`; do not use it on a shared phone. No audio, clipboard sync, or mobile file-transfer UI is implemented.',
        ],
      },
      {
        id: 'testing-layout',
        title: 'Testing suite and source layout',
        paragraphs: [
          'Reaven ships unit tests, full self-signed WSS Xvfb end-to-end tests, a dependency-free Android wire-format simulator, and a headless Chromium DevTools test for the MJPEG viewer.',
        ],
        codeBlocks: [
          {
            label: 'Run unit, end-to-end, Android protocol, and browser viewer tests',
            language: 'bash',
            code: `# Run full suite (Xvfb tests require xvfb-run, Xvfb, xdotool, chromium)
./tests/run_all.sh

# Pure Rust unit tests (protocol, URL normalization, coordinate math)
cargo test

# End-to-end WSS + Xvfb capture/click/view-only/auth checks
./tests/e2e.sh

# Verify Android JSON wire compatibility without an emulator
xvfb-run -a tests/android_client_sim.py ./target/debug/reaven`,
          },
        ],
      },
    ],
  },
];
