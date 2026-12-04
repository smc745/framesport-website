# Applying this update

Copy everything in this zip into your project folder (it replaces `index.astro`, `Base.astro`,
`package.json`, `README.md`, `src/data/galleries.js`, and adds the new files).

## Clean up (old files from the earlier gallery attempt)
- Delete `src/lib/images.js`
- Delete `public/galleries/` (including `index.astro`)
- Delete the empty `src/pages/football/` folder

## Set up your first event
1. Create `originals/events/football/rushmoor-vs-beacon-hill/`
2. Move your full-size match photos into it. Your old `Cover.JPG` can go there as `cover.jpg`.
3. Put your watermark at `originals/watermarks/frame-sport-watermark-transparent.png`
   (or leave it in `public/images/watermarks/`, the script finds either).
4. Open `src/data/galleries.js` and set the real match `date` (and `added`).
5. `npm install` (only if you haven't), then `npm run events`, then `npm run dev`.

## Before going live
- Buy Me a Coffee: paste your URL into `src/data/site.js`. Until you do, the button is hidden on the
  live site (it appears as a dashed placeholder in `npm run dev`).
- Downloads are watermarked by default. To give clean files, set `WATERMARK_DOWNLOADS = false`
  at the top of `src/scripts/build-event-images.mjs`, then run `npm run events -- --force`.
- `originals/` is not published, but `public/images/` (your portfolio originals) is. Consider moving
  those out of `public/` and pointing `src/scripts/watermark-images.mjs` at the new folder.
- Add `originals/` to `.gitignore` if you don't want those large files in git.
