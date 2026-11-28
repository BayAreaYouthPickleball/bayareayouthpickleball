# Bay Area Youth Pickleball website

Four static pages for GitHub Pages. No build, dependencies, or external scripts.

## Publish
Unzip the download. Upload the **contents** of the folder to the root of the existing repository (replace index.html), including assets/. Keep the existing CNAME file and all domain settings. Commit to the main branch. GitHub Pages automatically redeploys.

## Edit
- `index.html`: replace the mission paragraph and remove its placeholder label.
- `data.js`: add and edit events and programs. All dates use YYYY-MM-DD. The upcoming and past pages classify by today's Pacific date and order nearest first. Set `featured: true` for an event to show it on the homepage while upcoming. If it has passed, it automatically drops out of the homepage and shows on Past Events; add winners and photos there when available.
- Sample items use `sample: true`; remove those entries before the public launch. All program listings and sample event details are invented. The SVGs are explicitly labeled illustration placeholders, not actual event photos. Replace with photos for which you have permission to publish (including appropriate permissions for youth participants). Photo paths are relative to the website root.
- `styles.css`: shared design, layout, responsive styles.
- `site.js`: rendering logic for all event cards and program cards. Native HTML details/summary controls provide expandable cards.

The Drop Shot tournament information is based on the official CourtCut listings reviewed November 28, 2026. The 3.8+/4.2+ rating discrepancy and user-supplied six-team prize threshold are clearly explained. No registration fee or time invented.

## Local preview
Open index.html in your browser; all four pages work with relative URLs and plain JavaScript. No local server is necessary.
