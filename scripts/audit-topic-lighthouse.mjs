import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, renameSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const target = 'http://127.0.0.1:4178/classes/dit-intermediate/dit-ict/mcqs/';
const dir = 'artifacts/topic-mcq-redesign-20261202';
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];

function measure(attempt) {
  const file = dir + '/lighthouse-' + attempt + '.json';
  const result = spawnSync('npx', [
    '--yes', 'lighthouse@13.6.0', target,
    '--only-categories=' + categories.join(','),
    '--chrome-flags=--headless=new --no-sandbox',
    '--output=json', '--output-path=' + file, '--quiet',
  ], { encoding: 'utf8', timeout: 180000 });
  if (result.error) throw result.error;
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.status !== 0) {
    if (/\bNO_NAVSTART\b/.test(result.stderr)) return false;
    throw new Error('Lighthouse failed: ' + (result.signal || result.status));
  }
  const report = JSON.parse(readFileSync(file, 'utf8'));
  if (report.runtimeError?.code === 'NO_NAVSTART') return false;
  validate(report);
  renameSync(file, dir + '/lighthouse.json');
  return true;
}

export function validate(report) {
  if (report.runtimeError || report.requestedUrl !== target) throw new Error('Invalid audit target or runtime error');
  for (const name of categories) {
    const score = report.categories?.[name]?.score;
    if (!Number.isFinite(score) || score < 0 || score > 1) throw new Error('Missing or invalid score: ' + name);
    console.log(name + ': ' + Math.round(score * 100));
  }
}

export async function audit(run = measure, wait = sleep) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    if (run(attempt)) return;
    if (attempt < 3) {
      console.warn('NO_NAVSTART: retrying with a fresh Chrome process');
      await wait(4000 * attempt);
    }
  }
  throw new Error('Lighthouse failed to record navigation after three attempts');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  mkdirSync(dir, { recursive: true });
  const response = await fetch(target, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!response.ok || !(await response.text()).includes('mcq-topic-directory')) {
    throw new Error('DIT ICT topic directory unavailable on preview server');
  }
  await audit();
}
