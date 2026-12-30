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
| `assets/site.js` | Countdown, next stop on the timeline, menus and page tools |

Booking and map links come from `nyeLinks` in `src/<guide>/hebrew/data.js`, a copy of the Hebrew guide's data. When the Hebrew guide changes, copy `data.js` and `mistakes.js` again and rebuild.

## Design

- Type: Bricolage Grotesque, Barlow Condensed, Caveat and Anuphan, served from `assets/fonts` with their Open Font Licences.
- Boats are drawn as inline SVG. Photos that don't show the named venue say so in the caption.
- Only displayed photos are kept in `guides/<guide>/img`. `check.mjs` reports unused ones.

## Changing things

- Price, time or status: update `hebrew/data.js` and `content.mjs`, build, check.
- Drawing: `art.mjs`. A new boat needs an entry there under its id.
- Photo: add it to `P` in `build_en.py` (outside this repository, in `research/nye-2027/images/`), run it, use the key in `content.mjs`.
- New guide: add `src/<guide>/` with the same three files, reuse a layout or write a new one with its own CSS block, and add the guide to the last line of `build.mjs`.
