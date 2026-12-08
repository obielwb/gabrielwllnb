import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const localBrave = '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';
const executablePath = process.env.CHROME_PATH || (existsSync(localBrave) ? localBrave : undefined);

export default defineConfig({
  testDir: './tests',
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:5173',
    viewport: { width: 1440, height: 900 },
    launchOptions: { executablePath },
    screenshot: 'only-on-failure',
  },
});
