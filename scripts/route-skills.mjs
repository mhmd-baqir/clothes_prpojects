// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file route-skills.mjs
 * @description Score task intent and select a minimal skill set with optional usage logging.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] ?? process.cwd());
const task = process.argv.slice(3).filter((value) => value !== '--no-log').join(' ').trim();
const profilePath = resolve(root, '.agent-skills/profiles/project-profile.yaml');
if (!existsSync(profilePath)) throw new Error('Project profile is missing.');
const profile = readFileSync(profilePath, 'utf8');
const maxSkills = Number(profile.match(/maxSkillsPerTask:\s*(\d+)/)?.[1] ?? 5);
const minLogChars = Number(profile.match(/recordTaskMinChars:\s*(\d+)/)?.[1] ?? 80);
const shouldLog = !process.argv.includes('--no-log') && task.length >= minLogChars && profile.includes('recordRoutingForSubstantialTasks: true');
const normalize = (value) => value.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/[ة]/g, 'ه').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const normalizedTask = normalize(task);
const words = new Set(normalizedTask.split(/\s+/).filter(Boolean));
const concepts = [
  { skills: ['requirements-analysis'], terms: ['requirement', 'requirements', 'scope', 'acceptance', 'متطلب', 'نطاق', 'قبول'], weight: 2 },
  { skills: ['project-initialization', 'profile-validation'], terms: ['init', 'initialize', 'new project', 'تهيئه', 'مشروع جديد'], weight: 4 },
  { skills: ['project-initialization', 'design-system', 'accessibility'], terms: ['mvp', 'prototype', 'simulation', 'نموذج اولي', 'محاكاه'], weight: 4 },
  { skills: ['design-system', 'accessibility'], terms: ['ui', 'interface', 'component', 'form', 'modal', 'button', 'واجهة', 'مكون', 'نموذج'], weight: 3 },
  { skills: ['api-contracts', 'security', 'observability'], terms: ['api', 'endpoint', 'backend', 'service', 'contract', 'خلفيه', 'واجهه برمجيه'], weight: 3 },
  { skills: ['database-migrations', 'security'], terms: ['database', 'migration', 'sql', 'schema', 'قاعدة بيانات', 'هجره'], weight: 3 },
  { skills: ['test-strategy', 'playwright-e2e-testing'], terms: ['test', 'testing', 'playwright', 'e2e', 'اختبار', 'اختبارات'], weight: 3 },
  { skills: ['session-lifecycle', 'security'], terms: ['login', 'auth', 'session', 'token', 'تسجيل دخول', 'جلسه'], weight: 3 },
  { skills: ['file-uploads', 'security'], terms: ['upload', 'file', 'download', 'رفع', 'ملف'], weight: 3 },
  { skills: ['performance', 'observability'], terms: ['performance', 'slow', 'latency', 'أداء', 'تحليل الأداء', 'بطيء'], weight: 3 },
  { skills: ['mvp-freeze', 'profile-validation'], terms: ['freeze', 'archive', 'checksum', 'تجميد', 'ارشفه'], weight: 4 },
  { skills: ['visual-regression', 'playwright-e2e-testing'], terms: ['visual', 'screenshot', 'baseline', 'regression', 'بصري', 'بصرية', 'اختبارات بصرية', 'لقطه'], weight: 4 },
  { skills: ['security-audit', 'dependency-and-secret-management'], terms: ['security audit', 'vulnerability', 'secret scan', 'امن', 'أمني', 'فحص أمني', 'ثغره', 'تدقيق'], weight: 4 },
  { skills: ['navigation-and-mutations'], terms: ['reload', 'refresh', 'route state', 'crud', 'without reload', 'إعادة تحميل', 'تحديث الصفحة', 'إضافة', 'تعديل', 'حذف'], weight: 4 },
  { skills: ['typography', 'design-system'], terms: ['font', 'tajawal', 'typography', 'خط', 'تجوال', 'الخط'], weight: 3 },
  { skills: ['skeleton-screens', 'design-system'], terms: ['skeleton', 'loading state', 'async loading', 'شاشات تحميل', 'هيكل تحميل', 'تحميل البيانات', 'حالة التحميل'], weight: 4 },
  { skills: ['spec-driven-development', 'requirements-analysis'], terms: ['sdd', 'spec driven', 'specification', 'acceptance criteria', 'مواصفات', 'مواصفة', 'معايير القبول'], weight: 5 },
];
const scoreFor = (term) => { const normalized = normalize(term); return normalized.includes(' ') ? (normalizedTask.includes(normalized) ? 1 : 0) : (words.has(normalized) ? 1 : 0); };
const ranked = concepts.map((concept) => ({ ...concept, score: concept.terms.reduce((sum, term) => sum + scoreFor(term), 0) * concept.weight })).filter((concept) => concept.score > 0).sort((a, b) => b.score - a.score);
const selected = [];
if (task.length > 40) selected.push('requirements-analysis');
for (const concept of ranked) for (const skill of concept.skills) if (!selected.includes(skill) && selected.length < maxSkills) selected.push(skill);
if (!selected.length) selected.push('requirements-analysis');
const allSkills = new Map();
const collect = (directory) => { for (const entry of readdirSync(directory)) { const path = resolve(directory, entry); if (statSync(path).isDirectory()) collect(path); else if (entry === 'SKILL.md') allSkills.set(readFileSync(path, 'utf8').match(/^name:\s*(.+)$/m)?.[1]?.trim(), path); } };
collect(resolve(root, '.agent-skills'));
const details = selected.map((name) => ({ name, estimatedTokens: Math.ceil((allSkills.has(name) ? readFileSync(allSkills.get(name), 'utf8').length : 0) / 4) }));
const totalTokens = details.reduce((sum, item) => sum + item.estimatedTokens, 0);
const result = { task, activeSkills: selected, rankedConcepts: ranked.slice(0, 5).map(({ skills, score }) => ({ skills, score })), estimatedInstructionTokens: totalTokens, maxSkills };
if (shouldLog) {
  const logPath = resolve(root, profile.match(/routingLogPath:\s*([^\r\n]+)/)?.[1]?.trim() ?? 'docs/agent/skill-routing.jsonl');
  const tokenPath = resolve(root, profile.match(/tokenLogPath:\s*([^\r\n]+)/)?.[1]?.trim() ?? 'docs/agent/token-usage.jsonl');
  mkdirSync(resolve(logPath, '..'), { recursive: true });
  appendFileSync(logPath, `${JSON.stringify({ at: new Date().toISOString(), ...result })}\n`);
  appendFileSync(tokenPath, `${JSON.stringify({ at: new Date().toISOString(), taskLength: task.length, estimatedInstructionTokens: totalTokens, skills: selected })}\n`);
  result.log = { routingLogPath: logPath, tokenLogPath: tokenPath };
}
console.log(JSON.stringify(result, null, 2));
