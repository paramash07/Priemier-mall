import { defineConfig } from '@playwright/test'
import { join } from 'node:path'

const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173'
const outputRoot = process.env.PLAYWRIGHT_OUTPUT_ROOT || 'test-results'
const htmlFolder = process.env.PLAYWRIGHT_HTML_REPORT || 'playwright-report/current'
const serverURL = new URL(baseURL)
if (!['localhost', '127.0.0.1'].includes(serverURL.hostname) || !serverURL.port) {
  throw new Error('Playwright QA requires an explicit local Vite port.')
}
const viewports = [
  ['desktop-1440', 1440, 900],
  ['laptop-1024', 1024, 768],
  ['tablet-768', 768, 1024],
  ['mobile-390', 390, 844],
  ['mobile-375', 375, 812],
  ['mobile-320', 320, 568]
]

export default defineConfig({
  testDir: './tests',
  outputDir: join(outputRoot, 'runs'),
  metadata: { qaOutput: outputRoot },
  fullyParallel: true,
  workers: 3,
  timeout: 45_000,
  expect: { timeout: 5_000 },
  retries: 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: htmlFolder, open: 'never' }],
    ['./tests/website-qa-reporter.js', { outputRoot, htmlFolder }]
  ],
  use: {
    baseURL,
    browserName: 'chromium',
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata'
  },
  projects: viewports.map(([name, width, height]) => ({
    name,
    use: {
      viewport: { width, height },
      isMobile: width < 768,
      hasTouch: width <= 768,
      deviceScaleFactor: 1
    }
  })),
  webServer: {
    command: `npm run dev -- --host ${serverURL.hostname} --port ${serverURL.port} --strictPort`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 30_000
  }
})
