# Thailand As Is: design system

For every guide on the global site. Shared code lives in `src/ui.mjs`, `assets/system.css` and `assets/site.js`. A guide brings its own `content.mjs`, `layouts.mjs` and `photos.json`.

## Idea

**Every page has its own light.** A guide follows real hours in a real place, so each category takes the light of the moment it describes: noon parades are marigold, street parties are dusk pink, fireworks and clubs are full night. The photo sets the mood, the type gives it a voice, everything else stays quiet.

The benchmark is Polkadot Passport: a personal voice, pastel against navy, generous white space, big photos, a clear next step. We share the warmth and the clarity. We don't share its circles, its script logo or its overlapping cards.

## Voice

Omri telling a friend how the night works. First person where it happened to them. Short sentences, exact times, no hype. British spelling. Say what is not known. Names of places keep their Thai script, because a driver can read it.

## Type

| Role | Face | Use |
|---|---|---|
| Display | **Chonburi** 400 | Headings, hours, floors, prices. Drawn in Bangkok and named after a Thai province, with matching Thai letters. One weight, never faked bold or italic |
| Text | **Prompt** 400, 600 | Body, labels, buttons, navigation. Also Thai |
| Hand | **Charm** 700 | Only "as is" in the name and Omri's greeting |

All three are open fonts by Cadson Demak, served from `assets/fonts`.

Scale: hero `clamp(2.6rem, 6.5vw, 6.1rem)`, page title `clamp(2.4rem, 5.6vw, 5rem)`, section `clamp(2rem, 3.8vw, 3.4rem)`, item `clamp(1.6rem, 2.4vw, 2.2rem)`, lead 1.3rem, body 1.0625rem on phones and 1.125rem from 900px, small 0.9375rem. Body line height 1.65, display 1.04 to 1.15. Reading column at most 62 characters. Sentence case everywhere. Numbers in tables are tabular.

## Colour

| Name | Hex | Use |
|---|---|---|
| Night | `#0b2126` | Dark pages, footer |
| Ink | `#17383a` | Text and buttons on light |
| Paper | `#ffffff` | Base |
| Marigold | `#ffc340` | Button on night, midnight, daytime pages |
| Lotus | `#f4c2cc` | Street parties, night accents |
| Celadon | `#c3dfd2` | Advice, river |
| Mist | `#edf3f2` | Quiet panels |

One accent colour per page, used flat and in large areas. No gradients except a plain scrim where text sits on a photo. No shadows, no glow, no coloured rule on the side of a card.

## Space and grid

Twelve columns, page width 1280px, gutter `clamp(20px, 4vw, 48px)`. Section space `clamp(72px, 10vw, 150px)`. Space before a heading is at least double the space after it. Text aligns left. Only the dinner menu is centred, because menus are.

## Photos

1. Our own footage first, then openly licensed photos of the exact venue. No photo at all is better than a photo of somewhere else.
2. Never enlarge past the original. Full-bleed needs 1900px, a feature photo 1200px, a half column 900px.
3. Square corners. Photos run to the edge of the screen or the edge of the grid.
4. Crop for the subject, separately for phones when the subject is lost. Corrections are limited to exposure, white balance and light sharpening. Nothing is added or removed.
5. Every licensed photo keeps its credit, licence and source link at the foot of the page that uses it.

## One layout per subject

| Page | Light | Layout |
|---|---|---|
| Guide home | Night into day | Full-screen fireworks, uneven photo wall of categories, evening clock with a photo that changes by the hour |
| Fireworks | Full night | Photo essay with a compare-at-a-glance table that doubles as the page menu |
| In the city | Dusk pink | Staggered pairs of squares |
| River cruises | River at night | Chart of who is on the water at midnight, then the boats |
| Rooftops | Night over mist | Lift panel that lights up as you move down the building |
| Parties | Club | Festival poster made of names, then doors by hour |
| Dinner | Candlelight | Centred menu beside a laid table that stays in view |
| Before midnight | Noon | One big hour and one big photo at a time |
| Mistakes | Morning after | What goes wrong beside what to do |

A new guide picks the layouts that match its subject and may add one. Don't put two pages on the same layout.

## Components

- **Header**: name on the left, categories on the right. It lies over the photo on dark pages, scrolls away, and comes back when the reader scrolls up. On phones it opens into a full sheet with a small photo for each category.
- **Button**: solid, 48px high, 4px corners. One per item, for the booking. Everything else is an underlined link.
- **Facts**: label above value, no boxes.
- **Tip**: Omri's practical line. Set in 600 weight, no label and no box.
- **Next page**: one suggestion with a reason, in a large photo, then the other categories as plain links.
- **Credits**: closed by default.

## Motion

Motion explains a change of place or time. Links, menus and buttons 160ms, header 220ms, photo change in the clock 500ms, all `cubic-bezier(.23, 1, .32, 1)`. A category photo carries over into the page it opens (cross-document view transition). No entrance animation on scroll. With reduced motion everything switches at once and the clip stays a photo.

## Phones and small screens

Breakpoints: 640, 900, 1180. Nothing scrolls sideways except the lift panel. Touch targets at least 44px. Tables become stacked rows and keep their labels. Photos go edge to edge.

## Floor

Text contrast at least 4.5:1, visible focus, one h1, headings in order, `lang="th"` on Thai, width and height on every image, only the opening photo loads eagerly, and every page readable without JavaScript.
