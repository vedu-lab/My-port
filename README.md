# Vedant (`vedu-lab`) — DevSync Portfolio

A dark, electric-green DevSync-inspired developer portfolio built with **Vite + React + TypeScript + Tailwind CSS + Framer Motion**, live-synced with GitHub.

## Features

- **DevSync interface:** Matte dark canvas (`#0A0A0A`), electric green accents (`#B4FF39`), `// Section` mono labels, bold hero typography, expandable `(01)–(04)` focus accordion, and `01–03` workflow strip.
- **Live GitHub sync + snapshot fallback:** Pulls your public repositories from `api.github.com/users/vedu-lab/repos` (plus the `raonishanth2000-hub/aerogrid` collaboration repo) with a 10-minute `localStorage` cache and a baked-in snapshot fallback so it loads instantly even offline or rate-limited.
- **Featured projects:** Highlights **Zenith-Code**, **NotchX-Macos**, **Fairplay**, **AeroGrid**, and **Digital Detective** with custom UI previews and a slide-over **Project Drawer** (language breakdown, highlights, metadata, and live README preview).
- **Complete repository archive:** Filter by `All Repos`, `Original`, `Collaborations`, or `Forks`, filter by language, search, and sort by recency, stars, or name.

## Quick Commands

```bash
npm install
npm run dev      # Local dev server
npm run build    # Type-check and build dist/
npm run preview  # Preview production build
```

## Customize Your Details

Edit [`src/data/profile.ts`](./src/data/profile.ts) to update your bio, skills, or add optional links (`email`, `linkedinUrl`, `twitterUrl`, `resumeUrl`). Any filled-in fields automatically appear in the Hero, Stack, and Footer sections.
