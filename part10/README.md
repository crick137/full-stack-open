# Full Stack Open Part 10 — React Native

- App: `rate-repository-app/` — Expo application implementing exercises
  1–28 (see the app's README.md for setup, tests and the feature list).
- Exercises 0 (MOOC.fi confirmation) and 29 (MOOC.fi repository
  submission) are intentionally not done here.
- Exercise 28 (EAS Publish): not completed in this run. The Expo account
  sign-in required for `eas login` could not be completed in this
  environment, so no EAS update was published and no QR code was generated.
  The app is ready to publish: `npx eas-cli@latest login`,
  `npx eas-cli@latest update:configure`, create the `preview` environment
  variable `EXPO_PUBLIC_APOLLO_URI` with the pre-deployed API URL, then
  `npx eas-cli@latest update --branch main --environment preview --message "The first deploy"`.
- Local backend note: `rate-repository-api` (SQLite via `sqlite3`) could
  not be started on this machine — the `sqlite3` native module has no
  prebuilt binary for Node 24 (node-v137) and building it from source
  (Node 20 via nvm) did not finish / the prebuilt download stalled.
  Verification was done against the course's pre-deployed API instead
  (repositories query + authenticate both returned data).
