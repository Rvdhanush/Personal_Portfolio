# CLAUDE.md — Personal Portfolio

> Concise session context. The design system, its rationale, and the implementation
> plan are in **README.md** — read it before making any design or scope decision.

## Where things stand

- **SHIPPED and current at `94cb8e6`** (2026-08-22). `main` and `design/blueprint` are identical and
  both pushed. The live site is `public/mockup.html`, served at `/` by a `beforeFiles` rewrite in
  `next.config.js`. The redesign is not a proposal — it is production.
  Five deploys landed on 2026-08-22, in order: the design merge (`8cd6522`), the mobile viewport
  fix (`4d567a7`), the React-app deletion (`7735b3e`), the toolchain removal (`b321647`), and the
  title/favicon/link-preview work (`94cb8e6`).
- The design is **locked**: "Blueprint" — blue-and-white product-site format, photographic
  night→morning scene. Reference: `design/mockup.html`.
- **Typography changed 2026-08-22** — Space Grotesk (display) / DM Sans (body) / DM Mono, adopted
  from `supermemory.ai` and read from that site's own compiled CSS. Anek Tamil unchanged.
  **Space Grotesk has no `opsz` axis and caps at weight 700** — both verified against the Google
  Fonts css2 endpoint, which returns HTTP 400 for `opsz@32` and for `wght@800`. So the fourteen
  display `font-variation-settings: "opsz" …` declarations were **deliberately removed** and the six
  `font-weight: 800` display rules dropped to `700`. **Do not restore either** — they would be CSS
  asking for axes and weights the font does not have. `body` keeps `opsz 16`; DM Sans has the axis.
  Display tracking was loosened for the wider face (headings `-.032em → -.022em`).
- **`app/` holds two stubs and nothing else.** `components/` was deleted 2026-08-22 with the
  React port; see the Rules section.
- **Content architecture, reordered 2026-08-22.** `design/mockup.html` now carries:
  `Hero → About → Experience → **Applied Research** → [break] → Projects → [break] → Skills →
  Leadership → Certifications → Contact`, with the nav matching:
  `About · Experience · Applied Research · Projects · Skills`.
  **An earlier note here is now void:** Applied Research no longer sits immediately after the
  hero. The old warning that the order diverged from `app/page.tsx` (About → Skills → Experience)
  is moot — that file renders nothing now, and the mockup is the only order there is.
  Scene breaks stay attached to the sections they close: the taxonomy break after Applied Research,
  the README break after Projects. This puts only Projects between the two breaks, which was
  considered and accepted.
  `sec-alt` follows the *position*, not the section — panels alternate background, so any future
  reorder must re-check that no two neighbours match. The run is currently
  about(alt) / experience / research(alt) / projects / skills(alt) / leadership / certifications(alt).
- **Section copy came originally from the old React components**, which no longer exist. The
  page itself is now the only source — read `design/mockup.html` and edit what is there. **Do not
  invent replacement copy.** If you genuinely need the original wording, it is in git history:
  `git show 7735b3e^:components/Experience.tsx`.
- **Applied Research is ONE section, ~290 words, four beats**: why this / what I did / what it
  achieved / what's next, on the `.arc` rail with the scroll-driven WER readout (0.964 → 0.564).
  Then a drawn results chart (`#wchart`) beside the waveform specimen panel, then the published
  write-up figure linking to `rvdhanush.github.io/indic_codeswitched_asr`.
  It ran to 682 words once and read like the repo README transplanted — **do not re-expand it**,
  and do not re-split it across top-level sections. Detail belongs on GitHub behind the links.
- **`#benchmarks` and `#developers` are gone** — the six-column table became `#wchart`, and the
  Python snippet plus repo bullets were cut as repo material. Don't reintroduce them.
- **`public/asr-writeup.webp`** is a screenshot of the write-up page, 52 KB. The page itself has
  no charts or figures on it — nothing there to reuse, which is why the results are drawn natively.
- **A `.mcard` model-card panel** sits beside that screenshot: base model, LoRA rank, trainable
  params, size, licence, CS-WER. Facts only — the install snippet stays on Hugging Face.
- **Satellite plates** (2026-08-21): `crop-field.webp` (nadir smallholder farmland, feeds the About
  parcel canvas), `exp-satellite.webp` and `exp-earth.webp` (a `.jmedia` pair on the CropIn role).
  All three were Gemini-generated and carried the **SynthID star at x≈0.90–0.93, y≈0.81–0.885**;
  removed by cropping the **bottom 21%**, not the right edge as on the scene plates — a right crop
  would have cut the satellite's solar panel. Sources stay gitignored under `public/*.png`.
