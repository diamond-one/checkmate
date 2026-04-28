# Sync setup

Version 0.11.0 adds backend readiness without forcing accounts into the local-first app.

## Required environment variables

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Endpoints

- `GET /api/health` returns whether Supabase is configured.
- `POST /api/progress` saves a user's progress payload.
- `GET /api/progress?user_id=<id>` loads a saved progress payload.

## Database

Apply `supabase/schema.sql` to create `user_progress` and content review tables.

## Next step

Add real authentication. The current `user_id` field is a bridge for testing sync before a full account system is integrated.
