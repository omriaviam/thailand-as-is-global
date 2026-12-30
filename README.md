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
| `src/<guide>/photos.json` | Size, alt text and credit of every photo. Generated together with the photos |
| `src/ui.mjs` | Shared parts: header, footer, photo, buttons, author card, photo credits |
| `assets/system.css` | Design tokens, shared parts, then one block per layout |
| `assets/site.js` | Countdown, video playback, closing the menu |

Booking and map links come from `nyeLinks` in `src/<guide>/hebrew/data.js`, a copy of the Hebrew guide's data. When the Hebrew guide changes, copy `data.js` and `mistakes.js` again and rebuild.

## Design

- Colours: river jade `--ink`, white, and one tint per page (`data-tint`: lotus, marigold, celadon, mist). The tint is used for the page band, buttons and footer.
- Type: Prompt by Cadson Demak, a Thai foundry, so Latin and Thai names share one family. The script face is only for "as is", the greeting, "Where next?" and "Happy New Year".
- Layouts: photo essay (fireworks), squares (city), timetable (cruises), floors (rooftops), line-up (parties), menu (dinner), hours (before midnight), numbered lessons (mistakes).
- Photos: one ratio per row or list. A venue without an honest photo stays text only.

## Changing things

- Price, time or status: update `hebrew/data.js` and `content.mjs`, build, check.
- Page colour: change `tint` on the page in `content.mjs`.
- Photo: add it to `P` in `build_en.py` (outside this repository, in `research/nye-2027/images/`), run it, use the key in `content.mjs`.
- New guide: add `src/<guide>/` with the same three files, reuse a layout or write a new one with its own CSS block, and add the guide to the last line of `build.mjs`.
