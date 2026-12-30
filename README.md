# Thailand As Is, global edition

Live site: https://omriaviam.github.io/thailand-as-is-global/

Static pages, no dependencies. The pages in `guides/` are generated: edit the source, then build.

```
node src/build.mjs     build every page
node src/check.mjs     compare every number with the Hebrew guide, check links, anchors and photos
```

## Files

| File | What it holds |
|---|---|
| `src/<guide>/content.mjs` | All the text of a guide. Item ids match the Hebrew guide, so prices, times and links can be compared |
| `src/<guide>/layouts.mjs` | One layout per page. Each page picks a different one |
| `src/<guide>/art.mjs` | Every drawing, as SVG |
| `src/<guide>/photos.json` | Size, alt text and credit of every photo. Generated together with the photos |
| `src/ui.mjs` | Shared parts: header, footer, photo, buttons, author card, photo credits |
| `assets/system.css` | Design tokens, shared parts, then one block per layout |
| `assets/site.js` | Countdown, next stop on the timeline, video playback, the lift |

Booking and map links come from `nyeLinks` in `src/<guide>/hebrew/data.js`, a copy of the Hebrew guide's data. When the Hebrew guide changes, copy `data.js` and `mistakes.js` again and rebuild.

## Design

- Every page sets its own colours on `body[data-page]` (`--bg`, `--fg`, `--accent`, `--sheet`). Shared parts pick them up.
- Type: Fahkwang for headings, times and prices, Anuphan for text. Both are Thai and Latin families by Cadson Demak, under the Open Font License.
- Pages: photo essay with an arrival board (fireworks), squares then temples (city), seating plans (cruises), a building with a lift (rooftops), poster wall (parties), plates from above (dinner), a sky that changes by the hour (before midnight), road signs (mistakes).
- Bars, rooftops, cruises and restaurants are drawn, not photographed. Party posters are drawn for this guide and aren't the organisers' artwork. Photos are used for public places, temples and events.
- Header on wide screens, bottom bar below 1240px. Home is the first button in both.

## Changing things

- Price, time or status: update `hebrew/data.js` and `content.mjs`, build, check.
- Page colour: change the page's line near the top of `system.css`.
- Drawing: `art.mjs`. A new bar, boat, restaurant or party needs an entry there under its id.
- Photo: add it to `P` in `build_en.py` (outside this repository, in `research/nye-2027/images/`), run it, use the key in `content.mjs`.
- New guide: add `src/<guide>/` with the same three files, reuse a layout or write a new one with its own CSS block, and add the guide to the last line of `build.mjs`.
