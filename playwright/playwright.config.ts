import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  // One worker: sequential execution, same as the other suites, so the
  // wall-clock comparison stays honest.
  workers: 1,
  reporter: [
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    // System Chrome, same browser as the Selenium, Cypress and Robot suites.
    channel: 'chrome',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'off',
  },
});
