# Bay Area Youth Pickleball website

Four static pages for GitHub Pages. No build, dependencies, or external scripts.

## Publish
Unzip the download. Upload the **contents** of the folder to the root of the existing repository (replace index.html), including any assets/. Keep the existing CNAME file and all domain settings. Commit to the main branch. GitHub Pages automatically redeploys.

## Edit
- `index.html`: homepage and mission. The banner uses the supplied group photograph from `assets/youth-pickleball-group.png`. The image remains uncropped beside the mission on wider screens and stacks beneath it on smaller screens.
- `data.js`: add and edit real events and programs. All dates use YYYY-MM-DD. The upcoming and past pages classify by today's Pacific date and order nearest first. Set `endDate` for a multi-day event. Events remain upcoming throughout their final date and move to Past Events the following day. Set `featured: true` for an event to show it on the homepage while upcoming. Add `featuredFrom: 'YYYY-MM-DD'` to start featuring it on a later date (the PPA Sacramento Open uses this to take over the homepage on February 16, 2027, the day after the NJP Bay Area Regional ends). After it has passed, it automatically drops out of the homepage; add real winners and photos when available.
- Past Events is disabled in the navigation while there are no completed events. It enables automatically when an event moves into the past. The date is checked on page load, every minute while open, and when returning to the page. No new deployment is required for this transition. With the current listing, the junior event moves to Past Events on January 24, 2027, Pacific time.
- Youth Programs includes The HUB Elite Junior Academy and Body Kinetics Youth Pickleball. If all programs are removed, the page shows an empty state. Event winners and photographs appear only when supplied. Store photographs in `assets/` and use paths relative to the website root.
- `styles.css`: shared design, layout, responsive styles.
- `site.js`: rendering logic for all event cards and program cards. Native HTML details/summary controls provide expandable cards.

The Drop Shot tournament information is based on the official CourtCut listings reviewed November 28, 2026. The 3.8+/4.2+ rating discrepancy and user-supplied six-team prize threshold are clearly explained. No registration fee or time invented.

The Sacramento Open dates and junior selection details come from the official PPA Tour event page and its linked tournament registration page. The listing covers April 5–11, 2027, and moves to Past Events on April 12. Confirm the division schedule through registration.

The NJP Bay Area Regional details come from the official National Junior Pickleball event page, reviewed December 24, 2026. The listing covers February 12–15, 2027, and moves to Past Events on February 16.

HUB details come from its Silicon Valley academy page. Body Kinetics details come from its pickleball page and embedded Youth Pickleball CourtReserve calendar. Program fees and schedules can change; source links and review dates are included on the cards.

## Local preview
Open index.html in your browser; all four pages work with relative URLs and plain JavaScript. No local server is necessary.
