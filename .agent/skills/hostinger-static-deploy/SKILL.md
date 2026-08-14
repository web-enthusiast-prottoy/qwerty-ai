---
name: hostinger-static-deploy
description: Ensures the Qwerty AI project always builds and commits the out/ static export before pushing to GitHub, so Hostinger serves the latest version without stale caching. Covers the full deployment architecture including .htaccess, LiteSpeed CDN, 404 handling, and the pre-push git hook.
---

# Hostinger Static Deploy — Qwerty AI

## Overview

This project is hosted on **Hostinger** with a **GitHub repository connection**.

Hostinger is configured to:
1. Pull the latest `main` branch from GitHub
2. Run `npm run build` on their server
3. Serve files from the `/out` output directory

Next.js is configured with `output: 'export'` in `next.config.mjs`, which generates a fully pre-built folder of static HTML, JS, CSS and font files at `out/` on every build.

---

## Architecture Diagram

```
Developer Machine
      │
      │  git push (triggers pre-push hook)
      │
      ▼
 .git/hooks/pre-push
      │  1. npm run build  →  generates fresh out/
      │  2. git add out/
      │  3. git commit "chore: rebuild static export"
      │  4. git push continues
      │
      ▼
 GitHub (web-enthusiast-prottoy/qwerty-ai, branch: main)
      │
      │  Hostinger webhook triggers on push
      │
      ▼
 Hostinger Build Server
      │  - Pulls latest main branch
      │  - Runs: npm run build (regenerates out/)
      │  - Output directory: /out
      │
      ▼
 Hostinger LiteSpeed CDN Edge Nodes
      │  - Serves static files from out/
      │  - Cache behaviour controlled by out/.htaccess
      │  - HTML files: CacheLookup off (never cached at edge)
      │  - JS/CSS/fonts: immutable, 1yr (safe - content hashed)
      │
      ▼
 Visitor's Browser
```

---

## Key Files

### `next.config.mjs`
Configures Next.js to build static files into `out/`:
```js
const nextConfig = {
    output: 'export',      // Static HTML export mode
    reactStrictMode: true,
    generateEtags: false,  // Prevents 304 stale response caching
    trailingSlash: true,   // /about → /about/index.html
    images: {
        unoptimized: true  // Required for static export
    }
};
```

### `public/.htaccess`
Automatically copied into `out/.htaccess` on every `npm run build`.
This file is the **core of the caching fix** — it talks directly to Hostinger's LiteSpeed server:

```apache
# Bypass LiteSpeed CDN edge cache for HTML (critical for Hostinger)
<IfModule LiteSpeed>
    RewriteEngine On
    RewriteRule .* - [E=Cache-Control:no-store]
    CacheLookup off
</IfModule>

# Force browsers to never cache HTML pages
<FilesMatch "\.(html|htm)$">
    Header always set Cache-Control "no-store, no-cache, must-revalidate, max-age=0"
    Header always set Pragma "no-cache"
    Header always set Expires "-1"
    Header always unset ETag
</FilesMatch>

# Long-term cache for JS/CSS/fonts (safe - content hashes in filenames)
<FilesMatch "\.(js|css|woff2|woff|ttf|png|jpg|jpeg|svg|ico|webp)$">
    Header always set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>

# Custom 404 page (uses our branded app/not-found.jsx page)
ErrorDocument 404 /404.html

# Disable ETags to prevent 304 stale cached responses
FileETag None
```

**Why this was needed:** Hostinger runs LiteSpeed as both a web server AND a CDN. Normal `Cache-Control` HTTP headers from Next.js's `async headers()` config are silently ignored on static exports — they only work in server mode. The `.htaccess` is the only way to control LiteSpeed's behaviour for static sites.

### `.git/hooks/pre-push`
A git hook that fires automatically before every `git push`. Ensures `out/` is always fresh:
```sh
#!/bin/sh
set -e
npm run build
git add out/
if ! git diff --cached --quiet; then
    git commit -m "chore: rebuild static export for Hostinger deployment"
fi
```

**Why this exists:** Hostinger also runs `npm run build` on their server, so there are two builds — one local (pre-push hook) and one on Hostinger. The local pre-build ensures GitHub always has the latest `out/` in the repo, so even if Hostinger's build has issues, the committed `out/` is a reliable fallback.

