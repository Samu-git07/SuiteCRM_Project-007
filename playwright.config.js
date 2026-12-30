const path = require('path');
const authFile = path.join(process.cwd(), '.auth', 'user.json');
const { defineConfig, devices } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');


const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'steps/**/*.js',
  importTestFrom: 'fixtures/index.js',
});

module.exports = defineConfig({
  testDir,
  fullyParallel: true,
  workers: Number(process.env.WORKERS) || 3, // Runs 3 parallel workers across browsers & scenarios
  retries: process.env.CI ? 2 : 0,
  timeout: 60000, // 60s per test (default is 30000)
  expect: {
    timeout: 10000, // 10s for assertions like toBeVisible()
  },
  reporter: [
    ['html', { outputFolder: 'reports/playwright-report', open: 'never' }],
    ['allure-playwright', { outputFolder: 'reports/allure-results' }],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://suite8demo.suiteondemand.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 40000,
  },

  projects: [
    {
      name: 'setup',
      testDir: './fixtures',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
    },
  ],
});