- **All three roles now carry a `.jmedia` pair** (2026-08-21). InCruiter: `exp-studio.webp` +
  `exp-call.webp`. Schnell Energy: `exp-street.webp` + `exp-node.webp`. Same SynthID treatment —
  the star measured y≈0.83–0.93 on all four, so the standard bottom-21% crop clears it.
- **The hero's closing line is the course alone** (`.scene-sub2`): "MSc in Artificial Intelligence &
  Machine Learning". No institution, no years — those live on the About education card and were
  explicitly not wanted here. Two earlier versions were cut **on purpose**, not lost: a
  reflective paragraph about "the awkward end of Indian data", then an availability line with a
  cycling role and a pulsing `.led`. Do not restore either. The green `.led` means *live* elsewhere
  on the page (Applied Research "Currently", About "Currently @ CropIn") — a degree is not a status.
- **The InCruiter STT/TTS bullet claims the architecture** — "Architected the end-to-end call path
  and benchmarked...". It previously read as benchmarking and assembly only.
- **Each role carries a `.job-what` line** naming what the company actually does — agritech,
  interview-as-a-service, IoT street lighting. Written from the companies' own sites (cropin.com,
  incruiter.com, schnellenergy.com), not from memory. The bullets stay résumé content; this line is
  the context a résumé never carries.
- **`design/plates.py` is the plate pipeline** — crop bottom 21%, resize to 1400 wide, webp q80. Run
  it rather than reinventing the numbers. `exp-call.webp` additionally gets `night_grade()`: its
  source was bright daylight on pale wood, the only plate out of the page's night register. The
  grade desaturates to 0.48 then applies per-channel gamma ≈2.1–2.6, landing mean luminance ~55
  against 105 ungraded. **The grade is written but switched off** — graded, the plate read dull, and
  the ungraded original was preferred (2026-08-21). `night_grade` stays in the file for the next
  daylight plate; don't re-enable it on `exp-call` without being asked.
- **Projects carries two entries**, as horizontal `.prow` rows (alternating with `.flip`), not a
  card grid: kavach (with `kavach-site.webp` and a `.pstat` findings table) and repo-doctor (with a
  `.term` run log from its real results). Content comes from the repo READMEs — re-fetch rather
  than paraphrase from memory. The ASR project is *not* here; it lives in Applied Research.
- **Scene-break copy** (2026-08-21): "A score tells you how well. A *taxonomy* tells you why." and
  "Everyone's numbers look good in their *own README*." The second one is what ties kavach and
  repo-doctor together — both exist to check somebody's claim.
- `.brk-in` had `max-width: 22ch`, which resolves against the *body* font rather than the display
  size — about 176px, so every word wrapped onto its own line. Now `min(92vw, 44rem)`. Beware `ch`
  and `em` on containers whose children set a much larger font-size.
- **Applied Research carries a live `.status` block** (pulsing `.led` + "Currently") **directly under
  the heading**, above the Tanglish headline: extending the failure taxonomy beyond Tamil–English to
  further Indian language pairs. It must state something true — never invent ongoing work to fill it.
  Its margins (`.3rem 0 1rem`) are tuned for that slot; it sat above the `h2` until 2026-08-22.
- **The waveform plays.** `drawWave(cv, onDark, head, t)` sweeps a playhead across 4.2s with a 0.8s
  hold, lit behind and dimmed ahead, a per-bar sine breath, a `#clk` counter, and a `#ribbon` strip
  naming the Tamil/English spans from `SEG`. One rAF loop, gated by IntersectionObserver and
  `visibilitychange`; static and fully lit under `prefers-reduced-motion`.
- **`public/crop-field.webp` is awaited** — a Gemini-generated Sentinel-2-style farmland plate for
  the About canvas. `drawCrop()` cover-draws it and reduces the parcels to a detection overlay;
  **if the file is missing it falls back to the procedural grid**, so the page never breaks.
- **The four-number stat band under the hero was removed** and is not to come back.
- Both full-viewport scene breaks stay — they carry pacing, not content.
- Title is **Data Scientist**, not ML Engineer. **Only the announcement bar** cycles
  ML Engineer / AI Engineer / Data Scientist on a 2s fade. The JS drives every `.roll` by class and
  seeds their text from the array, so a second roller would stay in step — but don't add one: the
  hero carried one briefly and it read as a duplicate of the bar two inches below.
  Held still under `prefers-reduced-motion`.
- **Palette is locked dark.** No theme toggle. The old JS `applyPalette()` wrote tokens as inline
  `:root` styles, which beat every stylesheet rule — that was the light/dark mismatch. CSS owns
  colour outright now; do not reintroduce runtime palette injection.
