# Assets and sources

## Current design (blush, wine & gold)

No raster artwork is used. The book cover, monogram, hero arch with branch shadows, event illustrations, reception rings, scroll rods, tassel, route map and falling petals are all drawn in code (SVG and canvas in `renderer.js`) with fixed random seeds, so they look the same on every load.

## Fonts (all local, all SIL Open Font License; licence files sit beside them)

- **Playfair Display** (`PlayfairDisplay.ttf`, `PlayfairDisplay-Italic.ttf`): names, headings, dates.
- **Montserrat** (`Montserrat.ttf`): small capitals, labels, body text and buttons.
- **Noto Naskh Arabic** (`Urdu.ttf`): Urdu text and the Bismillah.

Downloaded from the official Google Fonts repository (`ofl/playfairdisplay`, `ofl/montserrat`). The three Latin fonts are subset to Latin, Latin-1 and Latin Extended-A plus common punctuation (variable weight axis kept) to keep the single-file card small.

## Audio

`assets/music.mp3` is "Sajan Sajan x Batman" (Sujal Jaiswar, Anshul, Manoj), supplied by the client, cut from 1:02 to 2:05 (63 s) with a short fade-in and fade-out and loudness set for phone speakers. It loops. It is a commercial recording: the family is responsible for having the right to use it on the site. The earlier original instrumental is in the git history.
