import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const origin = 'https://raytechinstitute.com';
const expected = 'google.com, pub-5927094625846718, DIRECT, f08c47fec0942fa0\n';
const receipt = 'artifacts/ads-txt';
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const samplePaths = ['/', '/sitemap.xml', '/blogs/hec-china-scholarship-2027-28-deadline-application-guide/', '/classes/dit-intermediate/'];

async function get(url) {
  const response = await fetch(url, {headers: {'Cache-Control': 'no-cache'}, signal: AbortSignal.timeout(30000)});
  assert.equal(response.status, 200, `HTTP status for ${url}`);
  return {bytes: Buffer.from(await response.arrayBuffer()), type: response.headers.get('content-type')};
}

async function manifest(directory) {
  const result = {};
  async function walk(current) {
    for (const entry of await fs.readdir(current, {withFileTypes: true})) {
      const file = path.join(current, entry.name);
      assert(!entry.isSymbolicLink(), 'Export must not contain symlinks');
      if (entry.isDirectory()) await walk(file);
      else if (entry.isFile()) result[path.relative(directory, file).replaceAll(path.sep, '/')] = digest(await fs.readFile(file));
    }
  }
  await walk(directory);
  return result;
}

await fs.mkdir(receipt, {recursive: true});
if (process.argv[2] === 'stage') {
  assert.equal(await fs.readFile('public/ads.txt', 'utf8'), expected);
  const local = JSON.parse(await fs.readFile('out/deployment.json', 'utf8'));
  const live = JSON.parse((await get(`${origin}/deployment.json`)).bytes);
  assert.equal(local.revision, live.revision, 'Refuse to roll back newer application code');
  assert.equal(local.sitemapSha256, live.sitemapSha256, 'Export must match the current sitemap');
  const samples = {};
  for (const route of samplePaths) samples[route] = digest((await get(origin + route)).bytes);
  const before = await manifest('out');
  await fs.writeFile('out/ads.txt', expected);
  const after = await manifest('out');
  for (const [file, hash] of Object.entries(before)) {
    if (file !== 'ads.txt') assert.equal(after[file], hash, `Unexpected changed file: ${file}`);
  }
  assert.deepEqual(Object.keys(after).filter(file => !(file in before)), before['ads.txt'] ? [] : ['ads.txt']);
  const baseline = {revision: live.revision, sitemapSha256: live.sitemapSha256, samples, unchangedFiles: Object.keys(before).filter(file => file !== 'ads.txt').length, adsSha256: digest(expected)};
  await fs.writeFile(`${receipt}/before.json`, JSON.stringify(baseline, null, 2) + '\n');
  console.log(JSON.stringify({changedAsset: 'ads.txt', unchangedFiles: baseline.unchangedFiles, revision: live.revision}));
} else if (process.argv[2] === 'verify') {
  const before = JSON.parse(await fs.readFile(`${receipt}/before.json`, 'utf8'));
  let lastError;
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      const ads = await get(`${origin}/ads.txt`);
      assert.match(ads.type || '', /^text\/plain\b/i);
      assert.equal(ads.bytes.toString('utf8'), expected);
      const live = JSON.parse((await get(`${origin}/deployment.json`)).bytes);
      assert.equal(live.revision, before.revision);
      assert.equal(live.sitemapSha256, before.sitemapSha256);
      for (const [route, hash] of Object.entries(before.samples)) assert.equal(digest((await get(origin + route)).bytes), hash, `Live page changed: ${route}`);
      const checks = {checkedAt: new Date().toISOString(), url: `${origin}/ads.txt`, status: 200, contentType: ads.type, exactRecord: true, applicationRevision: live.revision, unchangedSamples: Object.keys(before.samples)};
      await fs.writeFile(`${receipt}/checks.json`, JSON.stringify(checks, null, 2) + '\n');
      console.log(JSON.stringify(checks));
      process.exit(0);
    } catch (error) {
      lastError = error;
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
  }
  throw lastError;
} else {
  throw Error('Expected stage or verify');
}
