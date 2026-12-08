# Full Stack Open Part 10 — rate-repository-app

React Native (Expo) application for rating GitHub repositories. Implements
Full Stack Open Part 10 exercises 1–28 (exercise 0 is a MOOC.fi confirmation
question and exercise 29 is the MOOC.fi repository submission, both skipped
here as instructed).

## Tech stack

- Expo SDK 58 / React Native 0.88 / React 19
- Apollo Client + GraphQL (rate-repository-api)
- react-router-native, Formik + Yup, @react-native-picker/picker
- AsyncStorage for the access token, Jest + jest-expo + React Native
  Testing Library for tests

## Getting started

```bash
npm install
cp .env.example .env   # EXPO_PUBLIC_APOLLO_URI=http://localhost:5000/graphql
npm start                # then press w (web), a (Android emulator) or scan the QR code in Expo Go
```

On an Android emulator the API is reached at http://10.0.2.2:5000/graphql
(localhost does not work inside the emulator); on web / iOS simulator
localhost works. Start the backend first (see below).

## Backend

Clone and run the course API (kept outside this repository):

```bash
git clone https://github.com/fullstack-hy2020/rate-repository-api.git
cd rate-repository-api
cp .env.template .env
npm install
npm run build        # migrations (SQLite)
npm run seed:run      # seed data (users e.g. kalle / password)
npm start            # http://localhost:5000/graphql
```

Note: the API's `sqlite3` native module has no prebuilt binary for the
Node version used here (Node 24); on this machine the local backend could
not be built (see the note in part10/README.md). The app was verified
against the course's pre-deployed API
(https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql)
with curl: the repositories query returns data and `authenticate` with
the seed user returns an access token.

## Tests and lint

```bash
npm test        # Jest: RepositoryListContainer + SignInContainer tests
npm run lint    # expo lint (ESLint, incl. eslint-plugin-jest for tests)
npx expo export --platform android   # verifies the app bundles (dist/)
```

## Features (exercises)

1–2 Expo setup + ESLint; 3–5 repository list, AppBar, polished
RepositoryItem (counts >= 1000 as e.g. 1.5k); 6–7 sign-in view + scrollable
AppBar; 8–9 Formik sign-in form + Yup validation; 10 platform fonts
(Android Roboto, iOS Arial, default System); 11–12 GraphQL repositories
via Apollo, EXPO_PUBLIC_APOLLO_URI env var; 13–16 authenticate mutation,
AuthStorage (AsyncStorage), Bearer auth link, sign out; 17–18 tests;
19 single repository view + reviews; 20 review list; 21 create review;
22 sign up (auto sign-in afterwards); 23 sorting; 24 search with 500 ms
debounce; 25 my reviews; 26 view/delete review; 27 infinite scrolling
for the repository's reviews; 28 EAS Publish (see part10/README.md).
