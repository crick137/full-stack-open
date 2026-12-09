# Full Stack Open Part 10 — React Native

- App: `rate-repository-app/` — Expo application implementing exercises
  1–28 (see the app's README.md for setup, tests and the feature list).
- Exercises 0 (MOOC.fi confirmation) and 29 (MOOC.fi repository
  submission) are intentionally not done here.
- Exercise 28 (EAS Publish): completed on 2026-12-09. Expo account
  @rick1371 (created with izuowangdaozi@gmail.com). EAS project
  @rick1371/rate-repository-app (project ID
  705b80a9-068a-4b52-8ac3-0146fa8b459b). `eas update:configure` was run,
  the `preview` environment variable EXPO_PUBLIC_APOLLO_URI was set to
  the pre-deployed API
  (https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql),
  and `eas update --branch main --environment preview --message "The
  first deploy"` published update group
  c0c3567a-fc7e-48dd-a02a-4b2967fe7ae9 (runtime 1.0.0, Android + iOS,
  commit 2a09e10). QR code / deep link:
  exp://u.expo.dev/705b80a9-068a-4b52-8ac3-0146fa8b459b/group/c0c3567a-fc7e-48dd-a02a-4b2967fe7ae9
  — scan it with Expo Go to preview the update. Dashboard:
  https://expo.dev/accounts/rick1371/projects/rate-repository-app/updates/c0c3567a-fc7e-48dd-a02a-4b2967fe7ae9
  Notes: the Expo web output had to be changed from "server" to
  "static" in app.json (and the unused expo-router plugin removed),
  because the server-rendering export failed with "server manifest
  could not be fetched" in this environment. The EAS CLI browser login
  initially failed because the browser is not on the Codespace machine
  (localhost:36813 callback unreachable); it completed after the
  authorization code was delivered through the Codespace forwarded
  port. A personal access token created as a fallback was never used
  and has been revoked and deleted.
- Local backend note: `rate-repository-api` (SQLite via `sqlite3`) could
  not be started on this machine — the `sqlite3` native module has no
  prebuilt binary for Node 24 (node-v137) and building it from source
  (Node 20 via nvm) did not finish / the prebuilt download stalled.
  Verification was done against the course's pre-deployed API instead
  (repositories query + authenticate both returned data).
