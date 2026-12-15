# DHATRIPATH Design Lock

Status: **LOCKED — preserve the current approved UI**

This document records the owner's instruction that the existing DHATRIPATH design is approved and must not be redesigned during routine feature work.

## Protected design
- Dashboard header and its current compact red-box layout.
- Welcome text on the left and compact Daily Live Test card on the right inside the same red box.
- Test Series category cards: number, emoji/logo, heading, right-aligned published-test count.
- Keep useful category descriptions where currently approved (notably Subject-wise Tests); do not reintroduce removed helper text.
- Daily Live Test page: lightweight layout; no oversized red hero banner or heavy blue panel.
- Existing colors, typography, spacing, card shapes, navigation, and mobile layout.

## Change policy
1. Treat the current published appearance as the visual baseline.
2. Add features without changing protected layout, colors, typography, spacing, or component structure.
3. Do not perform a redesign, cleanup, or visual refactor unless the owner explicitly requests it.
4. If a requested feature cannot be implemented without affecting protected UI, explain the trade-off and ask before changing the design.
5. Before committing UI changes, inspect the affected HTML/JS/CSS and preserve unrelated styles and markup.
6. After changes, verify that the protected sections remain intact and bump the asset/service-worker cache version when needed.

This is a project-level design constraint, not a technical access-control mechanism. The owner may explicitly unlock or revise any part of the design.
