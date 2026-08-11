import { defineConfig } from '@playwright/test';

const PETSTORE_BASE_URL = 'https://petstore.swagger.io';

export default defineConfig({
  testDir: './tests/api',
  timeout: 30_000,
  retries: 0,
  fullyParallel: true,
  use: {
    baseURL: PETSTORE_BASE_URL,
  },
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/report.json' }],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
});
