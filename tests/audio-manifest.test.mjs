import fs from 'node:fs';
const lessons=JSON.parse(fs.readFileSync('content/lessons.json','utf8'));
const manifest=JSON.parse(fs.readFileSync('content/audio_manifest.json','utf8'));
const unique=new Set();
for(const lesson of lessons) for(const phrase of lesson.phrases) unique.add(phrase.cz.toLowerCase().replace(/\s+/g,' ').trim());
if(manifest.length !== unique.size) throw new Error(`Audio manifest size ${manifest.length} does not match unique phrases ${unique.size}`);
for(const item of manifest){
  for(const key of ['id','text','translation','lang','provider','endpoint','lesson_refs']) if(!(key in item)) throw new Error(`Audio manifest item missing ${key}`);
  if(item.lang!=='cs') throw new Error(`Audio manifest item has non-Czech lang: ${item.id}`);
  if(!item.endpoint.startsWith('/api/tts?text=')) throw new Error(`Bad TTS endpoint for ${item.id}`);
}
console.log(`Audio manifest validation passed: ${manifest.length} unique clips.`);
