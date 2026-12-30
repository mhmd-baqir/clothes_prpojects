// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file initialize-project.mjs
 * @description Create the standard project structure and MVP workflow records.
 * @created 2026-10-28
 * @modified 2026-10-28
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rawArgs = process.argv.slice(2);
const rootArg = rawArgs[0] && !rawArgs[0].startsWith('--') ? rawArgs[0] : undefined;
const root = resolve(rootArg ?? process.cwd());
const valueOf = (flag) => {
  const index = rawArgs.indexOf(flag);
  return index >= 0 ? rawArgs[index + 1] : undefined;
};
const allowed = {
  shape: ['app-only', 'web-only', 'dashboard-web', 'dashboard-app'],
  dashboard: ['react', 'nextjs', 'vue-nuxt', 'angular', 'svelte-sveltekit', 'solid', 'other'],
  web: ['react-vite', 'nextjs', 'vue-nuxt', 'angular', 'svelte-sveltekit', 'astro', 'static-html-css-js', 'other'],
  mobile: ['flutter', 'react-native-expo', 'android-kotlin', 'ios-swift', 'dotnet-maui', 'ionic-capacitor', 'other'],
  backend: ['supabase', 'firebase', 'custom-api', 'serverless-functions', 'other'],
};
const needs = {
  'app-only': ['mobile'],
  'web-only': ['web'],
  'dashboard-web': ['dashboard', 'web'],
  'dashboard-app': ['dashboard', 'mobile'],
};
const question = async (rl, label, choices) => {
  const answer = (await rl.question(`${label}\nOptions: ${choices.join(', ')}\n> `)).trim().toLowerCase();
  if (!choices.includes(answer)) throw new Error(`Invalid selection "${answer}". Choose one of: ${choices.join(', ')}`);
  return answer;
};
const validation = spawnSync(process.execPath, [resolve(root, 'scripts/validate-project-profile.mjs'), root], { stdio: 'inherit' });
if (validation.status !== 0) process.exit(validation.status ?? 1);

let shape = valueOf('--shape');
let dashboard = valueOf('--dashboard-tech');
let web = valueOf('--web-tech');
let mobile = valueOf('--mobile-tech');
let backend = valueOf('--backend-tech');
const missingPrompt = !shape || (needs[shape] ?? []).some((platform) => !({ dashboard, web, mobile }[platform])) || !backend;
if (shape && !allowed.shape.includes(shape)) throw new Error(`Invalid project shape. Choose one of: ${allowed.shape.join(', ')}`);
if (missingPrompt && !process.stdin.isTTY) throw new Error('Project shape and technology selections are required. Run interactively or pass --shape, --dashboard-tech, --web-tech, --mobile-tech, and --backend-tech. No directories were created.');
if (missingPrompt) {
  const rl = readline.createInterface({ input, output });
  shape ??= await question(rl, 'Choose the project shape:', allowed.shape);
  for (const platform of needs[shape]) {
    if (platform === 'dashboard' && !dashboard) dashboard = await question(rl, 'Choose the dashboard technology:', allowed.dashboard);
    if (platform === 'web' && !web) web = await question(rl, 'Choose the web technology:', allowed.web);
    if (platform === 'mobile' && !mobile) mobile = await question(rl, 'Choose the mobile technology:', allowed.mobile);
  }
  if (!backend) backend = await question(rl, 'Choose the backend/data platform:', allowed.backend);
  rl.close();
}
if (!allowed.shape.includes(shape) || !needs[shape]) throw new Error(`Invalid project shape. Choose one of: ${allowed.shape.join(', ')}`);
for (const [name, value] of [['dashboard', dashboard], ['web', web], ['mobile', mobile], ['backend', backend]]) {
  if (value && !allowed[name].includes(value)) throw new Error(`Invalid ${name} technology: ${value}`);
}
const directories = [...needs[shape].flatMap((platform) => [platform, `MVP/${platform}`]), 'docs'];
if (backend === 'supabase') directories.push('supabase');
if (backend === 'custom-api') directories.push('backend');
if (backend === 'serverless-functions') directories.push('functions');
for (const directory of [...new Set(directories)]) mkdirSync(resolve(root, directory), { recursive: true });
const selected = { shape, dashboard: dashboard ?? null, web: web ?? null, mobile: mobile ?? null, backend };
const files = new Map([
  ['docs/PROJECT-ARCHITECTURE.md', `# Project Architecture\n\n- Shape: ${shape}\n- Dashboard technology: ${selected.dashboard ?? 'not selected'}\n- Web technology: ${selected.web ?? 'not selected'}\n- Mobile technology: ${selected.mobile ?? 'not selected'}\n- Backend/data platform: ${backend}\n\nThis decision was explicitly selected before project directories were created.\n`],
  ['docs/MVP-STATUS.md', `# MVP Status\n\nStatus: active\n\nComplete and archive the selected MVP simulations before production implementation.\n`],
  ['docs/decisions/.gitkeep', ''],
]);
for (const [relative, content] of files) {
  const target = resolve(root, relative);
  mkdirSync(resolve(target, '..'), { recursive: true });
  if (!existsSync(target)) writeFileSync(target, content, 'utf8');
}
console.log(`Initialized ${shape} project structure in ${root}`);
console.log(`Selected technologies: ${JSON.stringify(selected)}`);
console.log('Next phase: work only in the selected MVP directories, then run scripts/freeze-mvp.mjs.');
