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

The production static site is generated in `dist/` using relative asset paths (`base: './'`) and hash routing (`#/...`), so it works at both root custom domains (`docs.fourtexec.site`) and repository subpaths (`fourtexec.github.io/docs/`).

## Push Directly to GitHub Pages

### Option A: Use the Pre-Built `docs/` Files Immediately (Zero Build Required)

The compiled static site is already built inside `docs/` (`docs/index.html`, `docs/404.html`, `docs/.nojekyll`, and `docs/assets/`).

- **Copy straight into a Pages repo**: copy the contents of `docs/` directly into the root of your GitHub Pages repository (for example branch `ghpages` or `gh-pages`) and push — it works immediately with no Node.js or build step.
- **Serve from `/docs` on `main`**: push this entire repository to GitHub, open **Settings -> Pages -> Build and deployment**, choose **Deploy from a branch**, and select `main` + `/docs`.

### Option B: GitHub Actions (Automatic Rebuild on Push)

1. Push this repository to GitHub on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial fourtexec docs"
   git branch -M main
   git remote add origin https://github.com/fourtexec/docs.git
   git push -u origin main
   ```
2. In your GitHub repository go to **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
3. The bundled `.github/workflows/deploy.yml` workflow builds and publishes automatically on every push to `main` (or `ghpages`).

### Option C: Direct `gh-pages` Branch Push

```bash
npm run deploy
```

This rebuilds `dist/` and `docs/` and pushes `dist/` straight to the `gh-pages` branch.

### Custom Domain (`docs.fourtexec.site`)

Add a `public/CNAME` file containing:

```text
docs.fourtexec.site
```

Then configure a `CNAME` DNS record pointing `docs` to `fourtexec.github.io`.
