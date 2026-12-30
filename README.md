# Thailand As Is, global edition

Live site: https://omriaviam.github.io/thailand-as-is-global/

Static pages in English, no dependencies. Everything in `guides/` is generated: edit the source, then build. The look and the reasons behind it are in [DESIGN.md](DESIGN.md).

```
node src/build.mjs     build every page
node src/check.mjs     compare every number with the reviewed facts, check links, anchors and photos
```

## Files

| File | What it holds |
|---|---|
| `src/<guide>/content.mjs` | All the text of a guide |
| `src/<guide>/facts.json` | The reviewed numbers of each entry: prices, times, floors, ages. The check fails when the text holds a number that is not here |
| `src/<guide>/links.json` | Booking and map links, by entry id |
| `src/<guide>/layouts.mjs` | One layout per page |
| `src/<guide>/photos.json` | Size, alt text and credit of every photo. Generated together with the photos |
| `src/ui.mjs` | Shared parts: header, footer, photo, buttons, author, next page, photo credits |
| `assets/system.css` | Design tokens, shared parts, then one block per layout |
| `assets/site.js` | Countdown, evening clock, floor and hour markers, returning header, menu |

## Changing things

- Price, time or status: check it at the source, change it in `content.mjs` and `facts.json`, build, check.
- Photo: add it to `P` in `build_en.py` (outside this repository, in `research/nye-2027/images/`), run it, use the key in `content.mjs`. Only photos with clear usage rights.
- Update date: `updated` and `updatedText` in `content.mjs`.
- New guide: add `src/<guide>/` with the same files, reuse a layout or write a new one with its own CSS block, and add the guide to the last line of `build.mjs`.
