# Syllabus boundaries

Treat the supplied experiments as the allowed scope. The portfolio adapts the student management exercise to photographs. It does not need a parallel student database or every standalone lab.

| Syllabus topic | Permitted portfolio use |
|---|---|
| Node.js and fs | Read fixed HTML files and list local photos. |
| HTTP and Express | Serve pages and assets, handle methods, headers and status codes. |
| MongoDB CRUD | Use find, insertOne, updateOne with $set, and deleteOne on photo records. |
| React management application | Render tiles, a gallery and local editing forms using basic components, props, state and effects. |
| GitHub | Prepare a clean folder, README and .gitignore. |
| Docker and Render | Optional packaging and hosting only when requested. |

## Dependency allowlist

Use Node.js, Express, MongoDB and React. The only direct npm dependencies are express, mongodb (the official Node driver), react and react-dom (React's browser renderer). Use matching React 18.3.1 packages with local UMD files. Use Node's built-in fs and ordinary JavaScript. HTML, plain CSS, browser fetch, timers, forms and links are the basic page and REST mechanisms. Use process.env for configuration.

No additional direct dependencies, build tools or external services. Exclude Vite, JSX compilation, Babel, TypeScript, Next.js, React Router, Tailwind, Bootstrap, Axios, Mongoose, cors, dotenv, multer, icon packs, hosted fonts and animation libraries. No CDN. Do not work around the list by pasting third-party libraries.

The standalone Hello World server, event-loop demonstration, custom events, GraphQL and studentDB exercises are syllabus topics but unnecessary for this REST application. Do not add them as dummy features. If a separate lab is later requested, keep it apart from this website.

## Code and data

- Use CommonJS on the server and simple browser scripts. Prefer named functions, early returns and explicit variable names. Split long components by visible responsibility.
- Never pass a request body directly into MongoDB. Accept only the specified fields and types. Never build file paths from unchecked input.
- Keep secrets and private photos out of public folders, logs, commits and documentation. Everything served from the photos folder is public.
- If a desired feature needs a new package, simplify it within the syllabus and record the tradeoff in decisions.md.

## Maintenance and testing

Use localStorage for the single theme preference, CSS for both backgrounds and ordinary browser events for resizing and navigation. Keep controls usable when content grows by paging records and captions. Never hide a whole page to conceal overflow.

Run test.js with Node. Its small in-memory substitute exercises the existing handlers without touching MongoDB. External browser checks are development evidence only. Do not add their tools to the application dependencies.

Keep only reviewed image paths in the Git allowlist. Backups, local font files and new photo names remain ignored. A Git ignore rule does not restrict Express access to public files.
