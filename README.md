# itekx.co

Site for itekx: websites, apps, admin systems, AI, automations, design and video. Ten pages in three languages: Arabic at `/`, Hebrew at `/he/`, English at `/en/`.

Pages: home, `web`, `apps`, `systems`, `ai`, `automation`, `design`, `video`, `sectors`, `work`.

## Where things are

- `src/services.mjs`: every service, AI idea and automation. The last `1` on an item shows the green "live" badge, only for things already running in a real project
- `src/sectors.mjs`: the ten sectors, with the sample shop, chat and seven solutions of each
- `src/looks.mjs`: how each sector looks in the live scene: invented brand, colours, display font, products, dashboard numbers, automation steps, post and reel
- `src/flows.mjs`: automation examples and the bot's questions and answers
- `src/pages.mjs`: the pages. `src/ui.mjs`: menu, footer, phone number, email
- `assets/style.css`, `assets/app.js`: look and behaviour
- `assets/scene.js`, `assets/scene.css`: the "type your business name" scene (`#try`): ten sites, ten apps, the bot, the system, the automation, the post and the reel. Used by the build and in the browser
- `img/s/`: photos of the scene, `<sector>-h` wide, `-p` tall, `-1` to `-3` square. Made with AI (Z-Image-Turbo, Apache 2.0), and the page says so
- `src/gl.js`: the 3D logo pieces. `assets/gl.js` is its bundled copy
- `img/`, `video/`: samples (`*-loop.mp4` are the silent previews)

Every text is `[arabic, hebrew, english]`.

## Build

```
node build.mjs
```

The HTML files, `sitemap.xml` and `robots.txt` are generated, so edit `src/`. After changing `src/gl.js` only:

```
npm install --no-save three@0.187 esbuild
npx esbuild src/gl.js --bundle --minify --format=esm --outfile=assets/gl.js
```

`scene.css` is loaded on every page, so it must not reuse a class name of the pages. The build stops if it does. Nothing may lie over text and no frame may lie over another frame: after a layout change, scroll through every page on a phone (390), a tablet (768) and a desktop (1440).

Preview: `python3 -m http.server 8141 --bind 127.0.0.1`, then open http://127.0.0.1:8141

## Brand

- Pink `#e71f61` (from the logo file), slightly darker `#dc1a5a` under white text, near-black `#07040b`, purples `#5a1c77` and `#2b1237`, navy `#161940`
- Type: IBM Plex Sans Arabic, IBM Plex Sans Hebrew, IBM Plex Sans; Montserrat Bold for the logo word and English headings
- Logo: `img/logo.svg`. Its two pieces are the frame of the first screen, the arrows and the neon outlines
