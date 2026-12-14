# DHATRIPATH — Supabase setup

This folder prepares the backend foundation for real student accounts and cross-device test history.

## What is included
- `schema.sql`: student profile and test-attempt tables, indexes, row-level security (RLS), and a profile-creation trigger.
- Every student can read their own profile and attempts only. Attempts can be inserted and deleted only for the signed-in student's own user ID.

## Required setup
1. Create a Supabase project at https://supabase.com/.
2. Open **SQL Editor → New query**.
3. Copy the full contents of `schema.sql`, run it, and confirm it completes successfully.
4. In **Authentication → Providers**, enable Email authentication. For production, configure email confirmation and your allowed redirect URLs for the GitHub Pages domain.
5. In **Project Settings → API**, copy the Project URL and the publishable/anon client key. These two values are intended for browser clients when RLS is correctly enabled. Never share or put the `service_role` secret in the website.
6. Send the Project URL and publishable/anon key to the developer in the project setup conversation so the frontend can be connected. Do not send passwords or service-role secrets.

## Important
- This commit does not create a Supabase project or activate login. It only adds the database setup script and instructions.
- Existing browser-local test history is not automatically migrated. A later migration step can upload it after the student signs in and explicitly confirms.
- Do not store unnecessary personal information. Use email only for authentication; profile display name is optional.
