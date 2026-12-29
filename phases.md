# Build sequence

## 1. Prove the data flow

Create package.json with only the allowed dependencies. Connect to local MongoDB. Serve /work and GET /api/photos. Insert one disposable local test record using MongoDB and render its title through React. Use a clearly labelled placeholder if no owner photo is available.

**Exit when** changing that title in MongoDB and reloading changes the card. Explain the path from find to fetch to state.

## 2. Match the reference

Build the nested grid, clock, portrait area, selected frames and theme switch. Start with the reference viewport. Use the measurements in design.md, then adapt to smaller devices.

**Exit when** all ten tiles are visible at 1024 × 768 and 1366 × 768 without clipping. Check the mobile reading order at 390 × 844.

## 3. Complete visitor navigation

Wire individual pages, detail links, About anchors and contact details. Test loading, empty data, a bad ID, a missing file and a stopped database. Keep draft content clearly identifiable.

**Exit when** every displayed action has a working destination or changes visible state. Keyboard users can reach and leave photo details.

## 4. Add local management

Implement the local-only routes, filename selector, create and edit form, delete confirmation and error messages. Re-read the list after each successful change.

**Exit when** a full CRUD cycle persists through reloads and the public process rejects direct writes.

## 5. Prepare handover

Run the checklist, remove disposable records, document the setup, explain the code and mark missing assets. Update memory.md with actual outcomes.

**Exit when** the README can guide a fresh local setup and the release checklist distinguishes verified behavior from outstanding work.

## Optional value-added experiment

Only on request, write a Dockerfile for the Node application, build and run the read-only image against a reachable MongoDB instance, then prepare Render configuration with Atlas if needed. Keep photos in the deployed assets and replace them by rebuilding. Never include secrets or enable local editing in the deployed service. Publish only with authorization.
