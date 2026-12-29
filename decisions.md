# Decision record

| Decision | Reason | Consequence |
|---|---|---|
| Adapt students to photos | The student REST lab already covers the required operations. | Keep the original studentDB untouched. |
| Use local React 18 browser builds and createElement | This keeps React within the named stack without a compiler. | Element calls are more verbose. Keep components small. |
| Serve separate HTML pages through Express | This matches the fs routing exercise. | Links reload pages. No client router is needed. |
| Use the official MongoDB driver | The syllabus uses direct collection operations. | Validate inputs explicitly in JavaScript. |
| Use a filename selector | Existing local files can be listed with fs. | Add images manually before creating records. |
| Keep identity details in profile.js | A single public content file is easy to locate and explain. | Only photo metadata uses database CRUD. |
| Keep management on loopback | The syllabus does not cover a public authentication system. | No remote admin dashboard. Local edits affect only the configured database. |
| Use a temporary home theme | React state handles the screenshot interaction. | Reload returns to dark mode. |
| Replace resources and software with notes and gear | These tiles can tell visitors how the photographer works. | Preserve the reference layout while changing its copy. |

For a later change, append the date, requested change, syllabus connection and effect on the checklist. Keep these defaults until the owner revises them.

## 30 December 2026
To show the requested composition before owner assets arrive, use local AI-generated stand-ins and an optional empty-collection demo using insertOne. The rain photo doubles as a CSS backdrop. No auto-seeding on startup. About and demo captions identify the samples. This adds a removal check before release. Use Express 5 for rejected async handlers and the existing JSON error middleware. No new direct packages.
