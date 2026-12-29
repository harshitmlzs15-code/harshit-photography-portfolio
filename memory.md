# Project handover

**Current state** — All five core phases implemented and tested. Local draft, pending owner content and approval.

## Confirmed context

- Owner is Harshit Yadav. Harxhitt is the working portfolio name.
- The supplied reference is a 1024 × 768 dark monochrome bento homepage. Its ten tiles are described in design.md. The reference is separate from this Markdown package.
- The implementation must stay within the supplied MERN syllabus. Keep the code understandable for a second-year student on macOS.

## Inputs still needed for publication

| Input | Interim treatment | Intended location |
|---|---|---|
| Portrait and backdrop | Neutral grayscale surfaces | public/photos/ |
| Approved gallery images | Empty state or disposable test data during development | public/photos/ and portfolioDB.photos |
| Personal mark | HT text | public/home.js |
| Bio, field note and confirmed kit | Short editable draft | public/profile.js |
| Public email, social URLs and availability | Hide missing links and show a neutral status | public/profile.js |

Never record credentials here. Keep client footage and unrelated private project assets out of this portfolio.

## Session log template

- Date and completed phase
- Files changed and reason
- Commands or manual checks performed
- Observed results and unresolved failures
- Decisions added or revised
- Next unchecked task

## 30 December 2026 · Phase 1
npm install and npm ls --depth=0 confirmed Express 5.3.0, mongodb 6.22.0 and both React packages at 18.3.1. Started mongod 7.0.14 on isolated port 27038 and node server.js. In Chromium /work rendered Demo A, then Demo B after updateOne and reload. Only local requests. Removed test row. Next, compare the mosaic.

## Phases 2 and 3 · 30 December
Built home.js, styles.css, profile.js, shared request and picture components and page scripts. A QA browser crashed on home. Retested with Chromium 143 outside the project. At 1024×768 and 1366×768 the ten dimensions matched design.md and body height was 768. Checked 1440×900, 768×1024 and 390×844. Replaced emoji-rendered arrows with CSS. Next, test links, errors, keyboard and management.

## Phases 3–5 · 30 December 2026
Completed photos.js, private/manage.*, editor guards, demo.js, README and .gitignore. Started independent node server.js processes with default mode, EDIT_MODE=1 PORT=3001, and EDIT_MODE=1 NODE_ENV=production PORT=3002. Used isolated local test MongoDB and temporary Chromium 143 automation outside the shipped application.

- All four public pages and local manager loaded. Followed three preview IDs by keyboard, Back, works, contact, status, About, notes and kit. Simulated broken images and aborted fetch, retried successfully. Stopped mongod and observed loading followed by the safe error and Retry.
- Tested zero through four rows, home limit three, order after edit, both themes, solid focus outline and a simulated browser clock crossing a minute. Corrected horizontal overflow under CSS zoom with a stage container query. Retested long text at 200% CSS zoom and a 512×384 equivalent viewport, plus all five required sizes. Native macOS browser zoom and Safari were not tested.
- Editor returned 201, 200 after caption/order change and identical save, 400 on invalid fields, order, path, ID or non-JSON, 403 on missing/foreign origin. Cancel preserved the record. Confirmation returned 204, file remained and detail returned 404. Public and production-override modes returned 404 for editor, file list and three mutation methods. Test database discarded.
- Checked public assets and setup notes. No uploads, credentials, deployment, Git push or owner photography included. The original interim table is superseded for visuals by the demo decision. Replace all four samples and approve bio, field note, gear, logo, public contact, availability and social links before release. Optional deployment remains outside scope.

## Personalization · 30 December 2026
The owner supplied the hoodie portrait, work availability, four genres and contact links. The two SVG marks follow the owner’s bridge sketch. CSS applies a desktop and mobile monochrome crop. These updates supersede the earlier placeholder notes. The gallery still uses three generated samples until replaced. No publication.

## Final mark
Three-line H with lowercase harxhitt replaces the bridge. The 1,618-unit crossbar spans 1.618 times the 1,000-unit uprights. Yellow in dark mode, black in light mode, white for alternate use.

## 30 December · Clock and wordmark revision
The new request supersedes the HH:MM reference. The clock shows seconds with the same timer and cleanup. All three logo variants use original uppercase serif paths with the original H proportions.

## Typewriter revision
Bohemian Typewriter supersedes the earlier serif design. The H uses two vertical bars and a hyphen from the supplied font. See README for licensing. Clock digit slots keep the seconds aligned.

## Final proportions
The Harxhitt wordmark uses a capital H in Bohemian Typewriter. Two solid 121.35 × 1000 stems and a 1618 × 75 crossbar give a 1.618 ratio for both stroke weight and length. This replaces the earlier textured symbol.

## Golden-ratio typography and portrait
Body text uses a 1.618 line height. The scale uses half steps of approximately 1.27202 and full steps of 1.618. The uploaded typeface loaded on home, gallery, About, Contact and Manage in Chromium. Checked dark and light layouts from 320 through 1366 pixels and verified midnight rollover. The current profile uses the owner’s supplied Instagram, LinkedIn, public email, four genres and work availability. The portrait is a lossless grayscale conversion of the original 1536 × 1024 photograph. This supersedes previous color and fictional portrait notes. The three gallery placeholders remain. The local import now copies the Git-ignored TTF for preview.

## Logo colors
The homepage uses Harxhitt-White.svg in dark mode and Harxhitt-Black.svg in light mode. Yellow remains an alternate asset.