- Ambient rain audio removed entirely.
- **Experience dates are contiguous — settled 2026-08-21.** InCruiter `Nov 2025 – May 2026`,
  CropIn `Jun 2026 – Present`. There is no gap; do not "fix" it.
- **`public/Dhanush_Rathinavelu.pdf` is current** as of 2026-08-21 (128,938 bytes, replaced
  Aug 17). Committed on `design/blueprint` only — **`main` still serves the older PDF** until the
  rebuild merges.
- **Applied Research's `h2` is "Applied research."**, not the Tanglish headline. Every other section
  names itself twice — small `.eyebrow` plus a full-size `h2` repeating the name — and this one used
  to spend its `h2` on a sentence, so the section name only ever appeared at 13px. The headline
  moved down to an `h3.subh` between the `h2` and the `.lede`. `.subh` exists for this one place.
- **Applied Research carries an `Independent research` pill** (`.ownt`, mono and grey, deliberately
  not blue), sitting on the same line as the `h2` inside `.h2row` — baseline-aligned, not centred,
  since a 10px pill centred against a 2.6rem heading floats mid-letter. It exists so the section is
  not read as CropIn work — keep it.
- **Applied Research has no `.eyebrow`, on purpose.** Every other section needs one because its `h2`
  restates the name in a longer form ("Experience" → "Professional experience."); here the `h2` *is*
  the name, so an eyebrow above it just says it twice. Don't add one back for consistency.
- **Nav (2026-08-22):** `About · Experience · Applied Research · Projects · Skills`, matching page
  order. `Research` alone did not read as the Applied Research section, hence the longer label.
  Certifications, Leadership and Contact are scroll-reachable only — Contact has the "Hire me"
  button, and the bar is capped at 960px with ~600px for links, so a sixth item wraps.
- **No phone number on the page** (removed 2026-08-22). Contact carries email, location, LinkedIn,
  GitHub and Hugging Face. A mobile number cannot be un-scraped; email covers the same need.
- **Skill names sit at `--text` weight 500, separators at `--border`.** They were `--text-2`, the
  same grey as body copy, which read as prose rather than a list.
- **Skills is a spec sheet, not chips.** `.spec` / `.spec-row` — category in a 12rem rail, tools as
  one middot-separated run per row. The four `.scard` boxes were a 40-pill wall with an orphaned
  fourth card; `.chips` / `.stack4` / `.scard` are gone. Don't reintroduce them.
- **`#wchart` draws name-and-value on one line, full-width bar underneath.** It used a fixed label
  gutter (`m.w * 0.34`) with unmeasured text, so `Whisper-tamil-medium` and `Whisper-small + LoRA`
  were painted over by the track. Never reintroduce a fixed label gutter there.
- **Mobile was broken until 2026-08-22, and the cause was a missing `<meta name="viewport">`** —
  the file had no `<meta>` tags at all. Phones fell back to a ~980px layout viewport and scaled the
  desktop layout down, so the site read as a zoomed-out PDF. The old React site was fine because
  Next injects the tag by default from `app/layout.jsx`; the `beforeFiles` rewrite serves the raw
  static file and skips it. `design/mockup.html` now opens with its own `charset` + `viewport`.
  **Never edit the top of the file without preserving both lines** — losing them silently
  reintroduces the whole bug, and it is invisible on desktop.
  Mobile is ~90% of this site's traffic, so treat a mobile regression as a production outage.
- **Eleven media queries had never fired once** before that fix (980px was wider than every
  breakpoint). The mobile layout was written but dormant, so the first real check happened
  2026-08-22. Four structural things came out of it:
  - **`.tabs` is the mobile navigation** — a fixed bottom bar, shown below 900px where `.nav-mid`
    is hidden, never both. Five destinations with inline SVG icons; the active item is tracked in
    `tabScroll()`, hung off the existing `readScroll()` rather than given a second observer.
    Labels match the desktop nav exactly — **"Applied Research" wraps to two lines on purpose**,
    because "Research" alone does not read as the section (same reason as the desktop nav).
    It stays visible under `prefers-reduced-motion`: it is navigation, not decoration.
  - **`vh` first, `svh` second** on `.scene` and `.brk`. They were written the other way round, so
    `vh` won everywhere and `svh` was dead code — the hero overshot the visible viewport as the
    mobile URL bar retracted. Do not "tidy" the duplicate declarations; the pair is the fallback.
  - **Never write a bare `1fr` in a mobile collapse rule.** `1fr` is `minmax(auto,1fr)` and honours
    the item's content minimum; one `.prow` item refused to shrink and dragged the document 27px
    past the screen. All six collapse rules use `minmax(0,1fr)`.
  - **`scroll-margin-top` on the section targets**, set from `--navh`. There was none anywhere, so
    with a sticky nav every anchor landed with its heading underneath it.
