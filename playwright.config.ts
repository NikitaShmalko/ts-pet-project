import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,


  reporter: [
    ['list'], // вывод в консоль
    ['html', { outputFolder: 'playwright-report' }], // HTML отчет Playwright
    ['allure-playwright'] // ← этот репортер создает папку allure-results
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'retain-on-failure',
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--start-maximized']
        }
      },
    }
  ],
});