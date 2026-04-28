import fs from 'node:fs';

const app = fs.readFileSync('app.js', 'utf8');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredFiles = [
  'content/lessons.json',
  'content/roleplays.json',
  'content/fuzzy_dictionary.json',
  'content/tracks.json',
  'docs/RELEASE_CANDIDATE_PLAN.md',
  'docs/VALIDATION_LOOP.md',
  'docs/BACKEND_ARCHITECTURE.md',
  'docs/CONTENT_GOVERNANCE.md',
  'supabase/schema.sql',
  'api/tts.ts',
  'vercel.json'
];
for (const file of requiredFiles) {
  if (!fs.existsSync(file)) throw new Error(`Missing launch-readiness file: ${file}`);
}
const lessons = JSON.parse(fs.readFileSync('content/lessons.json', 'utf8'));
const roleplays = JSON.parse(fs.readFileSync('content/roleplays.json', 'utf8'));
const fuzzy = JSON.parse(fs.readFileSync('content/fuzzy_dictionary.json', 'utf8'));
if (pkg.version !== '0.11.0') throw new Error('Expected package version 0.11.0');
if (!app.includes('function launchReadinessView')) throw new Error('Launch QA view missing');
if (!app.includes("route('launch')")) throw new Error('Launch QA route missing');
if (lessons.length < 60) throw new Error('Expected at least 60 lessons');
if (roleplays.length < 9) throw new Error('Expected at least 9 roleplays');
if (fuzzy.length < 50) throw new Error('Expected at least 50 fuzzy entries');
console.log('Launch readiness validation passed.');
