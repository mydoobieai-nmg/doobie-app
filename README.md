# Doobie — Your AI companion for high-intent living

Landing page + waitlist for Doobie. Built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Supabase.

## Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd doobie-app
npm install
```

### 2. Add environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

You can find these in your Supabase project under **Settings → API**.

### 3. Create the database table

In your Supabase dashboard, go to **SQL Editor** and run the contents of `sql/schema.sql`.

This creates the `waitlist` table with:
- `id` — UUID primary key
- `email` — unique text (prevents duplicate signups)
- `created_at` — timestamp with timezone
- `source` — tracks which form the signup came from (`hero` or `banner`)

Row-level security is enabled so only the anon key can insert, and only authenticated users can read.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo in the Vercel dashboard. Add the same environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`) in **Project Settings → Environment Variables**.

## Project structure

```
app/
  page.tsx          # Main landing page
  layout.tsx        # Root layout with metadata
  globals.css       # CSS variables + Google Fonts import
  api/
    waitlist/
      route.ts      # POST /api/waitlist — email validation + Supabase insert
components/
  EmailForm.tsx     # Shared email form (hero + banner variants)
lib/
  supabase.ts       # Supabase client singleton
sql/
  schema.sql        # Run this in Supabase SQL editor
.env.local.example  # Environment variable template
```

## API

`POST /api/waitlist`

```json
{ "email": "user@example.com", "source": "hero" }
```

Responses:
- `201` — `{ success: true, message: "You're on the list!" }`
- `400` — `{ error: "Please enter a valid email address." }`
- `409` — `{ error: "You're already on the list! We'll be in touch." }`
- `500` — `{ error: "Something went wrong. Please try again." }`
