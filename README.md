# Harxhitt Photography

**[View the live portfolio on Render](https://harshit-photography-portfolio.onrender.com/)**

Harshit Yadav’s portfolio pairs a ten-tile home screen with an ordered gallery, stories behind the images and a local metadata editor. Express serves React 18 directly. MongoDB stores metadata. Photos live in public/photos.

## Start on macOS

Open the folder containing package.json in VS Code. Use Node 24, npm, MongoDB and mongosh. In the terminal run

```sh
mongosh --quiet --eval 'db.runCommand({ping:1})'
npm ci
npm test
npm start
```

If the ping returns ok equal to 1, MongoDB is already running. Otherwise start your existing MongoDB installation first. A local installation with mongod on PATH can use a new data directory in a separate terminal for a fresh database.

```sh
mkdir -p "$HOME/harxhitt-data"
mongod --dbpath "$HOME/harxhitt-data" --bind_ip 127.0.0.1
```

Use the original database directory to see existing work. Open [Home](http://127.0.0.1:3000/) and [Gallery](http://127.0.0.1:3000/work). No build is required.

## Existing portfolio or fresh setup

- Existing database users should keep the original MONGODB_URI and copy any missing public image files under their existing names. Visit [the photo list](http://127.0.0.1:3000/api/photos) to check filenames. The default is mongodb://127.0.0.1:27017 with portfolioDB.photos.
- For an empty collection, run `npm run demo` once in another terminal and refresh. This adds The Last Crossing, The Last Time I Lived There and After Hours. It skips a populated collection. Captions are editable starting points.
- Keep the original folder until you have verified all photos. Git stores the included files and code. It does not capture changes to your Mac’s database.

## Edit a photograph

Stop the public server with Ctrl+C. Run

```sh
EDIT_MODE=1 node server.js
```

Open [Manage](http://127.0.0.1:3000/manage) using 127.0.0.1. The editor has no login. Keep it local.

1. Copy a reviewed file such as river-01.webp into public/photos. Use letters, numbers, underscores or hyphens and a lowercase jpg, jpeg, png or webp extension.
2. Select Reload list and Add photo. Choose the filename and title, enter category and alt text, then set display order and caption. Save.
3. Edit the order to move the photo. The first three sorted entries appear on Home. Refresh Gallery to verify the change.
4. Delete removes the record after confirmation. The physical image stays publicly accessible until you remove the file separately.

For example, changing order sends a PUT with all six fields. photos.js validates the filename, text and order, then uses updateOne with $set. The editor reloads the sorted list. Saving identical values also succeeds.

## Personalize

| File | Change |
|---|---|
| public/profile.js | Name, greeting, email, socials, bio, field note, lenses and portrait |
| public/home.js | Tile labels and navigation |
| public/styles.css | Type scale, light gradient, dark backdrop, white frames and responsive layout |
| public/H-White.svg and public/H-Black.svg | Tab symbols |
| public/Harxhitt-White.svg and public/Harxhitt-Black.svg | Full homepage wordmarks |

Special Elite by Brian J. Bonislawsky DBA Astigmatic (AOETI), copyright 2010, is licensed under Apache 2.0. Place the unmodified font in public/SpecialElite.ttf for local use. See public/SpecialElite-LICENSE.txt. The three wordmarks use outlines from this font. A deployment needs the same font at that path before startup. The browser falls back to monospace.

## Troubleshooting

- A 404 on /manage is expected in read-only mode. A 403 on save usually means the host or port differs from the editor address.
- If photos fail to load, check MongoDB, restart Node, then check /api/photos. Match the filename and capitalization with public/photos.
- New image names are ignored by Git by default. Review metadata, usage permissions and the Git allowlist before sharing. Anything under public is accessible by URL.
- A full refresh in Opera uses Command + Shift + R. Theme switching lives on Home only.

See [architecture](architecture.md) for API details, [tasks](tasks.md) for checks and [memory](memory.md) for tested limits. Start at [agents.md](agents.md) for the full documentation map.

### Render build

Use the following build command with `npm start` as the start command. The build downloads a fixed release of Special Elite, verifies the file and serves it from the same origin. For a local checkout with the supplied TTF, only npm ci and npm test are needed before starting.

```sh
npm ci && npm test && curl -fsSL --retry 2 --max-time 30 https://raw.githubusercontent.com/google/fonts/d50d12f162efc7bde4ce60f64b03949c56c9f317/apache/specialelite/SpecialElite-Regular.ttf -o public/SpecialElite.ttf && echo 'a776fcb4ceb8bdf03e2967688ebdad42680de5b91a7e62c17e718ae212d14bc4  public/SpecialElite.ttf' | sha256sum -c -
```

### Change booking status

Run the editor locally with EDIT_MODE=1 and open http://127.0.0.1:3000/manage. Choose Availability, select Available, Enquiries only or Unavailable, then Save. The home tile and contact page read the new status on refresh, window focus or within one minute.

To change the live site, set MONGODB_URI privately in the editor process to the same Atlas cluster as Render. The editor needs write access to portfolioDB.settings. A local database affects only your local preview. Never expose the editor or commit credentials. Loading an empty settings collection defaults to Available. A failed read shows Contact me.
