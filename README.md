# HackXelerate ’27 — Official Event Website

Official single-page landing website for **HackXelerate 2027**, the annual national-level hackathon organized by the **Department of Computer Science and Business Systems (CSBS)** at **KPR Institute of Engineering and Technology (KPRIET)**, Coimbatore, Tamil Nadu.

- **Theme:** Game of Thrones (*Obsidian, Royal Gold, Dragon Red, Winter Blue & Ancient Parchment*)
- **Architecture:** 100% Static Frontend (zero backend, zero database, zero build step)
- **Registration Portal:** [Register on Dossier](https://dossier.events/event/01a225f5-079e-7592-a199-fd4dee6158ae?src=copy)

---

## Technologies Used

- **HTML5:** Semantic landmarks, accessible ARIA controls, Open Graph / Twitter metadata, and `schema.org` Event JSON-LD.
- **CSS3:** Modular design tokens (`tokens.css`), fluid `clamp()` typography (`Cinzel Decorative`, `Cinzel`, `Cormorant Garamond`, `Plus Jakarta Sans`), beveled Westeros frames, parchment scroll styling, atmospheric fog layers, and `prefers-reduced-motion` support.
- **Vanilla JavaScript:** Zero-dependency interactive modules for sticky transparent-to-dark navigation, mobile slide-out drawer, ambient soundtrack toggle, collapsible decree/FAQ accordions, scroll reveals (`IntersectionObserver`), desktop card tilt, Hero ember canvas, and gallery lightbox modal.

---

## Project Structure

```text
HACKXELERATE'27/
├── index.html                  # Root landing page (Hero, About, Royal Summons, Why Participate,
│                               # Chronicle, Competition Journey, King's Decree, FAQ, Throne CTA, Footer)
├── vercel.json                 # Static Vercel caching & security headers configuration
├── .gitignore                  # Git ignore rules for OS/editor/Vercel artifacts
├── ASSETS_GUIDE.md             # Quick reference for uploading PDF, videos, images & audio
├── README.md                   # Project documentation & deployment guide
├── css/
│   ├── tokens.css              # Color palette, medieval typography, bevels, spacing & motion tokens
│   ├── base.css                # Reset, atmospheric fog/grain, reusable Westeros frames & dividers
│   ├── components.css          # Header, Hero, About, Summons, Banners, Journey, Decrees, FAQ & Footer
│   └── animations.css          # Slow zoom, gold glow, fog drift, reveals & mobile/reduced-motion rules
├── js/
│   ├── config.js               # Editable event details (dates/fees/prizes), rulebook & media flags
│   ├── navigation.js           # Sticky scroll transition, active scroll spy & mobile drawer
│   ├── audio.js                # Ambient soundtrack toggle with localStorage persistence
│   ├── rules.js                # The King's Decree collapsible accordion & Expand/Collapse All
│   ├── faq.js                  # Messages from the Maesters single-open FAQ accordion
│   ├── effects.js              # Scroll reveals, tilt, ember canvas, lightbox & media fallbacks
│   └── main.js                 # App initialization & dynamic event-detail/rulebook link syncing
└── assets/
    ├── audio/                  # Optional ambient theme soundtrack (theme.mp3)
    ├── docs/
    │   └── HackXelerate-2027-Rulebook.pdf  # Official 2027 Rulebook PDF (integrated)
    ├── images/
    │   ├── banners/            # Integrated section visuals (about-castle.jpg, iron-throne.jpg)
    │   ├── gallery/            # Future previous-year event photos
    │   ├── hero/               # Additional hero artwork slot
    │   ├── houses/             # House/kingdom sigil assets slot
    │   ├── logos/              # Optional official college (kpriet-logo.png) & CSBS (csbs-logo.png) crests
    │   ├── hero-fallback.jpg   # Integrated Hero full-screen fallback image
    │   ├── kingdom-map.webp    # Westeros map backdrop for The Path to the Iron Throne
    │   ├── about-castle.webp   # Optional Winterfell castle WebP asset
    │   ├── iron-throne.webp    # Optional Throne Room WebP asset
    │   ├── hero-backdrop.svg   # Default SVG fallback layer
    │   ├── realm-citadel.svg   # Default SVG castle fallback
    │   ├── iron-throne.svg     # Default SVG Iron Throne fallback
    │   ├── crest-logo.svg      # HackXelerate '27 crest & favicon
    │   └── maester-crest.svg   # Maesters FAQ emblem
    └── videos/
        ├── hero-background.mp4 # Pending Hero video (auto-activates over hero-fallback.jpg when uploaded)
        └── past-events/        # Pending 2026 highlight clips (enable via js/config.js)
```

---

## How to Run Locally

Because the site uses pure HTML5, CSS3, and classic `defer` Vanilla JS without a bundler:

1. **Using Python (recommended):**
   ```bash
   python -m http.server 4127
   ```
   Then open `http://localhost:4127/` in your browser.

2. **Using Node.js (`npx serve`):**
   ```bash
   npx serve .
   ```

3. **VS Code Live Server:** Right-click `index.html` and select **Open with Live Server**.

---

## How to Deploy to Vercel

This project requires **no build command** and **no output subfolder** because `index.html` sits at the repository root.

### Option A: Deploy via GitHub + Vercel Dashboard (Recommended)
1. Push your committed changes to your GitHub repository (`git push origin main`).
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the project settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty)*
5. Click **Deploy**. Vercel will serve `index.html`, `css/`, `js/`, and `assets/` directly from the edge CDN using the headers defined in `vercel.json`.

### Option B: Deploy via Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

---

## Asset Replacement Instructions

1. **Hero Video & Fallback Image:**
   - Upload your Game of Thrones video to `assets/videos/hero-background.mp4` (recommended: H.264 `.mp4`, muted, `<= 8 MB`).
   - Upload your hero fallback image to `assets/images/hero-fallback.jpg` (or `.webp`; update `index.html` if changing extension).
2. **Section Artwork & Institutional Logos:**
   - About castle photo: `assets/images/banners/about-castle.jpg`
   - Iron Throne CTA visual: `assets/images/banners/iron-throne.jpg`
   - College logo: `assets/images/logos/kpriet-logo.png`
   - CSBS department logo: `assets/images/logos/csbs-logo.png`
   - All slots automatically replace the built-in SVG placeholders when uploaded.
3. **Past Edition Clips & Gallery Photos:**
   - Place clips at `assets/videos/past-events/past-2026.mp4`, `past-2025.mp4`, and `past-2024.mp4`, then set `media.enableVideos: true` in `js/config.js`.
4. **Official Rulebook PDF & Event Details:**
   - Save the PDF as `assets/docs/HackXelerate-2027-Rulebook.pdf` and set `rulebook.fileExists: true` in `js/config.js`.
   - Update `eventDate`, `registrationDeadline`, `registrationFee`, and `prizes` inside `HX27_CONFIG.eventDetails` in `js/config.js` once announced.
5. **Ambient Soundtrack (Optional):**
   - Save an `.mp3` loop as `assets/audio/theme.mp3` and set `audioSrc: "assets/audio/theme.mp3"` in `js/config.js`.
