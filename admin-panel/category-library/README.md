# DHATRIPATH Category Library

An isolated admin module mounted as one new Admin Panel section. Existing app screens and the existing test engine are not redesigned.

## Included demo workflow
- Bulk select HTML files, scan common question/option/answer/rationale markers, preview, then stage them by category.
- Create categories; search/filter; rename, reorder, archive/restore, export and delete.
- Manage staged tests: preview, move, duplicate, publish/unpublish draft state, export HTML and delete.
- Student preview runs in a sandboxed iframe and does not submit an attempt.
- Test Reports reads the existing authenticated admin analytics API and does not mutate student attempt records.

## Important scope boundary
The current folder stores imported HTML drafts in this browser's local storage. The local Publish control is a library status only; it does not publish to the live student Test Series or persist to Supabase. Reliable live publishing requires a verified HTML-to-MCQ mapping for the exact test-file format and a reviewed database migration. Do not treat a preliminary scan as proof that answer keys or rationales are correct.

## Setup
Open Admin Panel -> Category Library. No existing database tables or test records are changed by this UI-only module.