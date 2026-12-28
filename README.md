# Bao's Motion Kitchen — portfolio

A retro seasonal "menu" portfolio: a 3D menu book on the home page, one page per video type ("dish") with samples and breakdowns.

- `index.html` — the 3D menu book (stacked pages on mobile)
- `dish.html?d=<id>` — samples for one dish, with Watch / Breakdown buttons
- `library.html` — favourite pieces hung on strings (edit `library` in `js/data.js`)
- Language: EN / VI toggle in the top bar; text in `js/data.js` can be `{ en: "…", vi: "…" }`, UI strings live in `js/i18n.js`
- Tool logos: drop official logo files into `assets/logos/` and set `logo:` on the tool tiles in `js/data.js`
- `js/data.js` — **all content**: dishes, videos, breakdowns, reviews, contacts. Edit this file only.
- `css/style.css`, `js/common.js`, `js/menu.js`, `js/dish.js` — look & behaviour

Adding a video: in `js/data.js`, add `{ title, client, year, yt: "YouTubeId", vertical: true/false, breakdown: "YouTubeId or null" }` to a dish's `videos`.
A `breakdown` (and `showreel`) can also be a file on the site: `{ mp4: "assets/video/name.mp4", poster: "assets/video/name.jpg" }`.

Hosted on GitHub Pages (static, no build step).

## Seasonal themes
Set `DEFAULT` in `js/theme.js` to `"newyear"` or `"christmas"`. Preview one with `?theme=christmas`.
Scene: `js/decor-newyear.js` + `css/theme-newyear.css`; colours: `css/theme-newyear-tokens.css`. The original Christmas site is also kept on the branch `concept/christmas-2026`.
