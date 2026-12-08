// @ts-check
import { defineConfig } from '@playwright/test'

const backendPort = 3003
const frontendPort = 5173

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${frontendPort}`,
    trace: 'on-first-retry',
  },
  // In CI the workflow starts the backend and the frontend itself
  // (the backend needs a MongoDB service), so no webServer is used.
  // Locally `npx playwright test` starts both servers automatically;
  // the backend needs a MongoDB running on localhost:27017.
  webServer: process.env.CI
    ? undefined
    : [
        {
          command: `NODE_ENV=test PORT=${backendPort} TEST_MONGODB_URI=mongodb://localhost:27017/bloglist-test SECRET=test-secret node ../part4/bloglist/index.js`,
          url: `http://localhost:${backendPort}/api/blogs`,
          reuseExistingServer: true,
          timeout: 30 * 1000,
        },
        {
          command: `npm run dev -- --port ${frontendPort} --strictPort`,
          url: `http://localhost:${frontendPort}`,
          reuseExistingServer: true,
          timeout: 30 * 1000,
        },
      ],
})