- Smaller mobile fixes, same date: `.job-when` wraps below 400px (the date pill could not fit
  320px and, being `nowrap`, widened the document); `.fcols` holds two columns down to 360px rather
  than dropping to one below 480px (one column ran the footer to three screens); `.ann a` is
  `nowrap` so "Get in touch →" keeps its arrow; skill separators use `&nbsp;<i>&middot;</i> ` so a
  `·` never opens a wrapped line.
- **Verified at 320 / 360 / 390 / 414 / 768 / 1440** with headless Chrome — zero horizontal
  overflow at every one, tab bar absent at 1440, all four canvases resizing, waveform still
  playing. Re-run that sweep after any layout change; the probe scripts were scratch, but the
  check is `document.documentElement.scrollWidth > clientWidth` at each width.
- **The page's `<title>` is `Dhanush Rathinavelu — Data Scientist`** (2026-08-22). It used to be
  `Blueprint`, the design codename, which is what the browser tab showed on the live site. The
  codename now survives only as the *Artifact's* name — see the build-artifact rule below.
- **`public/favicon.svg` and `public/og-cover.jpg` must stay `.svg` and `.jpg`.**
  `.gitignore:83` is `public/*.png`, so a PNG icon or preview image is silently never committed and
  404s in production with no error anywhere. Do not "upgrade" either to PNG.
- **Regenerate `og-cover.jpg` from `public/scene-night.webp`, never from `public/scene_night.png`.**
  The `.webp` plates are the de-watermarked ones; the full-res PNG sources still carry the SynthID
  star, which would then appear in every shared link preview. 1200×630, centre-crop to 1.905:1,
  JPEG q82 — currently 122 KB.
- **`og:url`, `og:image` and the canonical link hardcode `https://dhanushrv.vercel.app/`.** Open
  Graph requires absolute URLs, so these cannot be relative. **If a custom domain is ever added,
  all four must be updated** or every link preview keeps pointing at the vercel.app host.
- **The favicon is a drawn path, not `<text>`.** A favicon cannot rely on Space Grotesk being
  installed wherever it renders, so the "D" is a single `fill-rule="evenodd"` path over a
  `#5AAFFF` rounded square. Verified legible at 16px.
- **No rebuild is pending.** The work now is content and design edits to `design/mockup.html`,
  copied to `public/mockup.html`. Going fully static — dropping Next entirely — is the one
  open structural idea; it needs Vercel's framework preset changed in the dashboard, which is
  not in this repo, so it must be done deliberately and not as a side effect.

## Rules

- **The React port is CANCELLED, and the static page is the architecture** (2026-08-22). Do not
  re-propose it. `components/`, `hooks/`, `lib/`, `app/globals.css`, `tailwind.config.js` and
  `postcss.config.js` were deleted — 2,298 lines — along with framer-motion, lucide-react,
  tailwindcss, autoprefixer, postcss, and then the whole TypeScript/ESLint toolchain.
  Direct dependencies went 14 → 3, `node_modules` 335 → 19 packages, the lockfile 6,032 → 427
  lines, `npm audit` 13 → 2.
  **Why**, so it is not relitigated: `package.json` was written 2025-08-29 and never touched again,
  and within a year every one of its 14 dependencies was behind — Next 14→16, React 18→19,
  Tailwind 3→4, framer-motion 10→13. The static page needed nothing in that same year; its only
  external runtime dependency is Google Fonts. And the page is the wrong shape for React: 600 of
  its ~1,670 lines are canvas drawing, rAF loops and IntersectionObservers, which in React become
  `useEffect`/`useRef` fighting the render cycle.
  React would be the right answer the day this grows a blog, per-project routes or forms. It has
  none of those.
- **`app/layout.jsx` and `app/page.jsx` are stubs and must stay.** The App Router needs a root
  layout and at least one route or `next build` fails. Neither renders — the `beforeFiles` rewrite
  runs ahead of them. Do not put content in them.
- **The rewrite in `next.config.js` is PERMANENT.** The old rule said to delete it and
  `public/mockup.html` when the port landed; there is no port, so both stay for good. The rewrite
  is the only reason the site works — treat it as load-bearing.
- **Two `npm audit` findings remain, both against `next` itself**, needing Next 16 (breaking).
  Left deliberately. They are largely self-hosting concerns and this deploy is one static file
  behind one rewrite. Fix as its own change, with the live site re-verified after.
