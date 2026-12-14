# Chess cards

Every world chess champion on a card: the flag they won the title for, their peak
rating and each world championship they won, with the year and the rival.

Built on the same base as [f1](https://github.com/lexcast/f1) and
[football](https://github.com/lexcast/football).

**NOTE: I DO NOT OWN ANY IMAGE ON THIS REPOSITORY**
Authors and licenses of the freely licensed images are in [CREDITS.md](public/images/champions/CREDITS.md).

## Stack

React 19, Vite, Tailwind CSS 4, Vitest + Testing Library. Requires Node 22+.
Fonts (Barlow, Barlow Condensed) are bundled through Fontsource.

## Scripts

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Dev server at http://localhost:5173/chess/      |
| `npm run build`   | Production build into `dist/`                   |
| `npm run preview` | Serve the production build                      |
| `npm test`        | Tests in watch mode (`npm run test:run` once)   |
| `npm run lint`    | ESLint                                          |
| `npm run format`  | Prettier                                        |
| `npm run images`  | List the photos and signatures that are missing |
| `npm run cutout`  | Cut out new photos and signatures               |

## The card

- **Pattern:** diagonal bands in the colors of the champion's flag (`src/data/countries.json`),
  a chessboard in the bottom-left corner and a gold frame around the photo. Each champion gets
  its own variation of the pattern, always the same one.
- **Flag:** the country they won the title for, drawn in SVG (`src/components/Flag.jsx`):
  the Soviet Union for Botvinnik to Kasparov, the German Empire for Lasker, the United States
  for Steinitz (he asked for the US flag beside him in the 1886 match), France for Alekhine.
- **Crown and number:** lineal champions, from Steinitz (#1) to Sindarov (#19). The FIDE-only
  champions of the 1993–2006 split carry a FIDE badge instead.
- **GM:** only for players who held the FIDE Grandmaster title, which was created in 1950.
  Steinitz, Lasker, Capablanca and Alekhine never had it.
- **ELO:** peak official FIDE rating. FIDE's rating list started in 1971, so Steinitz, Lasker,
  Capablanca, Alekhine and Euwe show `PRE-ELO`. Botvinnik, Smyslov, Petrosian and Spassky show
  their best figure from the early 1970s lists, which came after their best years.
- **Titles:** one line per world championship won, defences included. `=` marks a drawn match
  where the champion kept the title (1910, 1951, 1954, 2004), `(ff)` Karpov's 1975 title by
  Fischer's forfeit, and `FIDE`, `PCA` or `CL` (Classical) the titles of the 1993–2006 split.
  Each line ends with the venue (`venue` in the data; `place` keeps the full list of cities).
  Hover a line for the rival's full name and every city.
- **Quote:** one short line by the champion under the crown (`quote.text`), with where it comes
  from in `quote.source` (shown on hover). Most come from books, magazines and interviews; a
  few are only widely attributed or uncited on Wikiquote (Tal, Euwe, Carlsen, Karpov), and the
  source says so.
- **Signature:** `signature.webp` when it exists; until then the name in a script font marks
  the spot.
- **Back:** country, crown and place in the line ("13th World Champion" or "FIDE World
  Champion"), name, and four figures: titles, the years of the first and last title, peak Elo
  and how many different rivals they beat in a title match (drawn defences, tournaments and
  forfeits don't count). The squares at the bottom are every champion of the same line, this
  one in gold.

### The 1993–2006 split

The lineal title runs Kasparov (PCA) → Kramnik (Classical) → reunified in 2006. Karpov's and
Anand's FIDE titles appear on their own cards marked `FIDE`. Khalifman, Ponomariov,
Kasimdzhanov and Topalov, who only held FIDE's title, have their own cards without a number;
use the **Title** filter to show or hide them.

## Adding the images

Drop the originals in `public/images/champions/<id>/` and run `npm run cutout`:

- `source.jpg` (or `.png`, `.webp`): any photo of the champion. The script removes the
  background, trims to the person and saves `photo.webp` (900×1200, transparent).
- `signature-source.svg` (or `.png`, `.jpg`): a signature in dark ink on a light background.
  It becomes `signature.webp` with the paper made transparent.

The background model comes inside `@imgly/background-removal-node`, so it runs offline.
`npm run cutout -- carlsen kasparov` does only those ids. Keep the source and credit line of
each photo (author and licence) in `public/images/champions/CREDITS.md`.

### By hand

Photos and signatures go in `public/images/champions/<id>/`, where `<id>` is the key in
`src/data/champions.json`:

- `photo.webp`: cut-out portrait with a **transparent background**, as in f1 and football.
  Portrait orientation, roughly 3:4 (about 900×1200 px), head and shoulders, the face in the
  upper half. It sits inside the gold frame and fades out at the bottom.
- `signature.webp`: the signature on a transparent background (it is drawn in light ink).

Until a photo is there the card shows a silhouette. `npm run images` lists what is missing.
Ids: steinitz, lasker, capablanca, alekhine, euwe, botvinnik, smyslov, tal, petrosian,
spassky, fischer, karpov, kasparov, kramnik, anand, carlsen, ding, gukesh, sindarov,
khalifman, ponomariov, kasimdzhanov, topalov.

## Adding a champion

1. Add them to `src/data/champions.json` (and their country to `src/data/countries.json`
   with a palette, plus its drawing in `Flag.jsx` if it is new).
2. Add the photo and signature.
3. Run `npm run test:run`: the data tests check numbering, title order and flags.
