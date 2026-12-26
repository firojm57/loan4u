# Loan4U

One-page site for Loan4U, the loan consultancy run by Naushad Shaikh. Plain HTML, CSS and JS with no build step, served by GitHub Pages.

## Edit

- Contact details, registration line and the experience start date: top of `script.js`. An empty value hides everything that uses it.
- Text: `index.html`. Colours and fonts: variables at the top of `styles.css`.
- Photo: `assets/naushad.webp` and `assets/naushad.jpg` (640x800).
- After changing CSS or JS, bump the `?v=` number on their links in `index.html` so browsers fetch the new file.
- Partner bank logos live in `assets/banks/` (see its README for source and licence).

## Run locally

`python3 -m http.server` and visit http://localhost:8000.

## Deploy

Every push to `main` updates https://firojm57.github.io/loan4u/.
