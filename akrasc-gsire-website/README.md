# AKRASC 4.0 & GSIRE 2.0 Website

A responsive, static multi-page event website for IEEE RAS Kerala Chapter.

## Run locally
Open `index.html` in a browser, or run a local static server from this directory:
`python -m http.server 8000`

Then visit `http://localhost:8000`.

## Deploy
Upload the contents of this folder to Netlify, Vercel (static deployment), GitHub Pages, or any static hosting provider.

## Pages
- `/` — AKRASC 4.0 main landing page
- `/gsire/` — GSIRE 2.0 dedicated page

## Editable content
Event details are currently in `index.html` and `gsire/index.html`.
Countdown target timestamps are stored in each page's `data-countdown` attribute.
Shared styling is in `styles.css`; shared interactions are in `script.js`.

## Notes before publishing
- Replace the typographic RAS monogram with approved official IEEE / IEEE RAS / IEEE RAS Kerala Chapter logo files when supplied.
- Add verified social media profile URLs and official contact details.
- Add official registration links, programme schedule, speakers and confirmed GSIRE presentation details when available.
- Confirm the venue postal address and map pin with the organising team before public launch.
- Google Fonts and the Google Maps embed require an internet connection.
