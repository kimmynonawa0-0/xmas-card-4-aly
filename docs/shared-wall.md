# Shared Freedom Wall setup

The Freedom Wall is now a dedicated notebook page with a one-way vertical feed. Every message shows the writer's name and the date it was posted.

## Local preview

Without Supabase credentials, the app stores wall messages in your browser's `localStorage`. This keeps the local preview working before you create a backend.

## Shared mode

To share the wall between visitors:

1. Create a Supabase project.
2. Open the SQL editor.
3. Run `supabase/schema.sql`.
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
- fall back to local storage if Supabase is unavailable

## Data shape

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Automatically generated |
| `name` | `text` | 1–40 characters |
| `message` | `text` | 1–280 characters |
| `created_at` | `timestamptz` | Automatically set by the database |
