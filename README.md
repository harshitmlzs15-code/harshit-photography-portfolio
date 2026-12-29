# Harxhitt Photography

A local MERN portfolio for Harshit Yadav. The portrait is Harshit’s own photo. The three gallery samples are generated placeholders. The supplied portrait is stored as a monochrome WebP. The original color file is excluded.

## Run on your Intel Mac

Unzip the folder, open Terminal there, and use a supported Node installation (tested with Node 24) and MongoDB Community 7. For an existing Homebrew service, use its exact installed formula name.

```sh
node -v
npm -v
brew services list
brew services start mongodb-community@7.0
mongosh --quiet --eval 'db.runCommand({ping:1})'
npm install
npm run demo
node server.js
```

If the service shows as mongodb-community without a suffix use that name. Skip the start command if it is running. A successful ping includes ok equal to 1. npm ci also installs directly from the included lockfile. There is no build or separate React process.

Open http://127.0.0.1:3000/ in a browser. Do not double-click HTML files. The optional demo command adds three sample records only to an empty portfolioDB.photos. It shares the server's MONGODB_URI setting. Leave this variable unset to use mongodb://127.0.0.1:27017. Check the target before seeding. No automatic reseeding. Without records you will see “No photos yet.” The default server is read-only and may listen on network interfaces. Keep private content out of public/.

## Local editing

Stop Node with Control+C. Run the next command in the same directory. Use the numeric host exactly. Keep this unauthenticated process local and never forward its port.

```sh
EDIT_MODE=1 node server.js
```

Open http://127.0.0.1:3000/manage. NODE_ENV=production always disables management. For a busy port use PORT=3100 before the command and change the URL too.

1. Place a public image such as dusk.jpg in public/photos. Use letters, digits, underscores or hyphens before one lowercase .jpg, .jpeg, .png or .webp extension. Click Reload list.
2. Select the file. Enter Last light, Street, an accurate description for screen readers, an optional caption and order 0. Save and check /work. Lower orders appear first. Ties use ascending ID.
3. Try Edit. Change the caption, save and reload. To inspect the request use the browser Network panel. Save builds a full JSON object from the form and sends PUT /api/photos/<id>. server.js checks origin and content type. photos.js validates the six fields and uses updateOne with $set. matchedCount distinguishes an unchanged row from a missing ID. A 200 response triggers a fresh list. Reload home to see the first three.
4. Delete asks for confirmation. Only metadata is deleted. Remove unused image files manually once you have checked references. Stop the editor and run node server.js again.

## Personalize before sharing

- public/profile.js holds the greeting, bio, status, email, HTTPS links, field note, gear, portrait filename and alt text. Keep the status neutral until confirmed. Check wrapping if adding links. Clear the draft message only after replacing the examples.
- public/home.js contains the HT mark and tile labels. public/styles.css controls layout and the rain.webp background in .stage::before. Change that reference before removing rain.webp. Update the portrait reference before removing portrait.webp. The three SVG H wordmarks are in public/.
- Remove all demo records through Manage and all three gallery sample files after switching references. Strip sensitive metadata from any replacement photos yourself. The entire photos directory is public even without gallery records. New filenames are ignored by Git by default. Review .gitignore before including approved work. Avoid reusing the four tracked sample names for private images.
- The public profile includes the supplied email, Instagram, LinkedIn and availability for work. No deployment is included.

## Troubleshooting and checks

Check /api/photos first. An array means the database read succeeded. On a database error start MongoDB, restart Node and select Retry. If a photo fails, check spelling and case at /assets/photos/filename.webp and reselect an existing file. A 403 usually means the wrong editor origin. A 404 on /manage is expected in public mode. Never paste a database URI with credentials into source or logs.

Read tasks.md and memory.md for the completed checks and their limits. Repeat the CRUD checklist with a disposable photo after changes. The PDF teaches the build in order. architecture.md defines the endpoints and design.md gives the measurements.

## Clock and lettering
The homepage displays the viewer’s local HH:MM:SS. A one-second timer reads the current date for each tick. 
The supplied Bohemian Typewriter by Lukas Krakora is used for all text and the three SVGs. This is a local non-commercial preview. Contact krraaa@yahoo.com for commercial licensing before promoting paid work and confirm permission for web embedding and logo use. The TTF is ignored by Git. The optional import copies the TTF into the local working folder while leaving it untracked. The SVG lettering is outlined. No font installation needed.

## Typography
The first rules of public/styles.css set the local typeface and the size scale. The base size is 16 px at normal browser settings. Multiply by 1.618 for section headings and again for large page titles. The 1.27202 half step gives smaller labels and intermediate sizes. Responsive limits help fit the cards. Body line height is 1.618. Browser fallback handles missing symbols and emoji.
