# DHATRIPATH
**Tagline:** Nursing Career Ka Sahi Raasta

Mobile-friendly nursing education website prototype for AIIMS NORCET, ESIC Nursing Officer, RRB Nursing, State Staff Nurse, CHO and GNM/ANM preparation.

## Files
- `index.html`, `styles.css`, `app.js`: student-facing demo website
- `admin.html`, `admin.css`, `admin.js`: local browser-only course management demo
- `manifest.webmanifest`, `sw.js`, `icon.svg`: basic PWA support

## Publish on GitHub Pages
1. Upload all files in this folder to the root of a public GitHub repository.
2. Open repository Settings → Pages.
3. Under Build and deployment, choose Deploy from a branch; select `main` and `/ (root)`, then Save.
4. Wait for GitHub Pages to publish and open the provided URL.

## Important limitations
This is a front-end prototype only. It has no real student login, secure admin authentication, cloud database, video hosting, payment system, or production exam content. Admin changes are stored only in that browser's localStorage. Do not use it to store student personal data. Connect a backend such as Supabase and add proper authentication before production use.
