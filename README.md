# fourtexec Docs

Official documentation portal for **fourtexec** open-source projects, styled to match `fourtexec.site` with dark/light themes, full-text search, and ready-to-publish GitHub Pages output.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and Verify

```bash
npm test
npm run lint
npm run build
```

The production static site is generated in `dist/` and copied directly into the repository root (`index.html`, `404.html`, `.nojekyll`, `dlogo.png`, `logo.png`, and `assets/`) using relative asset paths (`base: './'`) and hash routing (`#/...`).

## Push Directly to GitHub Pages

### Option A: Publish Directly from Repository Root (Zero Build Required)

The repository root already contains the compiled static webpage (`index.html`, `404.html`, `.nojekyll`, `dlogo.png`, `logo.png`, and `assets/`).

1. Push this repository to GitHub (for example on `main` or `ghpages`).
2. In your GitHub repository go to **Settings -> Pages -> Build and deployment**, choose **Deploy from a branch**, and select your branch + **`/ (root)`**.

### Option B: GitHub Actions (Automatic Rebuild on Push)

1. Push this repository to GitHub on the `main` branch.
2. In **Settings -> Pages -> Build and deployment**, set **Source** to **GitHub Actions** (uses `.github/workflows/deploy.yml`).

### Option C: Direct `gh-pages` Branch Push

```bash
npm run deploy
```

This rebuilds the site (updating both `dist/` and the root static files) and pushes `dist/` to the `gh-pages` branch.

### Custom Domain (`docs.fourtexec.site`)

Add a `public/CNAME` file containing:

```text
docs.fourtexec.site
```

Then configure a `CNAME` DNS record pointing `docs` to `fourtexec.github.io`.
