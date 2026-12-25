# DHATRIPATH Admin App — Demo 4

Separate admin workspace. The student app's `index.html`, `app.js`, and `styles.css` are not modified by this folder.

## Open the app
After the repository's GitHub Pages deployment completes:
`https://skmukandpura555-byte.github.io/dhatripath/admin-app/`

## Connect the existing Supabase project
The page loads the existing root `supabase-config.js` and `auth.js`. It uses the public publishable key and requires the signed-in account to exist in `public.admin_users`. Do not add a service-role/secret key to browser code.

## Database setup
Run existing setup scripts if they have not already been run, in this order:
1. `supabase-admin-setup.sql`
2. `supabase-admin-tests-setup.sql`
3. `supabase-question-bank.sql`
4. `supabase-paid-courses.sql`
5. `supabase-advanced-commerce.sql`
6. `supabase-admin-app-v1.sql`

Then add the administrator's Auth user UUID to the allowlist in Supabase SQL Editor:
```sql
insert into public.admin_users(user_id)
values ('PASTE-ADMIN-AUTH-USER-UUID')
on conflict (user_id) do nothing;
```

## Current connected modules
- Password login through the existing DHATRIPATH auth module; admin allowlist check.
- Dashboard counts, recent UPI orders and admin access status.
- PDF upload to the existing `study-resources` storage bucket (20 MB limit).
- Question Bank JSON batch import (up to 500 MCQs).
- Manual test creation, publish/unpublish and delete.
- Student directory and manual follow-up reminders (requires the v1 SQL migration).
- UPI payment review, course pricing, coupons and performance analytics.

## Not yet automated
- PDF-to-MCQ extraction needs a configured server-side extraction/AI workflow.
- HTML test import is not enabled in this app yet. The older management-v2 screen deliberately leaves import disabled until a matching parser is tested against a real sample HTML test.
- Student App has not been modified by this Admin App update.

## Safety
Use only an account intentionally added to `admin_users`. Verify UPI transactions in the bank/UPI app before approving. No WhatsApp reminders are sent automatically.
