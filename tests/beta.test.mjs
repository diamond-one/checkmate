import fs from 'node:fs';
const js = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const required = [
  "APP_VERSION = '0.11.0'",
  'Smart session',
  'assessmentView',
  'libraryView',
  'Beta expansion content added in v0.9.0',
  'dad-bedtime-2',
  'prague-pharmacy-2',
  'skate-plans-2',
  'residency-address-2',
  'sound-vowels-2'
];
for (const token of required) {
  if (!js.includes(token)) throw new Error(`Missing beta feature/content token: ${token}`);
}
console.log('Beta feature validation passed.');
