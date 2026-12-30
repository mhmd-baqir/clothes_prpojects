// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file security-audit.mjs
 * @description Run conditional dependency and redacted secret-pattern checks.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(process.argv[2] ?? process.cwd());
const findings = [];
const ignored = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.work']);
const secretPattern = /(AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA|EC|OPENSSH|PRIVATE) KEY-----|(?:api[_-]?key|secret|token|password)\s*[:=]\s*["'][^"']{12,}["'])/i;
const scan = (directory) => { for (const entry of readdirSync(directory)) { if (ignored.has(entry)) continue; const path = resolve(directory, entry); const stats = statSync(path); if (stats.isDirectory()) scan(path); else if (stats.size < 1024 * 1024) { const text = readFileSync(path, 'utf8'); const lines = text.split(/\r?\n/); lines.forEach((line, index) => { if (secretPattern.test(line) && !/example|placeholder|changeme|test/i.test(line)) findings.push(`${path}:${index + 1}: possible secret pattern (value redacted)`); }); } } };
scan(root);
const packageJson = resolve(root, 'package.json');
if (existsSync(packageJson)) {
  const result = spawnSync('npm', ['audit', '--audit-level=high', '--json'], { cwd: root, encoding: 'utf8' });
  if (result.status !== 0 && result.stdout) { try { const report = JSON.parse(result.stdout); const count = report.metadata?.vulnerabilities?.high ?? 0; const critical = report.metadata?.vulnerabilities?.critical ?? 0; if (count || critical) findings.push(`dependency audit: ${critical} critical, ${count} high vulnerability findings`); } catch { findings.push('dependency audit returned an unreadable report'); } }
}
if (findings.length) { console.error(findings.join('\n')); process.exit(1); }
console.log('Security audit passed or no applicable package audit was found.');
