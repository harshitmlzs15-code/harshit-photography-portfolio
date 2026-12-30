# Project handover | 30 December 2026

## Current version

Harshit Yadav’s local portfolio uses one Express process, React 18 browser scripts and the official MongoDB driver. The home switch controls all pages. Home uses the monochrome portrait, the full Harxhitt mark and the viewer’s local clock with seconds. The favicon uses just the H. Dark mode retains the blurred backdrop. Light mode has a separate ivory gradient.

The three included photo filenames are boats.webp, kiln.webp and moon.webp. New databases can use demo.js. Existing records keep their own filenames and captions. The two longer starter stories are editorial drafts based on the owner’s interpretation of leaving home and aligning the moon with a lamp. The earlier clay and mountain samples have been removed from the current tree. The old rain image remains a decorative background.

## Verification record

Earlier development tested a live disposable MongoDB collection, including unchanged saves, invalid requests and record-only deletion. Those checks predate the final form and seed data.

The final revision passed node --check and npm test. Express routes were checked in read-only, local editor and production-override processes. The application used matching installed dependencies. A fresh offline npm ci could not retrieve an uncached package. The final tests used existing packages.

Chromium ran with sample API responses at 1440 × 755, 1024 × 768, 960 × 711, 1366 × 650, 960 × 540, 768 × 1024, 390 × 844, 320 × 568, 844 × 390 and 568 × 320. A separate test checked frame sizes and borders in both themes at five sizes. These tests cover layout, controls and simulated saves. They do not establish persistence on the owner’s Mac.

## Git and next steps

The archived local project already contained 52 retrospective commits. Eight follow-up commits group the interface changes, starter photographs, tests and documentation. This is a history of the assembled project, not a timesheet. This describes the original archive before publication.

Keep the original Mac folder, local font and database until the new checkout is verified. See tasks.md for outstanding publication and device checks.

## Local recovery

Restored bf1d070 from the matching Git bundle. The local font is ignored by Git. Render should use the pinned Special Elite download in README.md. No database writes were made.
Chromium loaded Special Elite at both sizes on all five pages with simulated responses from the saved photo export. Three older JPEG paths now redirect to the matching WebP images when originals are absent. In Manage, select the corresponding WebP when editing an old record. Both tab icons are transparent, without strokes.

Booking status uses GET /api/availability and an editor-only PUT at the same path. One portfolioDB.settings record holds the status. The photo collection is independent. The local browser test used an in-memory database substitute.