### `app/not-found.jsx`
Custom branded 404 page. Next.js compiles this to `out/404.html` on build.
The `.htaccess` `ErrorDocument 404 /404.html` directive tells Hostinger to serve this instead of its own default 404 error page.

---

## Hostinger Panel Settings

| Setting | Value |
|---|---|
| Framework preset | Next.js |
| Branch | main |
| Root directory | `/` |
| Build command | `npm run build` |
| Output directory | `/out` |
| Package manager | npm |
| Node version | 24.x |

> [!IMPORTANT]
> The **Root directory must be `/`** (repo root), NOT `/out`. Hostinger needs to find `package.json` at the root to install dependencies and run the build. The **Output directory `/out`** tells it where to serve files from after the build completes.

---

## Deployment Workflow (What Happens on Every Push)

1. Developer runs `git push origin main`
2. **Pre-push hook fires automatically:**
   - `npm run build` → generates fresh `out/` from latest source code
   - `git add out/` → stages the new pre-built files
   - `git commit "chore: rebuild static export"` → commits them
   - Push continues with both the source and the built `out/`
3. **GitHub receives the push** and notifies Hostinger via webhook
4. **Hostinger pulls the repo**, runs `npm run build` again (regenerates `out/`), serves from `/out`
5. **LiteSpeed CDN edge nodes** pick up the new files
6. `.htaccess` with `CacheLookup off` ensures HTML is always served fresh from origin, not stale from CDN cache

---

## Critical Rules for AI Agents

> [!IMPORTANT]
> **Always follow this sequence before every `git push`:**
> ```bash
> npm run build
> git add out/
> git commit -m "chore: rebuild static export for Hostinger deployment"
> git push origin main
> ```
> The `.git/hooks/pre-push` hook does this automatically. But if running git commands in unusual ways (e.g., `--no-verify`), do it manually.

> [!WARNING]
> **Never use `git push --no-verify`** — this skips the pre-push hook and means Hostinger gets stale pre-built files.

> [!WARNING]
> **Never add `out/` back to `.gitignore`** — the `out/` folder must be tracked in git. Hostinger needs it in the repo.

> [!WARNING]
> **Do not remove `output: 'export'` from `next.config.mjs`** — switching back to server mode will break Hostinger's static file serving setup entirely.

> [!WARNING]
> **Do not delete or modify `public/.htaccess`** — this controls Hostinger's LiteSpeed cache. Removing it will cause stale cached versions to appear for visitors after deployments.

---

## Restoring the Pre-Push Hook After a Fresh Clone

Git hooks are not committed to the repository. If the project is cloned fresh, restore the hook with:

```bash
cat > .git/hooks/pre-push << 'EOF'
#!/bin/sh
set -e
echo ""
echo "🔧 [pre-push] Building static export for Hostinger..."
echo ""
npm run build
echo ""
echo "📦 [pre-push] Staging updated out/ folder..."
echo ""
git add out/
if git diff --cached --quiet; then
    echo "✅ [pre-push] out/ is already up-to-date, skipping commit."
else
    echo "💾 [pre-push] Committing fresh build output..."
    git commit -m "chore: rebuild static export for Hostinger deployment"
fi
echo ""
echo "🚀 [pre-push] Done — pushing latest build to GitHub..."
echo ""
EOF
chmod +x .git/hooks/pre-push
```

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Live site shows old version after push | `.htaccess` missing or `CacheLookup off` not working | Go to Hostinger panel → Speed → Cache → Purge Cache |
| Build fails on Hostinger | Dependency error on their Node 24 server | Check Hostinger build logs, fix error locally first |
| `package.json not found` error | Root directory set to `/out` instead of `/` | Change Root directory back to `/` in Hostinger settings |
| Hostinger 404 page showing instead of custom 404 | `ErrorDocument 404 /404.html` missing from `.htaccess` | Ensure `public/.htaccess` has this line |
| Hook not running on push | Hook not executable | Run `chmod +x .git/hooks/pre-push` |
| Site loads slowly | LiteSpeed not caching static assets properly | Check `.htaccess` asset caching rules are intact |
| `git push --no-verify` was used | Pre-push hook was skipped | Manually run `npm run build && git add out/ && git commit -m "chore: rebuild" && git push` |
