# WebMirza · Little Universe

**English** · [فارسی](README.fa.md)

**Live:** [webmirza.ir](https://webmirza.ir)

A playful 3D portfolio that is a tiny world instead of a scrolling page: a floating island with a workshop, a cutaway room, a cat named Mochi and projects living inside a retro desktop called **WebMirza OS**. Everything is managed from a Persian RTL admin panel.

![WebMirza's floating island in daylight](docs/screenshots/01-exterior-day.jpg)

## Why it's fun

- **11 hotspots** — door, telescope, radio, mailbox, cat, mascot and more. Each opens a part of the portfolio while the camera drifts to frame it.
- **Living day & night** — follows your local clock (or the toggle). At night the lanterns, fireflies and glowing windows wake up.
- **Mini Mirza, Mochi & sound** — a toy-like mascot with an admin-editable hoodie, a cat with opinions, and an ambient soundscape synthesized live with the Web Audio API (no audio files).
- **English & فارسی** — English by default, with a complete RTL Persian version.

## How it's made — and kept light

- **Three.js 0.188, fully procedural.** The island, room, trees, clouds, cat and mascot are assembled from primitives (rounded boxes, spheres, capsules, tubes) with seeded randomness. No `.glb`/`.fbx` files, no downloaded textures.
- **Canvas + GLSL + GSAP 3.15.** The monitor, poster and whiteboard are painted at runtime; a gradient sky dome and flowing waterfall are the only shaders; GSAP drives camera moves and day/night tweens.
- **Light by design.** One esbuild bundle: ~208 KB gzipped JS (Three.js and GSAP included), ~19 KB gzipped CSS, self-hosted fonts and zero external requests. Quality tiers (`?quality=low|mid|high`), a render loop that pauses in hidden tabs, and a complete server-rendered HTML fallback (also `?lite=1`) when WebGL is missing.

## Screens

| | |
| :---: | :---: |
| ![Floating island at night](docs/screenshots/02-exterior-night.jpg)<br><sub>Night falls over the island</sub> | ![About panel inside the cutaway room](docs/screenshots/03-interior-about.jpg)<br><sub>Step inside the room</sub> |
| ![WebMirza OS project desktop](docs/screenshots/04-webmirza-os.jpg)<br><sub>Projects live in WebMirza OS</sub> | ![Project detail inside WebMirza OS](docs/screenshots/05-project-detail.jpg)<br><sub>A project, opened like a file</sub> |
| ![Persian RTL home page](docs/screenshots/06-home-fa.jpg)<br><sub>فارسی, RTL</sub> | ![Admin dashboard](docs/screenshots/07-admin-dashboard.jpg)<br><sub>Admin dashboard</sub> |
| ![Admin projects page](docs/screenshots/08-admin-projects.jpg)<br><sub>Projects manager</sub> | ![Admin appearance page](docs/screenshots/09-admin-appearance.jpg)<br><sub>Appearance & mascot</sub> |

## Under the hood

Raw **PHP 8.2+ + MySQL (PDO)**, no framework or Composer — built for shared cPanel hosting. The admin panel (`/admin/`) handles sections, projects, media, messages, appearance, SEO, preview, publish and rollback via versioned JSON snapshots. Deploy guide (فارسی): [docs/DEPLOY.fa.md](docs/DEPLOY.fa.md).

```bash
npm install && npm run build   # bundle JS + CSS
# create a MySQL database, then open /install.php
npm run serve                  # http://127.0.0.1:8080
```

*Stack: Three.js (MIT) · GSAP · Fredoka, Nunito Sans & Vazirmatn (SIL OFL, self-hosted). Models, shaders, textures, audio and app code are original to this project.*
