# Design specification | A photographic contact sheet

## Desktop geometry

Use the attached 1024 × 768 reference as the visual guide. Approximate measurements below are in pixels from the top left. The outer frame begins near (61, 60) and measures 902 × 648. Center it over a full-window, enlarged, blurred monochrome photograph. Give it a translucent gray rim, a fine pale outline, a 22 px radius and about 14 px of inset. The inner mosaic measures roughly 874 × 620.

| Tile | x, y | Width × height | Content and action |
|---|---|---|---|
| Identity | 75, 74 | 404 × 412 | Harxhitt wordmark at top left, live weekday and time at top right, introduction and links low on the left |
| Portrait | 481, 74 | 266 × 256 | Monochrome profile facing inward toward the introduction |
| Say hello | 481, 332 | 266 × 154 | “LET’S WORK TOGETHER” with Contact arrow |
| Status | 749, 74 | 200 × 64 | Label, short status and a plus linking to /contact#status |
| Theme | 749, 140 | 200 × 116 | Moon above “SWITCH TO LIGHT MODE” in dark mode, inverse in light mode |
| Works | 749, 258 | 200 × 146 | “VIEW MY WORK” and Gallery arrow |
| About | 749, 406 | 200 × 80 | Small label and About arrow |
| Selected frames | 75, 488 | 314 × 206 | “RECENT WORK” and up to three adjacent clickable crops along the bottom |
| Field notes | 391, 488 | 274 × 206 | Note headline and arrow to /about#notes |
| Camera bag | 667, 488 | 282 × 206 | “MY KIT” and three compact equipment labels linking to /about#gear |

## How to build it

Use a parent CSS grid with two rows in a 412 to 206 ratio. Make the top grid columns 404fr 266fr 200fr. Split the middle column into 256fr 154fr and the right into 64fr 116fr 146fr 80fr. Give the lower grid independent columns of 314fr 274fr 282fr. Use 2 px gaps and minimum track sizes of zero where content permits. The bottom seams intentionally miss the upper ones. Avoid absolute positioning for the layout.

At desktop sizes start with frame width min(88vw, 117vh, 1200px) and aspect ratio 902 / 648. Check text fit before forcing a fixed height. Keep the reference's large empty area above the greeting. Use 12–16 px tile padding and 15 px corners. Keep the portrait edge-to-edge with object-fit cover. Adjust object-position to retain eyes and hair. Use contain for the full photo view.

## Typography and identity

Use Bohemian Typewriter when supplied locally, followed by system monospace fallbacks. Start at 16 px and use 1.618 for line height and full type steps. Half steps use 1.27202. Keep the weekday and HH:MM:SS in local time. Fixed digit widths prevent movement during updates.

The H has a 1618-unit horizontal bar and two 1000-unit stems. The full name appears below the mark on the homepage. The browser tab uses the symbol alone. White marks serve dark mode and black marks serve light mode.

## Light and dark surfaces

Dark mode layers charcoal tiles over blurred rain.webp. Light mode uses a separate ivory and grey window-light gradient on the stage background. Never filter a parent containing photographs. Green indicates availability.

## Gallery and reading pages

Place each complete photo inside an equal white frame with responsive padding. Light mode adds a 1 px black edge. Titles sit below each frame. A single image opens in a 1.618 to 1 spread with its title beneath it and caption alongside. The five information sections replace the picture with a large heading. Portrait screens stack the columns.

## Compact screens

Below 960 px wide or 540 px high, use Home, Explore and Notes panels. Keep the grid at intermediate laptop heights with smaller padding. Recalculate gallery and editor capacity on resize. Use caption arrows when text exceeds the available height.

Use anchors for destinations and buttons for actions. Preserve keyboard focus outlines, descriptive alternative text, labelled arrow buttons and 44 px control targets.