- **`main` is the deployed branch.** It was merged from `design/blueprint` on 2026-08-22 to put the
  new design live. Before that the standing rule was never to touch it; now, treat a push to `main`
  as a production deploy and get explicit sign-off first.
- **`public/*.png` is gitignored.** The scene source plates are ~36 MB. Only the optimised
  `.webp` files ship. Never commit the PNGs — it is irreversible once in history.
- **`design/mockup.html` references `/scene-*.webp` from `public/`.** Do not re-inline them as
  base64; that took the file from 67 KB to 707 KB.
- **The page has two forms — do not confuse them.** The repo source stays lean with root-absolute
  `/x.webp` paths. The published Artifact **must** inline all eight images as base64 (its CSP blocks
  external hosts and there is no `public/` to serve from), which is why it is ~1.4 MB. Build it with
  `node design/build-artifact.mjs <out>` — never by hand, and never into the repo source.
- **The mockup is published at** `https://claude.ai/code/artifact/4b72e721-5d11-405c-8c50-022358b087a1`
  (title `Blueprint`). Always republish by passing that URL, or a second artifact is created.
  **`build-artifact.mjs` rewrites the title back to the artifact's name on the way out**, from a
  source→title map (`mockup.html`→`Blueprint`, `mockup-yc.html`→`Blueprint Light`,
  `mockup-lede.html`→`Lede Lab`), overridable with `--title=`. Without that the artifact would be
  renamed to the site's title on the next republish. It also strips the `og:`/`twitter:` block,
  the canonical link and the favicon link, which are all dead references inside an artifact.
- **`design/mockup-yc.html` is an exploration, not the design.** A YC-startup-register variant of the
  same content — white, near-monochrome, one indigo accent, no photography, typographic hero, scene
  breaks reduced to `.band`. Published separately as `Blueprint Light`,
  `https://claude.ai/code/artifact/03d03290-ec71-4424-a1a9-93fad38d4ff4`. **Blueprint remains the
  locked, shipping design.** Build the variant with
  `node design/build-artifact.mjs <out> --src=design/mockup-yc.html`.
- **`public/mockup.html` IS THE DEPLOYED SITE** as of 2026-08-22 — do **not** delete it. Earlier
  sessions treated it as scratch and removed it after previewing; that rule is reversed.
  `next.config.js` rewrites `/` to it in `beforeFiles`, which runs ahead of Next's route handlers so
  it beats `app/page.jsx` (an `afterFiles` rewrite would silently lose). **It is a copy** — edit
  `design/mockup.html`, then `cp design/mockup.html public/mockup.html`, or the two drift.
  When the React port lands, delete the rewrite and this copy together.
- **To review locally:** `npm run build && npm start`, then `localhost:3000`. Use a production
  build — rewrites and static-file resolution differ from `npm run dev`.
- When the design changes, update `design/mockup.html` and README together so they cannot drift.
- **Keep this file current.** Before ending any session that moved state — branch, phase, a
  decision settled, a question answered, an issue fixed — update the relevant section here and
  commit it. This file does not update itself, and a stale one is worse than none: the next
  session will act on it without questioning it.

## Settled — do not re-propose

These were tried and rejected for concrete reasons. Re-suggesting them wastes a cycle.

- **Translucent / frosted content panels.** They washed out the text *and* obscured the scene.
  Panels are opaque.
- **A palette that animates from night to day on scroll.** Halfway through, surfaces and text
  converge on the same mid-grey (`rgb(134,137,144)` on `rgb(123,139,159)`, ~1.05:1) and the page
  becomes unreadable. One fixed palette. The photographs carry the time-of-day story alone.
- **Procedurally drawn city / sky / room.** Replaced by real photographs. Canvas now draws only
  what a still cannot do: rain, running water beads, grain.
- **Clone-patching the watermark.** It pulled a window mullion in from the left and looked worse
  than the watermark. The plates are cropped instead — right 10.8%, identically on all three.
- **Austere monochrome editorial minimalism.** Explored across three earlier directions and
  rejected. The brief is a vivid product-site register, referenced to razorpay.com.

## Known issues

- `README.md` still describes an "optional ambient rain toggle" in its Motion section; the ambient
  rain was removed entirely. Not yet corrected.

*(The previous list here — `globals.css` killing motion below 768px, `tailwind.config.js` pointing
at a bare `'Inter'`, `Contact.tsx` having no dark variants, six dead `'#'` links, the duplicated
`itemVariants`/`containerVariants` pair — is gone: every one of those files was deleted with the
React app on 2026-08-22.)*
