# Aleem Akinyoola — Portfolio

Personal portfolio for **Aleem Akinyoola**, Product Designer & Design Engineer (Abuja, Nigeria).

Single-page React app built around a "lanyard ID badge + architectural grid" concept: a sticky
credential badge on the left, a WebGL halftone-scanline header with an infinite marquee, and a
stream of case-study cards filtered by discipline.

## Stack

| | |
|---|---|
| Framework | React 19 + Vite 8 |
| Motion | framer-motion |
| 3D / shader | three.js + @react-three/fiber (code-split) |
| Icons | lucide-react |
| Styling | One hand-authored global stylesheet (`src/index.css`) — no CSS framework |
| Linting | oxlint |

## Getting started

```bash
npm install
```

```bash
npm run dev
```

| Script | Purpose |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

## Environment

The contact form posts to [Formspree](https://formspree.io). Copy the example file and add your
form ID — without it, submissions will fail and the form shows a `mailto:` fallback.

```bash
cp .env.example .env.local
```

```
VITE_FORMSPREE_ID=your_form_id
```

## Notable behaviour

- **⌘K / Ctrl+K** opens a command palette for jumping to any tab, case study, or action.
- **Six runtime palettes** — the Taste Crafting Studio (palette FAB, bottom-right) rewrites Radix
  colour scales onto `document.documentElement` as CSS custom properties.
- **Intro choreography** plays once per session (`sessionStorage`), and is disabled under
  `prefers-reduced-motion` along with the marquee and shader animation.
- **Case-study content** lives in `src/data/portfolioData.js` — add a project there and it appears
  under its `category` tab and in the command palette automatically.

## Structure

```
src/
├── App.jsx                  # Layout, palette tokens, modal + overlay state
├── index.css                # Entire design system (~2.3k lines)
├── components/              # Badge, header, tabs, cards, overlays
├── data/portfolioData.js    # Case-study content
└── utils/
    ├── downloadCV.js        # Client-side ATS résumé generator
    ├── useModalBehavior.js  # Escape / focus trap / scroll lock
    └── useScrambleText.js   # Hover text-resolve effect
```

## Deployment

Static build — deploy `dist/` anywhere. Set `VITE_FORMSPREE_ID` in the host's environment
variables so the contact form works in production.
