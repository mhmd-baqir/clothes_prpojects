// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file validate-skills.mjs
 * @description Validate skill uniqueness, metadata, size, and canonical catalog structure.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] ?? process.cwd(), '.agent-skills');
const files = [];
const walk = (directory) => { for (const entry of readdirSync(directory)) { const path = resolve(directory, entry); if (statSync(path).isDirectory()) walk(path); else if (entry === 'SKILL.md') files.push(path); } };
walk(root);
const names = new Map();
const errors = [];
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const name = text.match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const description = text.match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!name || !description || !/^---[ \t]*\r?\nname:/m.test(text)) errors.push(`Invalid metadata: ${file}`);
  if (text.split(/\r?\n/).length >= 500) errors.push(`Skill is too long: ${file}`);
  if (name) names.set(name, (names.get(name) ?? 0) + 1);
}
for (const [name, count] of names) if (count > 1) errors.push(`Duplicate skill name: ${name}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Skills valid: ${files.length} unique skills.`);
