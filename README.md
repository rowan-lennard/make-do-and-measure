# Make Do & Measure

Free calculators for knitters and crocheters.

- `docs/` is the finished website: GitHub Pages publishes this folder.
- `src/tools.html` holds each tool's form and answer card. `src/build.py` puts one tool on each page, with the shared header, footer and feedback form.
- `docs/assets/site.css` is the look; `docs/assets/tools.js` holds the sums.

To rebuild the pages after a change: `python3 src/build.py`

## Search and Pinterest

- `src/guides.py` holds the short guide under each tool, and the words on each tool's Pinterest pin. Edit the words there, then rebuild.
- The build also writes `docs/sitemap.xml` and `docs/robots.txt` for Google, and adds share tags so links show a picture on Pinterest, Facebook and WhatsApp.
- Pin images (1000 × 1500) are in `docs/pins/`, share images (1200 × 630) in `docs/assets/share/`. To redraw them after changing the words: `node src/pins/make.js` (or `node src/pins/make.js crochet/row-counter` for just one), then `python3 src/build.py`.
- When Pinterest gives you a "claim your website" code, paste it into `PINTEREST_VERIFY` at the top of `src/build.py` and rebuild.
