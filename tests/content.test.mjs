import fs from 'node:fs';
const js = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
function extractConst(name) {
  const marker = `const ${name} = `;
  const start = js.indexOf(marker);
  if (start === -1) throw new Error(`Could not find ${name}`);
  let i = start + marker.length, depth = 0, inString = false, esc = false;
  for (; i < js.length; i++) {
    const c = js[i];
    if (inString) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inString = false;
    } else {
      if (c === '"') inString = true;
      else if (c === '[' || c === '{') depth++;
      else if (c === ']' || c === '}') depth--;
      else if (c === ';' && depth === 0) break;
    }
  }
  return JSON.parse(js.slice(start + marker.length, i));
}
const lessons = extractConst('LESSONS');
const tracks = extractConst('TRACKS');
const roleplays = extractConst('ROLEPLAYS');
const fuzzy = extractConst('FUZZY_DICTIONARY');
const trackIds = new Set(tracks.map(t => t.id));
const ids = new Set();
for (const lesson of lessons) {
  if (ids.has(lesson.id)) throw new Error(`Duplicate lesson id: ${lesson.id}`);
  ids.add(lesson.id);
  for (const key of ['id','track','title','goal','grammar','scene']) if (!lesson[key]) throw new Error(`${lesson.id} missing ${key}`);
  if (!trackIds.has(lesson.track)) throw new Error(`${lesson.id} invalid track ${lesson.track}`);
  if (!Array.isArray(lesson.phrases) || lesson.phrases.length < 3) throw new Error(`${lesson.id} needs 3+ phrases`);
  for (const p of lesson.phrases) if (!p.cz || !p.en) throw new Error(`${lesson.id} has incomplete phrase`);
}
for (const track of tracks) {
  const count = lessons.filter(l => l.track === track.id).length;
  if (count < 8) throw new Error(`${track.id} needs at least 8 lessons, only has ${count}`);
}
for (const rp of roleplays) {
  if (!rp.id || !rp.title || !Array.isArray(rp.steps) || rp.steps.length < 3) throw new Error(`Invalid roleplay ${rp.id}`);
  for (const step of rp.steps) {
    if (!step.ai || !Array.isArray(step.options) || step.options.length < 3) throw new Error(`Invalid roleplay step in ${rp.id}`);
    if (typeof step.correct !== 'number' || !step.options[step.correct]) throw new Error(`Bad correct index in ${rp.id}`);
  }
}
if (fuzzy.length < 40) throw new Error(`Fuzzy dictionary too small: ${fuzzy.length}`);
console.log(`Content validation passed: ${lessons.length} lessons, ${roleplays.length} roleplays, ${fuzzy.length} fuzzy entries.`);
