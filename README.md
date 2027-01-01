# Vigneshwar Babu — Editorial portfolio

A lightweight responsive portfolio, based on the approved light editorial creative direction. It uses HTML, CSS, local SVG illustrations, and a small vanilla JavaScript file. No build pipeline, external scripts, external images, or paid assets are required.

## Preview locally

From the repository directory:

```sh
python -m http.server 8080
```

Open `http://localhost:8080`. For a quick preview, opening `index.html` directly also works.

## Updating it

- Text and public links are in `index.html`.
- Theme variables and component styles are in `style.css`; breakpoints live in `mediaqueries.css`.
- Project detail overlays are defined as a small object in `script.js`, making them straightforward to update.
- The concept illustrations are original SVG assets in `assets/`; replace them with client-approved screenshots when available.
- Existing portrait assets and original publicly hosted CV are retained. Review the CV before the final publication to confirm that its experience and contact details are current.
- The three selected project cards are openly marked as **concept previews**, not finished client cases. The public code section is grounded in public repositories.
- V.E.R.A. is a planned concept, not a released product.
- This draft does not publish private client data or claim unverified results.

The responsive navigation, dialog controls, keyboard focus, reduced-motion setting and download links can be tested by opening the local site. No backend or external AI API is connected.
