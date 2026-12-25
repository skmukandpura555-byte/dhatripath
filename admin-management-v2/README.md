# DHATRIPATH Admin Management V2

Live preview path: `https://skmukandpura555-byte.github.io/dhatripath/admin-management-v2/`

## Safety boundary
- This is a separate experimental page; it is not linked from the student app.
- Existing student app files, navigation, test engine, service worker, `admin.html`, `admin.js`, `admin.css`, `admin-panel/`, and `admin-panel/category-library/` are unchanged.
- No database migration or existing student data mutation was performed.
- Authentication uses the existing Supabase Auth flow and verifies the signed-in user against `public.admin_users`. No password is stored in this page.

## Prototype currently includes
- Separate admin workspace layout and navigation.
- Existing DHATRIPATH email/password login modal.
- Admin-role verification before management data is shown.
- Read-only course/category/test browsing from the existing Supabase data.
- Folder-wise HTML preview in an isolated iframe.

## Not yet enabled
- HTML import is deliberately disabled until the existing DHATRIPATH HTML decoder is safely integrated and tested with the user's actual HTML files. Do not enable a second parser that could corrupt questions, options, or answer keys.
- Creating/renaming/deleting categories, changing publish state, and saving tests are not enabled in this first safe prototype.
- Classes, PDF library, and Question Bank management screens are planned, not connected in V2 yet.

## Next validation
1. Open the preview URL and sign in with an account already authorised in `admin_users`.
2. Confirm courses, folders, and test counts load correctly.
3. Test HTML preview with a copy of an existing test file.
4. Only after this validation, wire the existing importer and enable folder-wise upload.

The existing Admin Panel remains the production admin tool until V2 is fully tested and explicitly approved.
