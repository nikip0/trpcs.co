# Tropics — trpcs.co

Static storefront for Tropics (surf goods, est. 2024). No build step is needed to serve it: everything in `site/` is the live site.

- **Products, prices, checkout link, newsletter endpoint, contact email:** `site/assets/js/data.js`
- **Page layout (header, footer, page copy):** `build.py`, then run `python3 build.py` to regenerate the HTML in `site/`
- **Product artwork:** drawn in `site/assets/js/garments.js` until real photos replace it
- **Footage:** `site/assets/video/` (licensed via Pexels, graded and grained)

## Preview locally

    python3 -m http.server 4173 --directory site

## Publish

The live site is the `gh-pages` branch, which holds the contents of `site/`:

    git add -A && git commit -m "Update site"
    git push origin main
    git push --force origin "$(git subtree split --prefix site main)":gh-pages
