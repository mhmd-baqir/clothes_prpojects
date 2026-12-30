// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file run-browser-matrix.mjs
 * @description Run targeted Playwright projects across configured browsers only when requested.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(process.argv[2] ?? process.cwd());
const target = process.argv[3] ?? '';
const packagePath = resolve(root, 'package.json');
if (!existsSync(packagePath) || !readFileSync(packagePath, 'utf8').includes('playwright')) { console.log('Skipped browser matrix: Playwright is not configured.'); process.exit(0); }
const browsers = ['chromium', 'firefox', 'webkit'];
for (const browser of browsers) {
  const args = ['playwright', 'test'];
  if (target) args.push(target);
  args.push('--project', browser, '--reporter=list');
  const result = spawnSync('npx', args, { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) { console.error(`Browser matrix failed: ${browser}`); process.exit(result.status ?? 1); }
}
console.log('Browser matrix passed for configured projects.');
