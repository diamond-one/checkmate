import fs from 'node:fs';
const required=['api/health.ts','api/progress.ts','api/tts.ts','supabase/schema.sql','docs/BACKEND_ARCHITECTURE.md'];
for(const file of required){ if(!fs.existsSync(file)) throw new Error(`Missing backend readiness file: ${file}`); }
const progress=fs.readFileSync('api/progress.ts','utf8');
for(const needle of ['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','user_progress','on_conflict=user_id']){ if(!progress.includes(needle)) throw new Error(`progress api missing ${needle}`); }
const schema=fs.readFileSync('supabase/schema.sql','utf8');
for(const needle of ['user_progress','content_reviews']){ if(!schema.includes(needle)) throw new Error(`schema missing ${needle}`); }
console.log('Backend readiness validation passed.');
