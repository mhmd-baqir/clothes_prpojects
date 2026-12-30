// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file wdio.conf.mjs
 * @description WebdriverIO configuration for local headless Chrome E2E verification.
 * @created 2026-12-31
 * @modified 2026-12-31
 */

export const config = {
  runner: 'local',
  specs: ['./tests/wdio/**/*.e2e.mjs'],
  maxInstances: 1,
  capabilities: [
    {
      browserName: 'chrome',
      'goog:chromeOptions': {
        args: ['--headless=new', '--disable-gpu', '--window-size=1440,900'],
      },
    },
  ],
  logLevel: 'warn',
  baseUrl: 'http://localhost:5176',
  waitforTimeout: 10000,
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 30000,
  },
};
