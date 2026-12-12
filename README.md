# PhysicsINT

A story-driven "book game" for JEE Main physics. Arin restores a broken physics
dimension, one region per syllabus unit, guided by Master Orvel, an AI tutor who
clears every doubt.

Built with Expo (React Native), Expo Router and Supabase.

## Status: Phase 1, Foundation

- App shell with dark theme and navigation
- Sign in, create account, or play as a guest
- World map: 20 regions in 5 realms, with Friction Falls (Laws of Motion) open
- Region pages: broken law, boss, traps, power, and the Laws of Motion concept map
  with prerequisites that reach into Kinematics
- Database schema for content and student progress, with row level security

## Try it on your phone

1. Install **Expo Go** from the Play Store.
2. On your computer:
   ```sh
   npm install
   npx expo start
   ```
3. Scan the QR code with Expo Go.

Without Supabase settings the app runs in guest mode, using the content bundled in
`src/content`. Progress stays on the phone.

## Connect Supabase (accounts and the content database)

1. Create a free project at supabase.com.
2. In the SQL editor, run `supabase/migrations/20261212000000_init.sql`, then
   `supabase/seed.sql`. Or, with the Supabase CLI: `supabase link` then `supabase db push`
   and run the seed.
3. Copy `.env.example` to `.env` and fill in the project URL and publishable (anon) key
   from Project Settings -> API.
4. Restart `npx expo start`.

By default Supabase asks new users to confirm their email. For testing you can turn
that off under Authentication -> Sign In / Providers -> Email.

## Content

`src/content` is the single source for realms, units and concepts. After changing
it, regenerate the database seed:

```sh
npm run seed:generate
```

The generator also checks that every prerequisite exists and that the concept
graph has no cycles.

## Project layout

```
src/app/            screens (Expo Router): sign-in, world map, region/[id]
src/components/     WorldMap
src/content/        syllabus data: units, realms, concepts
src/lib/            Supabase client, auth, content loading
supabase/           schema migration and generated seed
scripts/            seed generator
```

## Checks

```sh
npm run typecheck
```
