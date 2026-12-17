# DHATRIPATH Category Library

A separate Category Library section inside the existing Admin Panel. Existing app screens, navigation, test engine and student attempt records are not redesigned or rewritten.

## Connected workflow
- Categories are stored in Supabase `test_categories`; test-to-category links are stored in `test_category_items`.
- Bulk HTML import reuses the existing DHATRIPATH/NNL HTML decoder, validates MCQ text, four options and a recognised correct answer, then saves each test through the existing authenticated `DHATRI_AUTH.saveAdminTest` workflow.
- Imported MCQs are also sent to the existing Question Bank batch save API. Inline images are uploaded through the existing test-media storage workflow.
- Imported tests are initially Draft. Admin can publish/unpublish them through the existing `admin_tests.is_published` workflow. Published tests then appear in the existing student Test Series, subject to existing course-access rules.
- Category management supports create, rename, reorder, publish/unpublish, archive/restore, export and delete. Deleting a category removes its links, not the underlying tests.
- Test management supports preview, move, duplicate, publish/unpublish, JSON export and delete.
- Student preview does not submit a real attempt. Test Reports reads the existing admin analytics API.

## Database
The additive migration creates only `test_categories` and `test_category_items`, with admin RLS policies and published-category read policies. It does not alter `admin_tests`, student attempts, auth, course access or other existing tables.

## Import safety
Each HTML file becomes one test, with a maximum of 500 MCQs per test. Missing question text, four-option sets or correct-answer markers stop that file from importing. Rationales are preserved when present; blank rationales are flagged for review. Check each preview before publishing.
