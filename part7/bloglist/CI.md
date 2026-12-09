# Bloglist CI pipeline

The part 7 bloglist app (React client + Express/Mongoose server, with
Playwright end-to-end tests in `part7/bloglist-tests`) has its own GitHub
Actions workflow: `.github/workflows/part7-bloglist-tests.yml`.

## Workflow

The workflow runs on pushes and pull requests to `main` that touch
`part7/bloglist/**`, `part7/bloglist-tests/**` or the workflow file itself.

It has six jobs:

- `server-lint` — lints the server (`npm run lint` in `part7/bloglist/server`)
- `server-test` — runs the server tests (`npm test`)
- `client-lint` — lints the client (`npm run lint` in `part7/bloglist/client`)
- `client-test` — runs the client tests with Vitest (`npm test`)
- `client-build` — builds the client (`npm run build`)
- `e2e` — runs the Playwright end-to-end tests in `part7/bloglist-tests`
  against the app with a MongoDB service (`mongo:7`). The Playwright
  report is uploaded as an artifact (`playwright-report`, kept 14 days).

## Branch protection

The `main` branch is protected by the "Protect main branch" ruleset:
changes must go through a pull request, and all six jobs above must
pass before the pull request can be merged.

## Running the checks locally

From `part7/bloglist/server` or `part7/bloglist/client`:

- `npm ci` to install dependencies
- `npm run lint` to lint
- `npm test` to run the tests
- `npm run build` (client) to build

From `part7/bloglist-tests`:

- `npm ci`
- `npx playwright install --with-deps chromium`
- `npx playwright test`
