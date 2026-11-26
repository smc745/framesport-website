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
