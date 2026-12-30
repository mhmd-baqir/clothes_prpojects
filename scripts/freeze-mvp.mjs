// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file freeze-mvp.mjs
 * @description Archive and checksum MVP before production implementation.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(process.argv[2] ?? process.cwd());
const mvp = resolve(root, 'MVP');
const archive = resolve(root, 'docs/MVP-archive.zip');
const record = resolve(root, 'docs/MVP-ARCHIVE.md');
if (!existsSync(mvp) || !readdirSync(mvp).length) throw new Error('MVP is missing or empty. Complete it before freezing.');
const result = process.platform === 'win32'
  ? spawnSync('powershell.exe', ['-NoProfile', '-Command', `Compress-Archive -Path '${mvp}\\*' -DestinationPath '${archive}' -Force`], { stdio: 'inherit' })
  : spawnSync('zip', ['-qr', archive, '.'], { cwd: mvp, stdio: 'inherit' });
if (result.status !== 0) throw new Error('MVP archive creation failed.');
const hash = createHash('sha256').update(readFileSync(archive)).digest('hex');
const files = [];
const visit = (directory) => { for (const entry of readdirSync(directory)) { const path = resolve(directory, entry); if (statSync(path).isDirectory()) visit(path); else files.push(path); } };
visit(mvp);
writeFileSync(record, `# MVP Archive Record\n\n- Status: frozen\n- Archive: docs/MVP-archive.zip\n- SHA-256: ${hash}\n- File count: ${files.length}\n- Frozen at: ${new Date().toISOString()}\n\nDo not modify MVP unless an explicit MVP revision is authorized.\n`, 'utf8');
writeFileSync(resolve(mvp, '.mvp-frozen'), `Frozen at ${new Date().toISOString()}\nSHA-256: ${hash}\n`, 'utf8');
console.log(`MVP frozen: ${archive}`);
console.log(`SHA-256: ${hash}`);
