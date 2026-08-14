# Qwerty AI — Workspace Agent Rules

## Hostinger Deployment Rule (CRITICAL)

This project is hosted on **Hostinger** using GitHub as the source.
Hostinger serves pre-built static files directly from the `out/` folder in the repository.

**Before every `git push` in this project, you MUST:**

1. Run `npm run build` to regenerate the `out/` static export
2. Run `git add out/` to stage the updated build
3. Run `git commit -m "chore: rebuild static export for Hostinger deployment"` if `out/` changed
4. Then `git push origin main`

A `.git/hooks/pre-push` hook handles this automatically — but if you are running git commands manually or the hook is missing, always follow the above sequence.

**See `.agent/skills/hostinger-static-deploy/SKILL.md` for full details.**
