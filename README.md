# Dhanush Rathinavelu — Portfolio

> Fine-tuning speech models, building LLM observability layers, and shipping multilingual AI pipelines at production scale.

**Live**: [https://dhanushrv.vercel.app](https://dhanushrv.vercel.app) · **GitHub**: [Rvdhanush/Personal_Portfolio](https://github.com/Rvdhanush/Personal_Portfolio)

---

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS — `darkMode: 'class'` |
| Animations | Framer Motion |
| Icons | Lucide React |
| Language | TypeScript (strict) |
| Deployment | Vercel (auto CI/CD from main) |

---

## Project Structure

```
PORTFOLIO/
├── app/
│   ├── globals.css           # Global styles, Tailwind, mobile overrides
│   ├── layout.tsx            # Root layout — ScrollProgressBar, Navigation, MobileBottomNav
│   └── page.tsx              # Main page, scroll-based section tracking
├── components/
│   ├── Navigation.tsx        # Desktop/tablet nav + dark mode toggle (transparent on mobile)
│   ├── MobileBottomNav.tsx   # Fixed bottom bar (mobile only) + floating scroll-to-top
│   ├── ScrollProgressBar.tsx # 3px scroll progress bar at top (z-60)
│   ├── Hero.tsx              # Hero — Open to Work badge, resume download, Web Share
│   ├── About.tsx             # About — professional summary, What I'm Building Now card
│   ├── Skills.tsx            # Skills — 4 categories, uniform blue styling
│   ├── Experience.tsx        # Experience — InCruiter (current) + Schnell Energy
│   ├── Projects.tsx          # Projects — Show More/Less on mobile, 10 projects
│   ├── Leadership.tsx        # FOSS Club leadership
│   ├── Certifications.tsx    # Professional certifications
│   ├── Contact.tsx           # Contact — copy email button (mobile), social links
│   └── Footer.tsx            # Footer — quick links, scroll to top
├── hooks/
│   └── useMobile.ts          # Viewport detection hook + animation config
├── public/
│   └── Dhanush_Rathinavelu .pdf   # Resume (latest)
├── tailwind.config.js        # darkMode: 'class', custom colors, fonts, keyframes
├── tsconfig.json
└── next.config.js
```

---

## Features

**Content**
- Two internships: InCruiter (Nov 2025–Present, Bengaluru) + Schnell Energy (Jul–Dec 2024)
- 10 projects with GitHub links, impact metrics, and tech tags
- Skills across 4 categories — updated to include VAPI, DSPy, Structlog, Whisper, LoRA/PEFT, YOLOv8, Prometheus, Grafana, Loki, Pinecone and more
- 5 certifications, FOSS Club leadership section

**Desktop & Tablet**
- Sticky navbar with smooth scroll and active section highlighting
- Framer Motion section animations (`whileInView`, `amount: 0.05`, `-80px margin`)
- Dark / light mode toggle persisted to `localStorage`
- Scroll progress bar

**Mobile (primary focus)**
- Fixed bottom navigation bar — Home · Skills · Experience · Projects · Contact
- Floating scroll-to-top button (appears after 400px scroll, sits above bottom bar)
- All Framer Motion animations disabled via CSS — sections render instantly
- "Open to Opportunities" pulsing green badge in hero
- Web Share API button — triggers native share sheet (clipboard fallback)
- Projects collapsed to 4 cards with Show More / Show Less toggle
- One-tap copy email button in Contact section
- Transparent navbar on mobile — dark mode toggle floats in top-right corner
- iOS safe-area inset support on bottom nav

**Dark Mode**
- Tailwind `darkMode: 'class'` — toggled by sun/moon button in navbar
- Preference saved in `localStorage`, read before first paint (no flash)
- Falls back to system preference (`prefers-color-scheme`) on first visit

---

## Getting Started

```bash
git clone https://github.com/Rvdhanush/Personal_Portfolio.git
cd Personal_Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Build for production**
```bash
npm run build
npm run start
```

---

## Updating Content

| What | File |
|------|------|
| Hero tagline / resume file | `components/Hero.tsx` |
| About summary / current work | `components/About.tsx` |
| Experience entries | `components/Experience.tsx` |
| Projects | `components/Projects.tsx` |
| Skills | `components/Skills.tsx` |
| Contact details | `components/Contact.tsx`, `components/Footer.tsx` |
| Resume PDF | `public/` — update filename in `Hero.tsx` href |

---

## Deployment

Push to `main` → Vercel builds and deploys automatically (~2 min).
No `vercel.json` needed — default settings work.

---

## Contact

**Dhanush Rathinavelu**
- Email: [veludhanush93@gmail.com](mailto:veludhanush93@gmail.com)
- LinkedIn: [dhanush-rathinavelu-365b3b184](https://www.linkedin.com/in/dhanush-rathinavelu-365b3b184/)
- GitHub: [Rvdhanush](https://github.com/Rvdhanush)
- Portfolio: [dhanushrv.vercel.app](https://dhanushrv.vercel.app)
