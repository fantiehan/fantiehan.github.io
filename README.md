# Academic Personal Website

A three-page academic website (Home / Publications / CV) with a minimal, premium UI and smooth animations.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content Editing

- Profile: `src/content/profile.ts`
- CV (education/intern/skills): `src/content/cv.ts`
- Publications: `src/content/publications.ts`

The publication screenshots are placeholders generated from prompts. You can later replace them with real figures.

## GitHub Pages

Recommended setup:

1. Create a repository named `username.github.io` (replace `username` with your GitHub username).
2. Push this project to the repository's `main` branch.
3. In GitHub repository settings: `Settings` → `Pages` → set source to `GitHub Actions`.

Notes:
- This project uses `HashRouter` so routing works on GitHub Pages without extra 404 rewrites.
- `vite.config.ts` sets `base: './'` to ensure assets load correctly under static hosting.

## Credits

- Type: [Newsreader](https://fonts.google.com/specimen/Newsreader) and [Courier Prime](https://fonts.google.com/specimen/Courier+Prime). The note on the opening sheet is outlined from [Covered By Your Grace](https://fonts.google.com/specimen/Covered+By+Your+Grace) by Kimberly Geswein (SIL Open Font License 1.1).
- The opening sheet (`src/opening/`) is adapted from LeiBox's [Crumpled Paper](https://leibox.pantoria.cn/docs/animations/crumpled-paper), design reference by Matt: https://x.com/insporadesign/status/2113586239110828465/video/1
- The vine beside selected text (`src/components/MarginVine.tsx`) follows the selection logic of LeiBox's [Selection Flower](https://leibox.pantoria.cn/docs/animations/selection-flower), design reference by Omerico: https://x.com/omer_assa/status/2083862523640496179/video/1
- Posters are made with [paper2humanist-poster](https://github.com/fantiehan/paper2humanist-poster).

## Attribution

If you like this homepage, feel free to fork and reuse it with attribution.
Please add a short credit line that links back to this site or the repository.

## Checking a page change

- Run `npm run check`, `npm run lint` and `npm run build`. After replacing a banner, poster or figure, run `npm run update:images` and review the dimensions in `src/utils/imageSizes.ts`.
- In a fresh tab check the paper unfolding, then reload the same tab and check the type with the opening skipped. Test direct links to Publications and a note as well as reduced motion. The opening module is optional. The entry and the body must still work when it fails to load.
- A plate reserves its printed size before loading. Nearby plates prepare both faces in order. Focus, pointer input and proximity bypass the queue. Test an immediate return flip while the requested image is still loading. Keep class lists additive and resolve utility conflicts reported by the dev console.
- The current Latin italic uses weight 400 and preserves optical sizing. Vite checks the source rules and generated assets at startup. Changes outside the reviewed typography select the upstream variable font automatically. Restart the dev server when editing styles. Verify actual italic weights and line breaks on all routes before refreshing the reviewed hash in `scripts/newsreader-italic.mjs`. The generated font includes the original license. Regeneration instructions are in `scripts/build-newsreader-italic.py`. Keep all three CSS italic weight descriptors in sync so browsers select the right unicode range.
- For a slow first visit, check the first visible sheet as well as the time the body unlocks. The body downloads in parallel. After expensive WebGL setup, mounting yields until the draft has a frame to paint, with an 800 ms fallback. Keep the sheet aligned when resizing during the unfold and when opening immediately after a resize.
- Check the nav underline during fast route changes and after resizing. On both layouts scroll past the last entry, expand the news and return to the top. The pencil caches page geometry and still samples the original SVG curve.
