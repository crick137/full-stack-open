# Full Stack Open — Part 5

Bloglist frontend (Exercises 5.1-5.31).

Backend: `../part4/bloglist` (Express + MongoDB, port 3003).

## Run

```bash
cd part5
npm install
npm run dev
```

The Vite dev server proxies `/api` to `http://localhost:3003`.

## Tests

```bash
npm test        # Vitest component tests (5.13-5.16, 5.27)
npm run lint    # ESLint
npx playwright test   # E2E tests (5.17-5.23, fixed in 5.28); needs a local MongoDB for the backend in test mode
```
