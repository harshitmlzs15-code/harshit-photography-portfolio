# Design and implementation decisions

These choices reflect the portfolio as of 30 December 2026.

| Choice | Reason and tradeoff |
|---|---|
| Local React 18 scripts and createElement | No compiler is required. Components use explicit function calls. |
| Separate Express HTML routes | Each page can be reloaded directly. Shared preferences need browser storage. |
| One theme control on Home | A visitor makes one choice. Storage and pageshow events keep other pages consistent. |
| Independent light gradient | Soft shadows keep the tiles distinct. The portrait and gallery retain their original tones. |
| Symbol-only favicon | The name is illegible at tab size. Keep it in the larger wordmark. |
| White frames with a light-mode outline | Landscape and portrait shots remain whole. Padding varies visually with aspect ratio. |
| Viewport pagination | More records or longer captions add pages. For a small portfolio, reading the complete list keeps the API simple. |
| MongoDB documents and local filenames | Reordering requires only a metadata change. Files must be copied separately when moving machines. |
| Loopback editing | No public login system is needed. Never expose the editor through a tunnel. |
| Optional starter records | Three owner images replace the earlier gallery samples. The old rain image remains a decorative backdrop. Existing collections are skipped. |

Record future changes with their date, the affected user journey and the test that covers the decision.

2026-12-30 — Use the supplied Special Elite file locally and outline Harxhitt in each SVG. Keep the existing H geometry and test font loading on every page.

Use one upsert for booking status so the owner can change availability independently of gallery records. Keep the existing loopback-only write guard.
