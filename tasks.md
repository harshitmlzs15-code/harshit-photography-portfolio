# Implementation and verification checklist

Check a box only after observing its result. Record the commands, viewport or response and any unresolved issue in memory.md.

## Foundation

- [x] Confirm the four direct packages in rules.md and matching React versions.
- [x] Start MongoDB and Express. Verify each HTML route returns its own page with status 200.
- [x] Verify the two local React scripts load with no external requests.
- [x] Show one MongoDB title in React and verify a database change after refresh.

## Visual review

- [x] Compare the 1024 × 768 view with the reference. Check rim, seams, independent bottom columns, portrait and greeting baseline.
- [x] Check 1366 × 768, 1440 × 900, 768 × 1024 and 390 × 844. Check long text at 200% zoom.
- [x] Switch both themes, observe a minute change and check visible keyboard focus.
- [x] Test zero, one, two and four photos. Show at most three home previews in the correct order.
- [x] Follow every preview to its own full image. Check About anchors, Contact and the return link.
- [x] Simulate a missing file and an unavailable API. Confirm readable recovery options.

## CRUD walkthrough

- [x] Use an approved local test photo. Start with EDIT_MODE=1 node server.js and open /manage on 127.0.0.1.
- [x] Add a record. Confirm 201 and the new ID. Refresh /work and find the title.
- [x] Edit caption and order. Confirm 200 and verify the new position on home after refresh.
- [x] Submit an unchanged valid record. Expect 200. Submit a negative order or ../ path. Expect 400.
- [x] Cancel deletion first, then confirm. Expect 204 and the original image file still on disk.
- [x] Request the deleted ID and expect 404. Request an invalid ID and expect 400.
- [x] Verify foreign-origin writes fail in editor mode. Restart without EDIT_MODE and confirm /manage, its script, /api/files and all write routes are unavailable.

## Handover

- [x] Document npm install, MongoDB startup, node server.js, local editing and photo replacement.
- [x] Ignore node_modules, local secrets, logs and .DS_Store. Review tracked assets.
- [x] List missing owner approvals. Do not mark the site ready for publication while contact or images are placeholders.
