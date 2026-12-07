# Bao's Motion Kitchen — portfolio

A retro Christmas "menu" portfolio: a 3D menu book on the home page, one page per video type ("dish") with samples and breakdowns.

- `index.html` — the 3D menu book (stacked pages on mobile)
- `dish.html?d=<id>` — samples for one dish, with Watch / Breakdown buttons
- `js/data.js` — **all content**: prices, dishes, videos, breakdowns, reviews, contacts. Edit this file only.
- `css/style.css`, `js/common.js`, `js/menu.js`, `js/dish.js` — look & behaviour

Adding a video: in `js/data.js`, add `{ title, client, year, yt: "YouTubeId", vertical: true/false, breakdown: "YouTubeId or null" }` to a dish's `videos`.

Hosted on GitHub Pages (static, no build step).
