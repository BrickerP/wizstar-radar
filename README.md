# Wizstar Radar — public overview

Source for the public English overview page at **https://brickerp.github.io/wizstar-radar/**.

This small static site exists so people can understand Wizstar Radar in one place without reading the whole repository first. It is plain HTML and CSS, with no scripts, analytics, or build step.

- Product source, full README, and license: [BrickerP/commercial-grab](https://github.com/BrickerP/commercial-grab)
- Overview copy is based on the English README in that repository (Apache-2.0).
- The social card uses the project hero artwork from the same repository.

## Local preview

Open `index.html`, or run `python3 -m http.server 8765 --directory site` and visit `http://127.0.0.1:8765/`.

## Publishing

The `site/` directory is served by GitHub Pages from the `main` branch root (`.nojekyll` disables Jekyll processing).
