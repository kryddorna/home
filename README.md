# Kryddorna — static website

Plain HTML, CSS and JavaScript. No install, no build step.

## Files
- `index.html` — the page
- `styles.css` — all styling and animations
- `app.js` — spice sprinkles, the Masala Boss cook and her tips, and the reviews form
- `dishes/` — vector illustrations of every dish
- `type/` — fonts
- `mark.svg`, `favicon.svg`, `apple-touch-icon.png` — logo and icons

## View it on your computer
Double-click `index.html`, or for the most accurate preview run a tiny local server in this folder:

    python -m http.server 8000

then open http://localhost:8000

## Publish on GitHub Pages
1. Create a new repository on GitHub (for example `kryddorna`).
2. Upload everything in this folder to the repository root (Add file → Upload files), then Commit.
3. Go to Settings → Pages → "Deploy from a branch", choose `main` and `/ (root)`, Save.
4. After a minute the site is live at `https://<your-username>.github.io/kryddorna/`.

## Editing
- Prices and dish names: search for the dish in `index.html`.
- Cook tips: edit the `tips` list near the top of `app.js` (each tip has Urdu `ur` and English `en` text).
- Reviews are stored in each visitor's own browser (localStorage), because GitHub Pages has no server or database.
