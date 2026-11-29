# Bay Area Youth Pickleball website

Four static pages for GitHub Pages. No build, dependencies, or external scripts.

## Publish
Unzip the download. Upload the **contents** of the folder to the root of the existing repository (replace index.html), including any assets/. Keep the existing CNAME file and all domain settings. Commit to the main branch. GitHub Pages automatically redeploys.

## Edit
- `index.html`: homepage and mission. The banner's court illustration uses a 44-by-20-foot court, 7-foot non-volley zones, and centerlines confined to the service areas.
- `data.js`: add and edit real events and programs. All dates use YYYY-MM-DD. The upcoming and past pages classify by today's Pacific date and order nearest first. Events remain upcoming throughout their listed date and move to Past Events the following day. Set `featured: true` for an event to show it on the homepage while upcoming. After it has passed, it automatically drops out of the homepage; add real winners and photos when available.
- Past Events is disabled in the navigation while there are no completed events. It enables automatically when an event moves into the past. The date is checked on page load, every minute while open, and when returning to the page. No new deployment is required for this transition. With the current listing, the junior event moves to Past Events on January 24, 2027, Pacific time.
- Youth Programs shows an empty state until real programs are added. Event winners and photographs appear only when supplied. Store photographs in `assets/` and use paths relative to the website root.
- `styles.css`: shared design, layout, responsive styles.
- `site.js`: rendering logic for all event cards and program cards. Native HTML details/summary controls provide expandable cards.

The Drop Shot tournament information is based on the official CourtCut listings reviewed November 28, 2026. The 3.8+/4.2+ rating discrepancy and user-supplied six-team prize threshold are clearly explained. No registration fee or time invented.

## Local preview
Open index.html in your browser; all four pages work with relative URLs and plain JavaScript. No local server is necessary.
