# Release checklist

## Final local checks completed

- [x] Validate JavaScript syntax and the four allowed direct dependencies.
- [x] Run npm test against the in-memory collection to check assets, invalid payloads, create, read, unchanged and changed updates, deletion and missing records.
- [x] Verify Home, Work, Contact, About and both favicon assets return 200.
- [x] Check that read-only and production-override modes return 404 for editor routes and mutation methods. Check a missing write origin returns 403 in local mode.
- [x] Exercise ten Chromium viewport sizes with simulated API records. Check the compact home panels, gallery, detail, five text sections and editor form.
- [x] Compare frame dimensions within and across pages at five sizes in each theme. Confirm white surfaces and a black edge in light mode.
- [x] Document the optional starter collection, photo filenames, font fallback and local editor.
- [x] Review README and all nine planning Markdown files.

## Live verification on the target Mac

Use a disposable local database for destructive checks. Earlier database results are recorded separately in memory.md.

- [ ] Run npm ci on the target machine, start MongoDB and confirm /api/photos loads.
- [ ] Run the starter twice on an empty test database. Expect three records after both runs.
- [ ] Create a temporary record, reload the page, edit its caption and order and verify the home preview changes.
- [ ] Cancel deletion once, then confirm. Check for 204, a subsequent 404 on the record and the file remaining on disk.
- [ ] Check Opera and Safari with the intended font and browser zoom. Verify the tab symbol after refresh.

## Before publication

- [ ] Confirm the final captions, image permissions, contact information and font rights.
- [ ] Review Git history for public assets and local configuration. Keep editing disabled on public hosts.

## Recovery

- [x] Match the 60-commit backup against GitHub main and switch the shared stylesheet and wordmarks to Special Elite.
- [x] Remove both favicon strokes and refresh icon URLs. Test npm and check font loading on all five routes at 1440 × 755 and 390 × 844.

- [x] Test the three availability options, input validation, local write protection and production read-only behavior.
