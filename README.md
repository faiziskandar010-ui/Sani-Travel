# Sani Travel website, v2 (3D globe)

White, black and red redesign with an interactive 3D globe (Three.js + GSAP, loaded from cdnjs).

## Files
- `index.html`: page structure (logo embedded)
- `style.css`: styling
- `land.js`: world outline used to paint the Earth texture
- `app.js`: globe, search, flight routes, packages, English/Malay toggle, WhatsApp enquiry
- `assets/logo.png`: logo copy
- `assets/places/`: optional destination photos (e.g. `paris.jpg`, `kuala-lumpur.jpg`)

## Run / host
Open `index.html` in a browser (needs internet for the 3D libraries and fonts), or push to GitHub Pages.

## Placeholders to replace
- WhatsApp number: `WA` at the top of `app.js`
- Packages, prices, destinations and coordinates: `P` and `C` near the top of `app.js`
- Email, address, footer: `index.html`

## Not built yet
Stage 2 (scroll-driven 3D Sani Express coach) and stage 3 (featured destinations, final footer) are still to do. The coach needs a real GLB model of the bus.
