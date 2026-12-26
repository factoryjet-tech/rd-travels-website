# RDB Travels website

This folder is the static site root. The production branch at the start of the redesign was `main` at `674b050`. The instructions in the repository root refer to the original design export.

## Build and check

Run from `project/ui_kits/website` with Node and npm. On Bhavesh's Mac, use the shared guard for each command.

```sh
python3 ~/.codex/bin/run-memory-bounded.py --wait -- npm ci
python3 ~/.codex/bin/run-memory-bounded.py --wait -- npm run build
python3 ~/.codex/bin/run-memory-bounded.py --wait -- node verify.mjs
```

The build produces all 17 sitemap HTML files and `dist/bundle.js`. Commit these outputs with the matching source. React renders the initial HTML at build time. Home, About and Contact hydrate in the browser. The 14 trip pages use the smaller navigation script. Page metadata lives in `src/App.jsx` and `src/render.jsx`. The homepage FAQ and its structured data use `HOME_FAQ_DATA` from `src/home-faq.js`.

Edit the six service pages in `src/services.js` and eight destination pages in `src/route-guides.js`. Their copy, metadata and FAQ data feed `src/TripPage.jsx` and `src/render.jsx`. Vehicle names and route summaries live in `src/catalog.js`. The verifier checks heading order, social metadata and FAQ parity. The two legacy service addresses under `routes/` redirect to their canonical pages via `_redirects`.

Use a static server that resolves extensionless paths to HTML. `npm run dev` watches the JS and JSX files. Rebuild in production mode before release. The supplied offline review folder has relative URLs and noindex metadata. Never deploy the review folder.

## Site files

- `journey.css` contains the shared responsive styles. `styles.css` supplies the base components and colour tokens. Keep these tokens aligned with `../../colors_and_type.css`.
- `motion.js` uses timing helpers from the local explainer-video archive. License in `src/explainer-video.LICENSE.txt`. The local Switzer variable font and license are under `public/fonts/`.
- `src/Destination.jsx` controls the homepage route picker. The two image sizes live in `public/images/journeys/` and its `small/` folder. Use `public/images/cities/` for route views and `public/images/vehicles/` for vehicle classes and service scenes. See [image provenance and checks](../../../review/PHOTOGRAPHY.md).
- `navigation.js` handles the standalone HTML menus and Rajasthan city selection. React navigation and the quote dialog live in `Chrome.jsx`.
- Both forms open a WhatsApp draft. They store no lead in a database. A visitor must send the draft to contact dispatch.
- `verify.mjs` checks the expected 17 pages, link destinations, local src and srcset files, metadata and 141 question-answer pairs. Update the counts only after checking an intentional content change.

Use the corporate page for monthly, vendor and hotel enquiries. Keep the public anchors `#monthly`, `#hotel-transfers` and `#vendors` aligned with the homepage. The hotel and monthly actions open separate editable WhatsApp drafts.
