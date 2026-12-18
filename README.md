# Wizstar Radar — public overview

Source for the public English overview page at **https://brickerp.github.io/wizstar-radar/**.

This small static site exists so people can understand Wizstar Radar in one place without reading the whole repository first. It uses plain HTML and CSS with a tiny progressive-enhancement script for the sticky header and mobile menu. There are no third-party fonts, trackers, cookies, or build step.

- Product source, full README, and license: [BrickerP/commercial-grab](https://github.com/BrickerP/commercial-grab)
- Overview copy is based on the English README in that repository (Apache-2.0).
- The social card (`docs/assets/og-card.png`, rendered from `docs/assets/og-card.svg`) follows the warm-paper, evergreen, and lime “Daylight Radar” art direction.
- All product illustrations on the page are clearly labeled illustrative samples, not live customer data.

## Local preview

Open `index.html`, or run `python3 -m http.server 8765 --directory docs` and visit `http://127.0.0.1:8765/`.

## Publishing

The `docs/` directory is served by GitHub Pages from the `main` branch (`.nojekyll` disables Jekyll processing).
