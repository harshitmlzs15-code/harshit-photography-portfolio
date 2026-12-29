# Architecture | One Express server

The browser requests a page from Express. Express reads the corresponding HTML shell using fs. The shell loads local React, ReactDOM and the page script in that order. React calls a relative REST URL using fetch. Express queries MongoDB and responds with JSON. React updates its state and renders the result.

## Suggested implementation files

| Location | Responsibility |
|---|---|
| server.js | Connect once to MongoDB, register routes and start the selected server mode. |
| photos.js | Named CRUD handlers and input checks. |
| pages/home.html, about.html, contact.html, work.html | Individual page shells served at /, /about, /contact, /work. |
| private/manage.html, private/manage.js | Local editor shell and script, outside public assets. |
| public/profile.js | Public name, short bio, contact, links, availability, field note and gear. |
| public/home.js, work.js, about.js, contact.js | Page-specific React components. |
| public/styles.css, public/photos/ | Shared layout and approved local photographs. |
| README.md, .gitignore, package.json, package-lock.json | Local setup, exclusions and reproducible dependencies. |

Register GET routes for fixed page paths. Handle fs errors with a simple 500 page. Send HTML as text/html with UTF-8. Mount only public assets under /assets. Expose exactly the two installed files react/umd/react.production.min.js and react-dom/umd/react-dom.production.min.js through fixed vendor URLs using Express sendFile with absolute paths. Never expose all of node_modules or the project root.

Use React.createElement with a short local alias h and ReactDOM.createRoot. Example for a first component in work.js after the scripts load and the root element exists

```js
const h = React.createElement

function PhotoCard({ photo }) {
  return h('a', { href: '/work?id=' + photo._id },
    h('img', { src: '/assets/photos/' + photo.filename, alt: photo.alt }),
    h('span', null, photo.title)
  )
}
```

## Database

Default local URI is mongodb://127.0.0.1:27017. Use database portfolioDB and collection photos. Read MONGODB_URI from the server environment when configured. Let MongoDB create _id. Return it to the browser as a hex string. Example input for a future owner-supplied file

```json
{
  "title": "Last light",
  "filename": "last-light.jpg",
  "alt": "A cyclist crossing a bridge in evening light",
  "category": "Street",
  "caption": "The last rider before dusk.",
  "order": 1
}
```

Require trimmed title, alt and category strings up to 80, 200 and 40 characters respectively. Caption may be empty and has a 500-character maximum. Order must be a nonnegative integer. Require a plain filename matching ^[A-Za-z0-9_-]+[.](jpg|jpeg|png|webp)$ and membership in the regular files returned by fs.readdir with file types. Reject unknown fields including _id. Use the same validation for POST and full-form PUT.

## HTTP contract

| Method and path | Success | Scope |
|---|---|---|
| GET /api/photos | 200 array sorted by order then _id ascending, empty array allowed | Both modes |
| GET /api/photos/:id | 200 photo object | Both modes |
| GET /api/files | 200 array of allowed local filenames | Editor only |
| POST /api/photos | 201 created photo with _id | Editor only |
| PUT /api/photos/:id | 200 updated photo after $set | Editor only |
| DELETE /api/photos/:id | 204 with empty body | Editor only |

Use express.json with a small size limit. Reject malformed IDs unless they contain exactly 24 hex digits, then construct ObjectId. Return 400 for invalid input, 404 for missing records and 500 for unexpected failures with a safe JSON error message. Check matchedCount for PUT so unchanged edits still succeed. Check deletedCount for DELETE. Skip JSON parsing for 204. Check response.ok before rendering results.

Home uses the first three sorted photos. Gallery reads the list unless the URL contains an id, in which case it fetches one photo and offers a link back to /work. Use an effect with cleanup for the clock and show a retry action on data errors.

## Operating modes

Default to read-only. Only a deliberate local command with EDIT_MODE=1 and no production flag enables /manage, its script, the file list and mutation handlers. Bind this mode exclusively to 127.0.0.1 and never forward or publish its port. Require same-origin requests for writes, check the Origin against the known local address and port, and accept only JSON bodies for POST and PUT. Reject missing or foreign origins. No permissive cross-origin headers. This is a local teaching tool with no user authentication. In production never register editor routes. Serve the public site on the configured PORT. A hidden link alone provides no protection.
