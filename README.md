# Sani Travel website (draft)

Static draft website for Sani Travel Sdn Bhd, a subsidiary of Sani Express. Plain HTML, CSS and JavaScript, with no build step.

## Files
- `index.html`: page structure and the world map outline
- `style.css`: all styling
- `app.js`: destination search, map zoom and routes, hover cards, WhatsApp enquiry
- `assets/logo.png`: company logo

## Run locally
Open `index.html` in a browser.

## Host free on GitHub Pages
1. Push these files to a GitHub repository.
2. Repository Settings > Pages > Deploy from a branch > `main` / root.
3. The site appears at `https://<username>.github.io/<repo>/`.

## Placeholders to replace
- Packages, destinations and prices: the `P` list near the top of `app.js` (places and coordinates are in the `C` object).
- WhatsApp number: search for `60000000000` in `app.js`.
- Email, address and footer text: `index.html`.
- Hover card photos: put your own photo at `assets/places/<place>.jpg` (lowercase, spaces become dashes, e.g. `assets/places/kuala-lumpur.jpg`) and it is used first. Otherwise the landmark photo is fetched live from Wikipedia (needs internet). If neither works, a small illustration shows.
