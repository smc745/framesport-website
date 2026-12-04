# FRAME//SPORT starter website

A dark, responsive sports photography portfolio built with Astro.

## What you need
- Node.js (LTS): https://nodejs.org/
- A code editor such as Visual Studio Code: https://code.visualstudio.com/
- A free Cloudflare account: https://dash.cloudflare.com/sign-up

## Run the website on your computer
1. Extract this ZIP.
2. Open the `framesport-starter` folder in Visual Studio Code.
3. Open Terminal > New Terminal.
4. Run `npm install`
5. Run `npm run dev`
6. Open the local address shown in the terminal (usually http://localhost:4321).

## Add your own photographs
Put your images in `public/images/` and use these exact filenames:
- hero.jpg (wide homepage hero image)
- football.jpg
- rugby.jpg
- athletics.jpg
- hockey.jpg

The home page cards use those four sport images. The portfolio page currently has labelled gallery placeholders; replace them with image elements using your own photographs.

Recommended:
- Export web images as JPG or WebP.
- Use a wide landscape image for `hero.jpg`.
- Keep individual images ideally around 300–800 KB where possible.
- Keep each hosted file below Cloudflare's 25 MB asset limit.

## Personalise before publishing
- Replace the email address in `src/pages/contact.astro`.
- Add your Instagram URL.
- Edit the About page with your own story and location.
- Replace all sample/placeholder content with your real work.
- Only publish photographs you have permission to use.

## Build
Run `npm run build`. The finished static website is created in `dist/`.

## Hosting
This is a static Astro website. Cloudflare Pages can connect to a GitHub repository and build it automatically. The standard Pages build settings for this project are:
- Build command: `npm run build`
- Build output directory: `dist`

Cloudflare's current Astro documentation also describes deploying new Astro projects to Cloudflare Workers. Check the current official deployment guide when publishing:
https://docs.astro.build/en/guides/deploy/cloudflare/

Free subdomain options and hosting quotas are controlled by the provider and may change. A custom `.co.uk` or `.com` domain normally costs money.

## Event photos and downloads
The site has two kinds of photos:
- **Portfolio** (a select set): unchanged. Watermark with `npm run watermark`.
- **Event photos** (`/downloads`): full galleries per match, with a low-res preview and a higher-quality Download button.

### Add an event
1. Put your full-size photos in `originals/events/<sport>/<slug>/`, for example
   `originals/events/football/rushmoor-vs-beacon-hill/`. Optionally add a file called `cover.jpg` for the card image
   (otherwise the first photo is used). The `originals/` folder is never published.
2. Add an entry to `src/data/galleries.js` (copy the existing one). Set `date` (match day) and `added` (today).
3. Run `npm run events`. This creates the watermarked previews and the downloads in `public/events/...`.
4. Check it with `npm run dev`, then commit and publish.

The home page "Just added" message is built automatically from the event with the newest `added` date.
Add an optional `note` to an event to replace the default wording.

Image sizes, quality and whether downloads are watermarked are settings at the top of `src/scripts/build-event-images.mjs`.

### Buy me a coffee
Paste your URL into `src/data/site.js`. Until then the button is hidden on the live site.
