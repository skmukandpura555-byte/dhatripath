# DHATRIPATH Admin Management V2

This folder is an isolated workspace for the new Admin Management experience.

## Safety boundary
- Do not modify the existing student app, its HTML/CSS/JS, navigation, test engine, or service worker.
- Do not modify or replace the existing `admin.html`, `admin.js`, `admin.css`, `admin-panel/`, or `admin-panel/category-library/` files.
- Do not connect this workspace to student-facing navigation until the new experience has been tested and explicitly approved.
- Keep all new UI, scripts, styles, and setup notes inside this folder.
- Use the existing Supabase Auth and `admin_users` role check; never store an admin password in source code or browser storage.
- Do not run database migrations or change existing data as part of the initial UI build.

## Planned scope
1. Dedicated admin Gmail/email + password sign-in.
2. Verify the signed-in user against `public.admin_users` before showing management tools.
3. Admin-only course and folder browser.
4. Folder-wise HTML test upload, preview, and uploaded-test listing.
5. Separate management views for courses, Grand Tests, Mini Tests, Subject Tests, PYQ, Special Practice, Daily Challenge, Classes, PDFs, and Question Bank.
6. Student mode and existing Admin Panel remain untouched.

## Status
Workspace created. Implementation is not connected to the live student app. Existing Admin Panel and Category Library remain the current system until the new workspace is completed, tested, and approved.
