---
name: hostinger-static-deploy
description: Ensures the Qwerty AI project always builds and commits the out/ static export before pushing to GitHub, so Hostinger serves the latest version without stale caching.
---

# Hostinger Static Deploy — Qwerty AI

## Overview

This project is hosted on **Hostinger** with a GitHub repository connection.

The project uses **Next.js static export** (`output: 'export'` in `next.config.mjs`), which generates a pre-built `out/` folder containing all HTML, JS, CSS, and font files.

Hostinger serves files directly from the `out/` folder in the GitHub repository — it does NOT run `npm run build` on the server.

---

## Critical Rule — ALWAYS Follow This Before Pushing

> **Every time you push code changes to GitHub, you MUST run a full static rebuild first and commit the updated `out/` folder.**

Failure to do this means Hostinger will serve stale, outdated files to visitors even though new source code is on GitHub.

### Automated via Git Hook

A `.git/hooks/pre-push` hook is installed in the project. This hook:
1. Runs `npm run build` to regenerate `out/`
2. Stages `git add out/`
3. Commits the updated build with a `chore: rebuild static export` message
4. Then allows the push to continue

This runs automatically when `git push` is executed — no manual steps needed.

### Manual Workflow (If Hook Is Not Present)

If the pre-push hook ever gets lost (e.g., fresh clone), always follow this sequence:

```bash
npm run build
git add out/
git commit -m "chore: rebuild static export for Hostinger deployment"
git push origin main
```

---

## Project Setup

- **Hosting**: Hostinger (static file serving from GitHub repo)
- **Framework**: Next.js 16 with `output: 'export'` static mode
- **GitHub Repo**: `web-enthusiast-prottoy/qwerty-ai`
- **Branch**: `main`
- **Hostinger Document Root**: `/out` (must be set in Hostinger panel)
- **Build Output**: `out/` folder (committed to repo, not gitignored)

---

## Restoring the Hook After a Fresh Clone

If the repository is cloned fresh, the `.git/hooks/` directory is not versioned. To restore the pre-push hook:

```bash
cat > .git/hooks/pre-push << 'EOF'
#!/bin/sh
set -e
echo "🔧 [pre-push] Building static export for Hostinger..."
npm run build
git add out/
if git diff --cached --quiet; then
    echo "✅ [pre-push] out/ is already up-to-date."
else
    git commit -m "chore: rebuild static export for Hostinger deployment"
fi
echo "🚀 [pre-push] Done — pushing to GitHub..."
EOF
chmod +x .git/hooks/pre-push
```

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Live site shows old version | `out/` not rebuilt before push | Run `npm run build && git add out/ && git commit -m "chore: rebuild" && git push` |
| Build fails | Dependency or code error | Check `npm run build` output and fix errors first |
| Hook not running | Hook not executable | Run `chmod +x .git/hooks/pre-push` |
| Hostinger shows wrong files | Wrong document root in Hostinger panel | Set document root to `/out` in Hostinger hosting settings |
