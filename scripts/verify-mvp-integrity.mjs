// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file verify-mvp-integrity.mjs
 * @description Verify the frozen MVP archive checksum and freeze marker.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] ?? process.cwd());
const archive = resolve(root, 'docs/MVP-archive.zip');
const record = resolve(root, 'docs/MVP-ARCHIVE.md');
const marker = resolve(root, 'MVP/.mvp-frozen');
if (![archive, record, marker].every(existsSync)) throw new Error('MVP archive, record, or freeze marker is missing.');
const actual = createHash('sha256').update(readFileSync(archive)).digest('hex');
const expected = readFileSync(record, 'utf8').match(/SHA-256:\s*([a-f0-9]{64})/i)?.[1];
if (!expected || actual !== expected) throw new Error(`MVP checksum mismatch. Expected ${expected ?? 'missing'}, got ${actual}.`);
console.log(`MVP integrity verified: ${actual}`);
