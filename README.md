# Dhanush Rathinavelu — Portfolio

> ML engineer working on speech, multilingual NLP and geospatial systems. Bengaluru.

**Live**: [dhanushrv.vercel.app](https://dhanushrv.vercel.app) · **Repo**: [Rvdhanush/Personal_Portfolio](https://github.com/Rvdhanush/Personal_Portfolio)

---

## Status

| | |
|---|---|
| **Design direction** | **Locked** — "Blueprint" |
| **Design source** | [`design/mockup.html`](design/mockup.html) — full-fidelity, self-contained |
| **What's deployed** | **The Blueprint design, live since 2026-08-22** (`main` @ `8cd6522`) |
| **How it's served** | `public/mockup.html`, routed from `/` by a `beforeFiles` rewrite in `next.config.js` |
| **React implementation** | **Cancelled 2026-08-22.** The static page is the architecture; the old React app was deleted |

The redesign was approved from a static mockup rather than built in place, so the live site kept
deploying throughout. The mockup was then put behind a rewrite and shipped as-is — and on review
that turned out to be the right end state, not a stopgap. The React port was cancelled and its
2,298 lines removed. See [Architecture](#architecture) for why.

**`design/mockup.html` and `public/mockup.html` are two copies.** Edit the design one and copy it
across, or they drift. Both are permanent, as is the rewrite.

**Next task:** none pending. Work is content and design edits to `design/mockup.html`.

---

## Design system — "Blueprint"

A blue-and-white product-site register, set in a photographic Bengaluru window that moves from
midnight to morning as the page scrolls.

### Colour

| Token | Value | Use |
|---|---|---|
| `--blue` | `#0D80F2` | Primary action, links, accents |
| `--blue-700` | `#0A63BF` | Hover |
| `--navy` | `#0B2545` | Dark bands, CTA |
| `--navy-900` | `#061A33` | Footer |
| `--white` / `--alt` | palette-driven | Panel surfaces |
| `--text` / `--text-2` / `--text-3` | palette-driven | Type |

**One fixed palette for the whole page.** An earlier version animated the palette from a night set
to a day set on scroll; halfway through, surfaces and text both converged on mid-grey
(`rgb(134,137,144)` against `rgb(123,139,159)` — a contrast ratio of about 1.05:1) and the page
became unreadable. The photographs carry the time-of-day story on their own; the chrome does not
participate.

### Typography

Adopted from `supermemory.ai` (2026-08-22), read from that site's own compiled CSS:

```
--fd    Space Grotesk     display: headings, buttons, logotype, numerals
--f     DM Sans           body
--mono  DM Mono           code, data, canvas labels
--ta    Anek Tamil        Tamil script in the transcription examples
```

All from Google Fonts.

**Two things the previous Inter setup did that this one cannot.** Inter was split by optical size —
`opsz 16` on body, `opsz 32` on display. **Space Grotesk has no `opsz` axis and stops at weight 700**
(both confirmed against the Google Fonts css2 endpoint: `Space+Grotesk:opsz@32` and
`Space+Grotesk:wght@800` each return HTTP 400). So the fourteen `font-variation-settings` on display
elements were removed rather than left as CSS claiming a mechanic the font lacks, and the six
`font-weight: 800` display rules are now `700` — the value the font can actually produce.

`body` keeps its `opsz 16`: DM Sans *does* have the axis, so the optical-size idea survives on the
body side. Display tracking was loosened (headings `-.032em → -.022em`) because Inter's negative
tracking crushes a wider grotesque; supermemory.ai itself sets `-.03em` on its logotype.

### Surfaces

Content sits on **opaque floating panels** — 960px max width, 20px radius, real drop shadow —
so the scene is visible down both margins and in the gaps between them. Translucent frosted panels
were tried and rejected: they washed out the text *and* obscured the scene.

Two **full-viewport scene breaks** sit between sections, showing nothing but the photograph at that
point in its arc.

### The scene

Three plates of the same desk cross-fade on scroll:

| Plate | Holds | Size |
|---|---|---|
| `public/scene-night.webp` | 0 – 30% scroll | 182 KB |
| `public/scene-dawn.webp` | 30 – 62% | 168 KB |
| `public/scene-morning.webp` | 62 – 100% | 130 KB |

2454×1536, generated with Gemini and edited from a single base image so the framing matches.
The right 10.8% was cropped from each — identically, so alignment holds — to remove the SynthID
star watermark. Full-resolution sources are kept locally and gitignored (`public/*.png`); they are
36 MB and must not enter history.

Drawn live on top of the plates, in a fixed full-viewport canvas at `z-index: -2`:

- **260 rain streaks**, masked to the glass so nothing falls on the desk
- **16 water beads** running down the pane, each with a refracting highlight and a wet trail
- **Film grain** at 3.8% `overlay`, so the three plates sit in the same air
- A slow 7% push-in across the page

Everything suspends under `prefers-reduced-motion` and pauses when the tab is hidden.

### Motion elsewhere

Reveal on scroll (`opacity` + 14px rise, 550ms), counters that run once, hover lift on cards,
a nav that goes transparent over the hero. An optional **ambient rain** toggle synthesises the
sound from filtered white noise — no audio asset, off by default.

### Mobile

The page is served as a static file through a rewrite, which means it never passes through
`app/layout.jsx` — and that is where Next would otherwise have injected the viewport tag. Without
it phones fell back to a ~980px layout viewport and scaled the desktop layout down to fit, so the
site read like a zoomed-out PDF. `design/mockup.html` now declares its own `charset` and
`viewport` in the first two lines. **Both must survive any future edit to the top of the file.**

That fix also switched on eleven media queries that had never fired, since 980px was wider than
every breakpoint in the sheet. What that exposed, and how it is handled:

- **Navigation.** `.nav-mid` is hidden below 900px and the `Résumé` button below 560px, which left
  a phone with no way to reach any section. A fixed **`.tabs` bottom bar** takes over below 900px —
  five destinations, inline SVG icons, active item tracked from `readScroll()` rather than a second
  observer. Labels match the desktop nav exactly; "Applied Research" wraps to two lines rather than
  shortening to "Research", which does not read as the section.
- **`svh`, not `vh`.** `.scene` and `.brk` wrote their fallback backwards (`92svh` then `92vh`), so
  the later `vh` won everywhere and `svh` was dead code. On a phone `vh` measures against the
  viewport with the URL bar retracted, so the hero overshot what was visible. Order is now
  `vh` first, `svh` second.
- **`minmax(0,1fr)`, not `1fr`.** Every mobile column-collapse used a bare `1fr`, which is
  `minmax(auto,1fr)` and honours a grid item's content minimum. One `.prow` item refused to shrink
  and dragged the whole document 27px wider than the screen. All six collapse rules are explicit now.
- **Anchor offset.** No `scroll-margin-top` existed anywhere, so with a sticky nav every anchor
  landed with its heading tucked underneath. The section targets now carry it, set from `--navh`.
- Smaller: `.job-when` may wrap below 400px (its date pill could not fit 320px and, being `nowrap`,
  widened the document); the footer holds two columns down to 360px instead of one below 480px;
  the announcement link no longer breaks before its arrow; and the skill separators bind to the
  word on their left so a `·` never opens a line.

Verified at 320 / 360 / 390 / 414 / 768 / 1440 — no horizontal overflow at any of them, tab bar
absent on desktop, and all four canvases resizing and animating.

---

## Tech stack

| | |
|---|---|
| The page | One self-contained HTML file — markup, CSS and vanilla JS |
| Styling | Hand-written CSS with custom properties. No framework |
| Animation | Canvas + `requestAnimationFrame`, gated on IntersectionObserver |
| Fonts | Google Fonts — Space Grotesk, DM Sans, DM Mono, Anek Tamil. The only external runtime dependency |
| Server | Next.js 14, used *only* for the rewrite that serves the file |
| Dependencies | 3 direct: `next`, `react`, `react-dom` (19 packages installed) |
| Deployment | Vercel, auto-deploy from `main` (~2 min, no `vercel.json`) |

---

## Structure

```
PORTFOLIO/
├── design/
│   ├── mockup.html          # THE SITE — single source of truth
│   ├── mockup-yc.html       # a variant, exploration only
│   ├── build-artifact.mjs   # inlines the plates for the published Artifact
│   └── plates.py            # Gemini source -> shipping .webp (crop, grade, encode)
├── public/
│   ├── mockup.html          # a copy of design/mockup.html — THIS IS WHAT IS SERVED
│   ├── favicon.svg          # the nav mark, drawn as a path
│   ├── og-cover.jpg         # 1200x630 link preview, cut from scene-night.webp
│   ├── scene-night.webp     # the three scene plates
│   ├── scene-dawn.webp
│   ├── scene-morning.webp
│   ├── crop-field.webp      # About canvas
│   ├── exp-satellite.webp   # CropIn role
│   ├── exp-earth.webp
│   ├── asr-writeup.webp     # Applied Research
│   ├── exp-studio.webp      # InCruiter role
│   ├── exp-call.webp
│   ├── exp-street.webp      # Schnell Energy role
│   ├── exp-node.webp
│   ├── kavach-site.webp     # Projects
│   └── Dhanush_Rathinavelu.pdf
├── app/                  # two stubs; next build needs a route, neither renders
│   ├── layout.jsx
│   └── page.jsx
└── next.config.js        # the rewrite that serves public/mockup.html at /
```

`public/*.png` — the full-resolution scene sources, ~36 MB — are gitignored. Only the `.webp` ship.
That rule is why the favicon is `.svg` and the link preview is `.jpg`: a `.png` of either would be
silently dropped by git and 404 in production. The preview is cut from `scene-night.webp` rather
than the PNG source, which still carries the SynthID watermark.

**`public/mockup.html` is the deployed site.** It is a copy: edit `design/mockup.html`, then
`cp design/mockup.html public/mockup.html`, or the two drift.

To review locally, use a production build — rewrites and static-file resolution differ from
`next dev`:

```bash
npm run build && npm start
# → http://localhost:3000
```

The published Artifact is a **second form** of the same page, with all eight images inlined as base64
because its CSP blocks external hosts. Build it with `node design/build-artifact.mjs <out>` — never
inline into `design/mockup.html` itself.

---

## Architecture

**One static HTML file, served by a Next.js rewrite.** `next.config.js` rewrites `/` to
`/mockup.html` under `beforeFiles`, which runs ahead of the App Router — so it beats `app/page.jsx`
(an `afterFiles` rewrite would silently lose). `app/` holds two stubs only because `next build`
fails without a root layout and one route.

The page is self-contained: ~1,670 lines of markup, CSS and vanilla JS in one file, with Google
Fonts as its only external runtime dependency. The JavaScript is canvas work — rain and beads over
the scene plates, the parcel-detection overlay, the WER chart, the playing waveform — driven by one
rAF loop gated on IntersectionObserver and `visibilitychange`.

**There was a React version. It was deleted on 2026-08-22 and is not coming back.** It sat unused
behind the rewrite while its `package.json`, written 2025-08-29 and never touched since, drifted
until all 14 dependencies were behind — Next 14→16, React 18→19, Tailwind 3→4, framer-motion 10→13
— carrying 13 audit findings. The static page needed nothing across that same year. It is also the
wrong shape for React: ~600 of its lines are imperative canvas and rAF code, which React makes
harder rather than easier. Removing it took direct dependencies 14 → 3 and `node_modules`
335 → 19 packages.

React would be the right call the day this grows a blog, per-project routes, or forms. It has none
of those, and a portfolio is not an app.

---

## Getting started

```bash
npm install
npm run build && npm start    # http://localhost:3000 — serves the live page
npm run dev                   # dev server; rewrites behave differently, do not trust it
```

**Use the production build to check the site.** `/` is served by a `beforeFiles` rewrite pointing at
`public/mockup.html`; rewrites and static-file resolution behave differently under `dev`, so dev
passing is not evidence that the deploy is right.

---

## Contact

**Dhanush Rathinavelu** — Data Scientist, Bengaluru
[veludhanush93@gmail.com](mailto:veludhanush93@gmail.com) ·
[LinkedIn](https://www.linkedin.com/in/dhanush-rathinavelu-365b3b184/) ·
[GitHub](https://github.com/Rvdhanush) ·
[Hugging Face](https://huggingface.co/Dhanush66-rv/whisper-small-tanglish-lora)
