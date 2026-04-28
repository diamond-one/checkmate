import fs from 'node:fs';
import crypto from 'node:crypto';
const lessons=JSON.parse(fs.readFileSync('content/lessons.json','utf8'));
const seen=new Map();
for(const lesson of lessons){
  for(const phrase of lesson.phrases){
    const key=phrase.cz.toLowerCase().replace(/\s+/g,' ').trim();
    if(!seen.has(key)){
      const id='cs_'+crypto.createHash('sha1').update(phrase.cz).digest('hex').slice(0,12);
      seen.set(key,{id,text:phrase.cz,translation:phrase.en,lang:'cs',provider:'google-translate-proxy',endpoint:'/api/tts?text='+encodeURIComponent(phrase.cz),lesson_refs:[lesson.id]});
    } else {
      const item=seen.get(key);
      if(!item.lesson_refs.includes(lesson.id)) item.lesson_refs.push(lesson.id);
    }
  }
}
fs.writeFileSync('content/audio_manifest.json',JSON.stringify([...seen.values()],null,2));
console.log(`Audio manifest written: ${seen.size} unique clips.`);
