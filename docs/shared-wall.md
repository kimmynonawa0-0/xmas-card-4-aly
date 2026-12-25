# Shared Freedom Wall setup

The Freedom Wall is a dedicated notebook page with a one-way vertical feed. Every message shows the writer's name and the date it was posted.

## Local preview without a backend

Without Supabase credentials, the app stores wall messages in your browser's `localStorage`. This keeps the local preview working before you create a backend. In this mode notes only live in that browser and are not shared between visitors.

## Shared mode

To share the wall between visitors:

1. Create a Supabase project.
2. Open the SQL editor.
3. Run `supabase/schema.sql` (already have the table from an earlier setup? Run `supabase/raise-message-limit.sql` instead to update the message limit to 1000 characters).
4. Copy the project URL and anon/public key.
5. Add them to your local `.env`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

6. Restart the dev server.

When those variables are present, the app will:

- load messages from `public.wall_notes`
- post new messages with the writer's name
- poll for new shared messages every 20 seconds
- fall back to local storage if Supabase is unavailable on load
- show a friendly error if posting fails while Supabase is unreachable

## GitHub Pages

Add the same two values as repository variables (not secrets) under **Settings → Secrets and variables → Actions → Variables**:

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key |

The Pages workflow passes them into `npm run build`. The anon key is safe to expose in the frontend because row-level security limits anonymous access to reading and inserting notes; never put the `service_role` key in the build. If the variables are absent the deployed wall simply stays browser-only.

## Rate limiting

The "max 3 posts per minute" limit is tracked per browser in `localStorage`, so one visitor's posts never block anyone else. The duplicate check and the length limits still apply to the shared feed, and the database enforces the same name/message length constraints.

## Data shape

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Automatically generated |
| `name` | `text` | 1–40 characters |
| `message` | `text` | 1–1000 characters |
| `created_at` | `timestamptz` | Automatically set by the database |
