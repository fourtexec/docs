import type { GuideDoc } from '../types/docs';

export const GUIDES: GuideDoc[] = [
  {
    slug: 'team-conventions',
    index: '01',
    title: 'Team & Architecture',
    subtitle: 'How fourtexec builds and ships software',
    summary:
      'Meet the people behind fourtexec, review our shared engineering principles across Rust, Kotlin, Qt/Wayland, and zero-dependency web tooling, and learn how to contribute.',
    sections: [
      {
        id: 'team-roster',
        title: 'Team members',
        paragraphs: [
          'fourtexec is a small, independent team publishing open-source software on GitHub. Each contributor works across systems programming, mobile apps, testing, and web tooling.',
        ],
        table: {
          headers: ['Member', 'Role', 'Focus Areas'],
          rows: [
            ['photon444', 'Founder / Systems', 'Architecture, Rust tools, Wayland compositor, infrastructure'],
            ['Lexus', 'Vibecoder', 'Rapid prototyping, frontend experiments, web tooling'],
            ['Za kotov', 'Tester / Coder', 'Quality assurance, regression checks, application features'],
            ['DANYA', 'Developer', 'Client engineering, features, open-source maintenance'],
          ],
        },
      },
      {
        id: 'engineering-principles',
        title: 'Engineering principles',
        paragraphs: [
          'Across our repositories—from `nash` and `reaven` in Rust to `MESHFOSS` in Kotlin and `FREEHISTORIA` in zero-dependency Node.js—we favor lean dependencies, transparent source code, and self-hostable defaults.',
        ],
        bullets: [
          'Minimal runtime bloat: libc-only Rust shells, no-bundler ES-module web apps, and pure Qt/QML Linux desktops without embedded Chromium.',
          'User-owned trust boundaries: self-hosted CORS proxies for MESHFOSS Web, strict TLS-verified WSS relays for Reaven, and opt-in-only feeds for Ollama Commons.',
          'Offline and testable first: synthetic demo previews in MESHFOSS and MESHFOSS Web, plus deterministic local unit test suites.',
        ],
      },
      {
        id: 'contributing',
        title: 'Contributing and joining fourtexec',
        paragraphs: [
          'Pull requests, bug reports, and documentation updates are welcome on every public repository under `github.com/fourtexec`. Want to join the team directly? Show us something you have built or write to `join@fourtexec.site`.',
        ],
        codeBlocks: [
          {
            label: 'Standard pull request workflow',
            language: 'bash',
            code: `git clone https://github.com/fourtexec/<repo>.git
cd <repo>
git checkout -b feat/your-improvement
# Run the repository test suite before opening a PR`,
          },
        ],
      },
    ],
  },
];
