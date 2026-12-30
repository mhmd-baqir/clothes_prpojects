// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file validate-project-profile.mjs
 * @description Validate the generic project profile before initialization or execution.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] ?? process.cwd());
const profilePath = resolve(root, '.agent-skills/profiles/project-profile.yaml');
const text = existsSync(profilePath) ? readFileSync(profilePath, 'utf8') : '';
const required = [
  'projectProfile:', 'languages:', 'stack:', 'projectStructure:', 'directories:',
  'phaseOrder:', 'mvp:', 'environment:', 'projectMap:', 'quality:', 'maxFileLines:',
  'sdd:', 'askAtProjectStart:', 'waitForUserChoice:', 'createArtifactsOnDemand:',
];
const errors = required.filter((key) => !text.includes(key)).map((key) => `Missing profile key: ${key}`);
const read = (pattern) => text.match(pattern)?.[1];
const directories = read(/directories:\s*\[([^\]]+)\]/)?.split(',').map((value) => value.trim());
const phaseOrder = read(/phaseOrder:\s*\[([^\]]+)\]/)?.split(',').map((value) => value.trim());
const platformStructure = directories?.includes('dashboard') || directories?.includes('mobile') || directories?.includes('supabase');
if (platformStructure) {
  if (!directories?.every((name) => ['dashboard', 'web', 'mobile', 'supabase', 'MVP', 'docs'].includes(name))) errors.push('Available platform directories are incomplete.');
  if (phaseOrder?.join(',') !== 'MVP,dashboard,web,mobile,supabase') errors.push('Available platform phase order must be MVP,dashboard,web,mobile,supabase.');
  if (!text.includes('mvpDirectories:') || !text.includes('MVP/dashboard') || !text.includes('MVP/web') || !text.includes('MVP/mobile')) errors.push('Available MVP directories must include dashboard, web, and mobile simulations.');
  for (const key of ['projectSelection:', 'mode: ask', 'requireExplicitChoice:', 'allowedShapes:', 'dashboardTechnologyChoices:', 'webTechnologyChoices:', 'mobileTechnologyChoices:', 'backendTechnologyChoices:']) if (!text.includes(key)) errors.push(`Missing project selection key: ${key}`);
} else {
  if (!directories?.every((name) => ['frontend', 'backend', 'MVP', 'docs'].includes(name))) errors.push('Required project directories are incomplete.');
  if (phaseOrder?.join(',') !== 'MVP,frontend,backend') errors.push('Phase order must be MVP,frontend,backend.');
}
const maxLines = Number(read(/maxFileLines:\s*(\d+)/));
if (!Number.isInteger(maxLines) || maxLines <= 0) errors.push('quality.maxFileLines must be a positive integer.');
if (!text.includes('allowMvpChangesAfterArchive: false')) errors.push('MVP must be frozen after archive by default.');
if (errors.length) { console.error(errors.map((error) => `- ${error}`).join('\n')); process.exit(1); }
console.log(`Profile valid: ${profilePath}`);
