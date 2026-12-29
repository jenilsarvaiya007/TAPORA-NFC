# TAPORA
1. `npm install`, then copy `.env.example` to `.env.local` and add the Supabase URL and anon key.
2. Run `supabase/migrations/0001_init.sql`, then `0002_card_history.sql`, then `0003_ai_review.sql`, then `0004_analytics.sql`, then `0005_billing_settings.sql`, then `0006_public_plans.sql`, then `0007_media_theme_audit.sql`, then `0008_card_links.sql`, then `0009_languages_nfc_checks.sql`, in the Supabase SQL editor.
3. Create your user in Supabase Auth (disable public sign-ups), then insert its id and email into `admins`.
4. Insert a row in `businesses`, run `npm run dev`, open `/b/<slug>`.

Admin: sign in at `/admin/login`.

Fill in `lib/company.ts` before launch.

Not built yet: deployment and testing against live services.
