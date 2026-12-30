# Harxhitt Photography | Product requirements

Harshit Yadav photographs landscapes, portraits, street scenes and nature. A visitor can open a featured picture in one action or choose another from the gallery. The owner can reorder photographs locally without changing React code.

## Visitor journeys

| Starting point | Outcome |
|---|---|
| Identity | Read the introduction and local clock, visit Instagram or LinkedIn, or start an email. |
| Theme | Set light or dark mode once on Home. Carry that choice across pages, refreshes and tabs when storage is available. |
| Recent work | Open one of the first three ordered records by ID. |
| View my work | Browse equal white frames. Fit each photo without a crop. Page through larger collections. |
| Photo | Read its title, category and caption. Return to the gallery or read more using caption controls. |
| About, Field notes, Camera bag | Read the biography, latest note or Canon kit in a text spread. |
| Status, Let’s work together | Check current availability and use a public contact link. |

## Owner workflow

Copy a public image into public/photos, then choose it in the local editor. Enter title, category, alt text, display order and caption. Save, reload and check the gallery. Changing order updates the home preview. Confirming deletion removes only the database entry.

## Acceptance

- At 1024 × 768 the home mosaic shows all ten tiles. Compact screens use Home, Explore and Notes. Standard content fits one viewport.
- Keyboard users can navigate links, change pages and identify focus. Empty results and failed loads leave a way out. Failed requests offer Retry.
- The full photo keeps its composition. Home preview crops are intentional.
- Editing is available only on the designated loopback server. Public mode permits reading only.
- Email links handle enquiries. Accounts, uploads, analytics, payments and booking automation are outside scope.
