# Build sequence and maintenance guide

| Phase | Implementation | How to verify |
|---|---|---|
| 1. Connect the data | Express reads fixed HTML shells. The MongoDB driver reads portfolioDB.photos. React fetches JSON. | Open /api/photos and compare its first title with the gallery. |
| 2. Compose Home | Build the nested grids, monochrome portrait, local clock, links, shared theme and compact panels. | Compare 1024 × 768 with design.md, then resize to 390 × 844. |
| 3. Complete navigation | Add ordered frames, photo detail, paged captions, text sections and working contact links. | Open a portrait and landscape, switch theme on Home and revisit each route. |
| 4. Manage records | Enable local file selection, validation and CRUD behind the editor flag. | Run npm test and repeat the live walkthrough in tasks.md against a spare collection. |
| 5. Hand over | Clean the Git allowlist, review all ten documents and verify a clean checkout. | Follow README.md, check git status and read memory.md for test limits. |

All five phases are implemented. The editor and public portfolio share the configured database. Publishing the source does not transfer MongoDB records. Deployment remains optional and requires separate approval.
