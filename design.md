# Design specification | A photographic contact sheet

## Desktop geometry

Use the attached 1024 × 768 reference as the visual guide. Approximate measurements below are in pixels from the top left. The outer frame begins near (61, 60) and measures 902 × 648. Center it over a full-window, enlarged, blurred monochrome photograph. Give it a translucent gray rim, a fine pale outline, a 22 px radius and about 14 px of inset. The inner mosaic measures roughly 874 × 620.

| Tile | x, y | Width × height | Content and action |
|---|---|---|---|
| Identity | 75, 74 | 404 × 412 | HT mark at top left, live weekday and time at top right, introduction and links low on the left |
| Portrait | 481, 74 | 266 × 256 | Monochrome profile facing inward toward the introduction |
| Say hello | 481, 332 | 266 × 154 | “LET’S WORK TOGETHER” with Contact arrow |
| Status | 749, 74 | 200 × 64 | Label, short status and a plus linking to Contact |
| Theme | 749, 140 | 200 × 116 | Moon above “SWITCH TO LIGHT MODE” in dark mode, inverse in light mode |
| Works | 749, 258 | 200 × 146 | “VIEW MY WORK” and Gallery arrow |
| About | 749, 406 | 200 × 80 | Small label and About arrow |
| Selected frames | 75, 488 | 314 × 206 | “RECENT WORK” and up to three adjacent clickable crops along the bottom |
| Field notes | 391, 488 | 274 × 206 | Note headline and arrow to /about#notes |
| Camera bag | 667, 488 | 282 × 206 | “MY KIT” and three compact equipment labels linking to /about#gear |

## How to build it

Use a parent CSS grid with two rows in a 412 to 206 ratio. Make the top grid columns 404fr 266fr 200fr. Split the middle column into 256fr 154fr and the right into 64fr 116fr 146fr 80fr. Give the lower grid independent columns of 314fr 274fr 282fr. Use 2 px gaps and minimum track sizes of zero where content permits. The bottom seams intentionally miss the upper ones. Avoid absolute positioning for the layout.

At desktop sizes start with frame width min(88vw, 117vh, 1200px) and aspect ratio 902 / 648. Check text fit before forcing a fixed height. Keep the reference's large empty area above the greeting. Use 12–16 px tile padding and 15 px corners. Keep the portrait edge-to-edge with object-fit cover. Adjust object-position to retain eyes and hair. Use contain for the full photo view.

## Tone and type

- Use a system monospace stack such as ui-monospace, Menlo, monospace. At reference size use 23 px introduction text with 29 px line height, 17–18 px headings, 12 px labels and a 24 px clock. Keep weights regular and scale modestly with available width.
- Dark palette starts at #0b0b0b behind translucent charcoal tiles. Use #f5f5f3 text and #c9c9c6 labels. Light mode uses #eeede9, near-white tiles and #171717 text. Add a dark or light wash behind text when the background interferes.
- Reserve green for confirmed availability. Keep color mainly in the three small photographs. Use a 30 px translucent circular arrow inside a larger clickable region. Use text glyphs and CSS for arrows, plus, moon and sun. An HT text mark can stand in for the owner's logo.
- Display the viewer's weekday and 24-hour HH:MM using the same local date. Update on minute changes. Never hardcode the reference time.

## Smaller screens and accessibility

At widths below 960 px or heights below 680 px, allow vertical scrolling and use two columns with identity spanning both. Below 600 px stack identity, portrait, status, theme, works, contact, about, selected frames, field notes and gear. Keep work and contact easy to find through the identity links. Use natural heights, wrap long email addresses and avoid horizontal scrolling.

Use links for navigation and buttons for state changes. Keep each featured frame a separate link. Never nest buttons in links. Give icon-only controls descriptive names, provide visible focus and use at least 44 px touch targets. Keep decorative background images silent. Check both themes with keyboard navigation and enlarged text. Avoid added navigation bars, gradients in bright colors, animated cursors and unrelated badges.
