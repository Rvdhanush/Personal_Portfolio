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
| **React implementation** | **Not started.** `app/` and `components/` hold the previous design and are now dead code |

The redesign was approved from a static mockup rather than built in place, so the live site kept
deploying throughout. Rather than wait for the React port, the mockup itself was put behind a
rewrite and shipped — the port then happens without deadline pressure.

**`design/mockup.html` and `public/mockup.html` are two copies.** Edit the design one and copy it
across, or they drift. Both are deleted when the React port lands, along with the rewrite.

**Next task:** port the page into `app/` and `components/`, taking the carried-in bugs listed at the
bottom of this file with it.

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
`app/layout.tsx` — and that is where Next would otherwise have injected the viewport tag. Without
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
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS — `darkMode: 'class'` |
| Animation | Framer Motion |
| Language | TypeScript (strict) |
| Deployment | Vercel, auto-deploy from `main` (~2 min, no `vercel.json`) |

---

## Structure

```
PORTFOLIO/
├── app/                  # ← previous design, awaiting rebuild
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/           # ← previous design, awaiting rebuild
├── design/
│   ├── mockup.html          # locked design, single source of truth
│   ├── build-artifact.mjs   # inlines the plates for the published Artifact
│   └── plates.py            # Gemini source -> shipping .webp (crop, grade, encode)
├── hooks/useMobile.ts
├── lib/                  # empty — content + motion modules land here
├── public/               # *.png sources are gitignored; only .webp ships
│   ├── scene-night.webp
│   ├── scene-dawn.webp
│   ├── scene-morning.webp
│   ├── crop-field.webp      # About canvas
│   ├── exp-satellite.webp   # CropIn role
│   ├── exp-earth.webp       # CropIn role
│   ├── asr-writeup.webp     # Applied Research
│   ├── exp-studio.webp      # InCruiter role
│   ├── exp-call.webp        # InCruiter role
│   ├── exp-street.webp      # Schnell Energy role
│   ├── exp-node.webp        # Schnell Energy role
│   ├── kavach-site.webp     # Projects
│   └── Dhanush_Rathinavelu.pdf
└── tailwind.config.js
```

The mockup's plates are root-absolute (`/scene-night.webp`), so `file://` and a repo-root server both
404 them. Serve `public/` as the document root instead:

```bash
cp design/mockup.html public/          # temporary; delete it afterwards
python -m http.server 3005 --directory public
# → http://localhost:3005/mockup.html
```

The published Artifact is a **second form** of the same page, with all eight images inlined as base64
because its CSP blocks external hosts. Build it with `node design/build-artifact.mjs <out>` — never
inline into `design/mockup.html` itself.

---

## Implementation plan

Ordered so the visual rebuild is safe:

1. Extract all inline component data to `lib/content.ts`; one shared motion variant set in `lib/motion.ts`
   (currently duplicated across 8 components with no easing specified).
2. Rewrite `tailwind.config.js` tokens; wire the four fonts as CSS variables in `app/layout.tsx`
   (`font-sans` still points at a bare `'Inter'` string — which never resolved, and is now the wrong
   family too: the page uses Space Grotesk / DM Sans / DM Mono / Anek Tamil).
3. **Replace the `max-width: 768px` block in `globals.css`** (lines 22–58). It kills all motion below
   768px with `transform: none !important` on `*` and will break every transform in the new design.
   Use `prefers-reduced-motion` plus Framer's `useReducedMotion` instead — then re-verify the bug it
   was masking, where sections rendered blank on direct hash navigation.
4. Build the scene canvas and panel primitives, compose on a temporary `app/preview` route, then swap.

**Also carried:** `Contact.tsx` has no dark variants and stays white in dark mode; six dead `'#'`
links; footer reads © 2025; `useMobile` flashes desktop-first on hydration.

---

## Getting started

```bash
npm install
npm run build && npm start    # http://localhost:3000 — serves the live page
npm run dev                   # the React app; NOT what is deployed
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
