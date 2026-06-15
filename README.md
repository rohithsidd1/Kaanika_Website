# Kaanika — Landing Page

Curated hampers & bulk gifting. Static, build-free site (HTML + CSS + vanilla JS).

## Run it
Open `index.html` directly in a browser, or serve locally:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Brand
- **Maroon** `#761520` (primary) · **Cream** `#fef0ad` (secondary)
- Font: **Google Sans** (falls back to Inter on systems without it)
- Logo: `assets/logo.svg` is a placeholder approximation of the Kaanika knot.

## Swapping in your real assets
1. **Logo** — drop your transparent PNG/SVG into `assets/` and replace the inline
   `<svg>…</svg>` in the nav & footer of `index.html`, or point an `<img>` at it.
2. **Photos** — the hero photo + video cards look for:
   - `assets/hamper-1.jpg`
   - `assets/inside-box.jpg`
   Add those files and they appear automatically. Until then, branded gradient
   fallbacks render in their place, so nothing looks broken.

## Structure
```
index.html      markup
css/styles.css  design system + layout
js/main.js      sticky nav, mobile menu, scroll reveal
assets/         logo + images
```
