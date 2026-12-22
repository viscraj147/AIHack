# ClassRescue — Ready-to-Deploy Website

This folder contains the complete, compiled **ClassRescue** Command Center web application. Every required file is right here in this single folder with **no subfolders**, **no build step**, and **no API key required**.

## Files Included
- `index.html` — Main entry point
- `app.js` — Complete ClassRescue app (all 11 pages, scheduling engine, clash validator, LocalStorage persistence, charts, animations)
- `app.css` — Complete compiled styles (Tailwind + Command Center HUD theme)
- `404.html` — Fallback page for GitHub Pages
- `.nojekyll` — Tells GitHub Pages to serve files as-is
- `vercel.json` — Rewrite rules for Vercel
- `_redirects` — Rewrite rules for Netlify
- `.gitignore` — Clean ignore rules for Git
- `README.md` — These deployment steps

## Publish on GitHub + GitHub Pages (Fastest)
1. Create a new public repository on https://github.com/new (for example `classrescue`).
2. Click **uploading an existing file** on the empty repo page.
3. Select **all files inside `ClassRescue-Deploy`** and drag them into GitHub, then click **Commit changes**.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to `main`, and folder to `/ (root)`. Click **Save**.
6. Wait ~1 minute and open `https://<your-username>.github.io/<repo-name>/`.

## Deploy on Vercel
1. Push or upload this folder to a GitHub repository.
2. Go to https://vercel.com/new and import that repository.
3. Set **Framework Preset** to **Other** (leave Build Command empty and Output Directory empty / `.`).
4. Click **Deploy**.

## Deploy on Netlify
- Drag and drop the `ClassRescue-Deploy` folder directly onto https://app.netlify.com/drop — it goes live immediately.

## Note on Backend / Gemini API
Because this folder is intentionally flat with **no subfolders** and no build step, it runs 100% in the browser using the built-in rule-based parser, deterministic recovery engine, clash validator, and `localStorage` persistence. (A server-side Vercel function requires an `api/` subfolder and `GEMINI_API_KEY` env var.)
