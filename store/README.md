# Store art and text

What Plenipotentiaries's store pages use, on Wavedash and on itch.io. None of it is in the game's builds
(`tools/assemble.sh` copies only the game's own folders). Made by `tools/store-art.mjs` from the phone
screenshots `tools/playthrough.mjs` takes (390 × 844), composed in the game's own look and fonts; the
preview video by `tools/store/video.mjs` (Playwright; how to run it is at its top).

| File | Size | What it shows |
|---|---|---|
| `cover.png` | 1920 × 1080 | The title, the tagline, the hall and the map at Vienna, the hall at Lodi. |
| `itch-cover.png` | 630 × 500 | The same, smaller. |
| `itch-banner.png` | 1920 × 600 | The title over the two maps. `itch-banner-960.png` is 960 × 300. |
| `screenshot-1.png` | 1920 × 1080 | Secret instructions, the hall's agenda and step guide, the clause picker (Vienna). |
| `screenshot-2.png` | 1920 × 1080 | The map with the front and the occupations, a session's summary (Vienna, Lodi). |
| `screenshot-3.png` | 1920 × 1080 | Signatures and package deals. |
| `screenshot-4.png` | 1920 × 1080 | The post, a sealed letter, writing one. |
| `screenshot-5.png` | 1920 × 1080 | Six peace tables: the scenario list (Westphalia), Berlin's hall in German, Utrecht's map. |
| `screenshot-6.png` | 1920 × 1080 | Paris 1919: Wilson's instructions, the hall, the debrief (in Italian). |
| `screenshot-7.png` | 1920 × 1080 | A ball, the final plenary. |
| `screenshot-8.png` | 1920 × 1080 | Lodi 1454: instructions, the hall, a letter (in Italian). |
| `screenshot-9.png` | 1920 × 1080 | What really happened: every hand revealed, the treaty against history. |
| `screenshot-10.png` | 1920 × 1080 | Setup and presets, the title, a session's summary. |
| `preview.webm` | 1280 × 720, ~49 s, VP8 | A solo congress at Paris 1919 on a desktop (three columns), in English: the title's six congresses, Paris chosen, Wilson's secret instructions, the hall and its step guide, a package drafted in the clause picker, a sealed letter from another delegation, the signatures with Sign and Reject, the session's summary, then (the other sessions played off camera) the debrief. A ring on each tap; no sound. |
| `listing.md` | | The store text in Italian and English, credits, classification. |

## Where each goes

**Wavedash** (Developer Portal): cover `cover.png`; the ten screenshots in order; the trailer
`preview.webm`; description, genre
and tags from `listing.md`. The game id goes in `wavedash.toml` (empty now) or the repository variable
`WAVEDASH_GAME_ID_PLENIPOTENTIARIES`.

**itch.io** (Edit game): cover `itch-cover.png`; banner `itch-banner.png`; the screenshots; the long
description and credits; the HTML5 build pushed by `tools/itch.sh` (`sirmmo/plenipotentiaries:html5`),
played in the browser, portrait viewport 430 × 900, fullscreen button, mobile friendly.
