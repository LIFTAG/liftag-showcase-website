# Liftag showcase website

The Nuxt site lives in `new_app/`, and most root `package.json` scripts forward to it; `reel` and `reel:render` run the separate Remotion video project in `remotion/`. The root `package-lock.json` is left over from the old Next.js app.

## Checks and deploys

- `pnpm verify` (unit tests, typecheck, build) is what CI runs on every PR. While working, run the tests for what you changed; run `pnpm verify` once at the end, and the browser tests when UI changed. Don't benchmark or re-run passing tests unless asked, but check as much as a risky change needs. How to run the site and the browser tests: `.claude/skills/verify/SKILL.md`.
- Anything that reaches `main`, by a push or a merged PR, deploys to production (`.github/workflows/self-hosted.yml`). Work on a branch and open a PR; push directly to `main` only when the user asks for that push.
- Keep screenshots and other scratch files outside the repo, for example in `/tmp`.

## Working with the user

- **Pushback.** When the user, a reviewer or another agent challenges your work, weigh it on its merits. If your reasoning holds, defend it; if you're unsure, investigate; if you were wrong, say what was wrong and fix it. Another agent's objection is input, not an order.
- **Blockers.** If a technical obstacle stops your approach, try another approach within the task instead of stopping. A permission block, a check you'd have to weaken, or missing access is different: don't work around it; say what's blocking you.
- **Progress.** Before a long task, say in a sentence or two what you plan to do. Then give a short update when you start a major new part, change the plan, or start something slow.
- **Scope.** Do what was asked. If you notice other work worth doing, list it at the end and leave it alone.
