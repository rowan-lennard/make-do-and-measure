# Make Do & Measure

Free calculators for knitters and crocheters.

- `docs/` is the finished website: GitHub Pages publishes this folder.
- `src/tools.html` holds each tool's form and answer card. `src/build.py` puts one tool on each page, with the shared header, footer and feedback form.
- `docs/assets/site.css` is the look; `docs/assets/tools.js` holds the sums.

To rebuild the pages after a change: `python3 src/build.py`
