# Daily Picker

A phone-first daily games app for thrifters, resellers, and antique lovers. Guess current online market values, spot the sleeper on the shelf, and keep a pocket Hunt Shelf for the road.

## Play

```bash
npm ci
npm run dev
```

Open http://127.0.0.1:4173/

The production build uses relative asset paths so it can run locally and on GitHub Pages at https://grantb1985.github.io/Daily-Pickers-/

- **Price Guess**: five finds, lock in a current market-value guess, then read the tell and history.
- **Pick the Sleeper**: three escalating shelves, from yard sale to estate sale.
- **My Hunt Shelf**: save game finds or add your own road notes. Each card can open a live eBay sold search. The games themselves stay link-free.

Progress, streak, and the Hunt Shelf persist in `localStorage`.

## Checks

```bash
npm run check
npm run build
```

Photo sources and licenses are listed in `IMAGE_CREDITS.md`.
