# WebMirza · Little Universe

**Live:** [webmirza.ir](https://webmirza.ir) · **Stack:** raw PHP 8.2+ · MySQL · Three.js · GSAP · vanilla JS/CSS

![WebMirza's floating island at night](docs/preview.jpg)

A portfolio doesn't have to be a hero section and a grid of cards. This one is a tiny world you poke around in: a floating island with a workshop, a waterfall, a telescope and a cat named Mochi. Ring the door and the camera slips into a cutaway room, where the desk monitor boots **WebMirza OS** and the projects live like files.

## The creative playground

- **11 glowing hotspots** — door, mailbox, telescope, radio, cat, mascot, monitor, robot, whiteboard, notebook and window. Each opens the matching piece of the portfolio (about, projects, skills & AI journey, contact), and the camera drifts to frame it.
- **A real day/night cycle** — follows the visitor's local time or the toggle button. At night the windows glow, lanterns and fireflies wake up and the whole island shifts mood.
- **Mini Mirza & Mochi** — the chibi mascot (hoodie color is editable in the admin) and a cat you can pet for a few dry remarks.
- **Projects as an operating system** — work opens inside a little retro desktop instead of a plain list.
- **A soundscape with no audio files** — wind, birds, room hum and soft chimes are synthesized live with the Web Audio API. Off by default, one click to enable.
- **English / فارسی** — full RTL Persian version, English by default.

## How the 3D is made

Everything is **procedural** — there are no downloaded `.glb`/`.fbx` models, no texture images and no 3D editor in the pipeline.

- **Three.js 0.188** builds the island, room, trees, clouds, cat and mascot from primitives (rounded boxes, spheres, capsules, tubes, extrusions) with seeded randomness, so the world is identical on every visit.
- **Canvas textures** are painted at runtime: the monitor, wall poster, whiteboard doodles, window view and soft glow sprites are all `CanvasTexture`s drawn in code.
- **Tiny GLSL touches** — a gradient sky dome and a flowing waterfall shader — give the scene life without heavy effects.
- **GSAP 3.15** drives the camera rig (orbit, zoom, focus presets, room transition) and the day/night color tween.
- **esbuild** bundles Three.js, GSAP and the app into one file and concatenates the CSS layers.

## Lightweight on purpose

A toy world like this could easily weigh 20 MB. Keeping it small was part of the design:

- **No external requests.** Fonts are self-hosted, there is no CDN and no tracker; the whole experience ships from the same hosting.
- **Small payload.** One JS bundle at ~208 KB gzipped (Three.js and GSAP included) and ~19 KB gzipped CSS.
- **Adaptive quality.** `?quality=high|mid|low` (auto-picked from the device) for pixel ratio, antialiasing and shadows; on `low` the shadow maps are replaced by cheap blob shadows.
- **Polite render loop.** Animation freezes while the tab is hidden and resumes without a time jump; `prefers-reduced-motion` calms the idle animations.
- **Never a blank canvas.** The site is rendered as real HTML first. Without WebGL, on very weak devices, or with `?lite=1`, the 3D layer steps aside and a complete static version stays readable and indexable.

## Under the hood

- **Server:** PHP 8.2+ with PDO/MySQL, no framework and no Composer — made for a standard cPanel shared host with `.htaccess`.
- **Admin panel:** Persian RTL at `/admin/` — sections, projects, media library, messages, appearance, SEO, preview, publish and rollback. Content is stored as versioned JSON snapshots, so the live site only changes when you publish.
- **Deploy:** upload `public/` into `public_html`, put `app/` and `database/` beside it, and run the installer. The step-by-step Persian guide lives in [docs/DEPLOY.fa.md](docs/DEPLOY.fa.md).

### Run locally

```bash
npm install
npm run build          # bundles JS + CSS into public/assets
# create a MySQL database, then start the PHP dev server and open /install.php
npm run serve          # http://127.0.0.1:8080
```

## Credits

[Three.js](https://threejs.org/) (MIT) · [GSAP](https://gsap.com/) · Fredoka, Nunito Sans and Vazirmatn fonts (SIL OFL, self-hosted). All 3D models, shaders, textures, audio and application code are original to this project.
