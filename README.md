# Logitech MX Master 3

[Open the interactive demo](https://serjay2424.github.io/MouseLogitec/) · [Explore the controls](https://serjay2424.github.io/MouseLogitec/#gallery) · [Try Flow](https://serjay2424.github.io/MouseLogitec/#flow)

![Graphite MX Master 3](hero.webp)

An independent product page in English, Ukrainian and Russian. Explore the mouse from three angles, try two finishes on different surfaces and compare the standard MX Master 3 with the 3S. The product renders illustrate the design and are not official product photography.

The Flow demo uses a virtual folder. Drag it between screens, tap a destination or use Tab and Enter. No local files are accessed.

## Development

Plain HTML, CSS and JavaScript. Download the full repository and open index.html with the adjacent assets, or run `python -m http.server 8000` in the repository root. No build step or dependencies.

The page remembers language preferences locally, respects reduced motion and supports keyboard navigation. GitHub Pages serves the root of main.

## Portfolio

1. [RecruitFlow](https://github.com/serjay2424/recruitflow) — recruiting CRM
2. [MX Master 3](https://serjay2424.github.io/MouseLogitec/) — interactive product page

## Share a localized demo

[English](https://serjay2424.github.io/MouseLogitec/?lang=en) · [Українська](https://serjay2424.github.io/MouseLogitec/?lang=uk) · [Русский](https://serjay2424.github.io/MouseLogitec/?lang=ru)

Append #gallery, #surface, #flow or #specs to open a section. Swipe horizontally in the gallery or use the view buttons.

## Browser checks

Install Python Playwright with `python -m pip install playwright`, then run `python -m playwright install chromium` and `python check_site.py`. Pass a site URL as the first argument to test a deployment. The checks cover four viewport widths, language selection, keyboard input, image decoding, gallery navigation, Flow and the specification panel.
