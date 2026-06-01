# 🌌 DeltaOrbit Tech & Media – Cinematic Space Platform

An immersive, space‑themed single‑page experience designed for **DeltaOrbit Tech & Media**. The site blends brand storytelling with a high‑performance, cinematic background featuring **metaball "meatball" animations**, a full‑screen dark overlay for text readability, and a 3D particle starfield that reacts to scroll and mouse movement.

---

## 🎬 Core Visual Features (updated today)

- **Metaball Animated Background** – Six organic blobs (cyan, magenta, violet, teal) drift, merge and split using CSS `blur` + `contrast` tricks, with individual `@keyframes` for varied paths.
- **Full‑Screen Semi‑Transparent Overlay** – A dark `rgba(0,0,0,0.45)` overlay now stretches across the entire hero (`position: absolute; inset: 0`) and centers the headline, sub‑headline and CTAs while preserving the animated background behind it.
- **Mouse‑Parallax** – The overlay container follows the cursor for a subtle depth effect.
- **Gradient & Grid Overlays** – Additional subtle gradients and a laser‑grid overlay enhance the sci‑fi vibe.

### Header & Branding
- **Logo** – Height set to **48 px** with a **4 px gap** to the site title for balanced spacing (`Header.jsx`).
- **Favicon** – Added a crisp **512 × 512 px** `dol.png` favicon linked in `index.html`.

---

## 🛠️ Technology Stack

- **Core**: React 19 + Vite
- **Animations & Physics**: Framer Motion, CSS keyframes, `blur`/`contrast` tricks for metaballs
- **Icons**: Lucide React
- **Styling**: Vanilla CSS with custom variables, glass‑morphism overlays, responsive design
- **Audio**: Web Audio API (preloader chime, ambient synths)
- **SEO**: Optimized OG tags, meta descriptions, semantic HTML

---

## 📂 Project Directory (relevant files)

```
DeltaOrbit-main/
├─ public/               # Static assets (logo, favicon, etc.)
├─ src/
│  ├─ components/
│  │  ├─ Header.jsx      # Logo size & spacing adjustments
│  │  ├─ Hero.jsx        # Metaball background, full‑screen overlay, text content
│  │  └─ …               # Other UI components (IntroPreloader, CyberCanvas, …)
│  ├─ index.css          # Global styles, keyframes for metaballs & grid
│  ├─ App.jsx            # Layout & routing
│  └─ main.jsx           # React entry point
├─ index.html            # Linked 512 px favicon
├─ README.md             # ← this file (updated)
└─ package.json
```

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start dev server (default http://localhost:5174)
npm run dev

# Build production bundle
npm run build
```

---

## 📈 Future‑Proof Checklist (already ✅)
- [x] Natural scroll‑linked starfield acceleration
- [x] Full‑screen dark overlay for readability
- [x] Metaball "meatball" animation with mouse parallax
- [x] Logo size & high‑resolution favicon
- [x] Responsive layout and accessible semantics

---

*DeltaOrbit Tech & Media – Powering Brands, Building Futures.*
