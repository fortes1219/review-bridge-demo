# review-bridge-demo

Vue 3, TypeScript, and Vite starter for the Review Bridge demo. The default Vue welcome page is at `/`, with Vue Router's example page at `/about`.

## Local development

Use Node.js 22.18+ within the 22.x line, or Node.js 24.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. It defaults to `http://localhost:5173/`.

## Verification

```sh
npx playwright install chromium
npm run verify
```

`npm run verify` runs ESLint, checks Prettier formatting, type-checks and builds the app, runs Vitest, and verifies the welcome page and navigation in Chromium. Playwright starts a separate Vite server on port 4173.

Run `npm run lint:fix` for ESLint autofixes or `npm run format` to apply Prettier formatting.

`npm ci` installs the Git hooks in a Git checkout. If Git is initialized after installing dependencies, run `npm run prepare` to install them. `pre-commit` checks staged whitespace, lint, and formatting. `pre-push` runs `npm run verify` and uses the Chromium installation above.

See [AGENTS.md](AGENTS.md) for the project writing rules and the runtime checks for motion and memory changes.

The baseline includes `@tanstack/vue-store` for client state, along with Three.js and GSAP for the planned scene and animation work.

## Codex commit authorization

In local Codex, trust this project and review the two project hooks in `/hooks` or the desktop Hooks settings. Request a commit with a final `(commit)` marker, for example `Commit the reviewed changes (commit)`. The permission applies to that user turn. The hook stores the turn ID in the local Codex data directory.

The hook checks direct Git commands and GitHub tools that create commits. Codex CLI 0.171.0 can continue if a hook fails to launch or times out. Keep Git metadata protected by the Codex sandbox when other tools can launch commands or write Git refs. Husky still runs the repository's Git checks when a commit proceeds.
