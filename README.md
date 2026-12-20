# HackXelerate ’27 — Official Event Website

Official single-page static landing website for **HackXelerate 2027**, the annual national-level hackathon organized by the **Department of Computer Science and Business Systems (CSBS)** at **KPR Institute of Engineering and Technology (KPRIET)**, Coimbatore, Tamil Nadu.

- **Theme:** Game of Thrones (*Obsidian, Royal Gold, Dragon Red, Winter Blue & Ancient Parchment*)
- **Architecture:** 100% Static Frontend (HTML5, CSS3, Vanilla JavaScript — zero frameworks, zero backend, zero database, zero build step)
- **Registration Portal:** [Register on Dossier](https://dossier.events/event/01a225f5-079e-7592-a199-fd4dee6158ae?src=copy)

---

## Technologies Used

- **HTML5:** Semantic landmarks, accessible ARIA controls, Open Graph / Twitter metadata, and verified `schema.org` Event JSON-LD.
- **CSS3:** Design tokens (`tokens.css`), fluid `clamp()` typography (`Cinzel Decorative`, `Cinzel`, `Cormorant Garamond`, `Plus Jakarta Sans`), beveled Westeros frames, parchment scroll styling, atmospheric fog layers, keyboard focus states, and `prefers-reduced-motion` / mobile performance rules.
- **Vanilla JavaScript:** Modular `defer` scripts for sticky transparent-to-dark navigation, active section spy, mobile slide-out drawer, conditional ambient audio controller, collapsible **The King's Decree** rules accordion, single-open **Messages from the Maesters** FAQ accordion, scroll reveals (`IntersectionObserver`), desktop card tilt, Hero ember canvas, gallery lightbox, and centralized configuration hydration.

---

## Project Structure

```text
HACKXELERATE'27/
├── index.html                  # Root single-page site
├── vercel.json                 # Static Vercel caching & security headers
├── .gitignore                  # OS, editor, and Vercel ignore rules
├── ASSETS_GUIDE.md             # Detailed media & asset drop-in instructions
├── README.md                   # Documentation & deployment guide
├── css/
│   ├── tokens.css              # Palette, typography, bevels, spacing & motion tokens
│   ├── base.css                # Reset, atmospheric fog/grain, section seams & frames
│   ├── components.css          # Header, Hero, About, Summons, Banners, Chronicle, Journey, Decrees, FAQ, Throne CTA & Footer
│   └── animations.css          # Slow zoom, gold glow, fog drift, reveals & reduced-motion rules
├── js/
│   ├── config.js               # Centralized event info, Dossier URL, rulebook, logo, video & audio config
│   ├── navigation.js           # Sticky scroll transition, active section spy & mobile drawer
│   ├── audio.js                # Conditional ambient soundtrack toggle (hidden until audioSrc is set)
│   ├── rules.js                # The King's Decree collapsible accordion & Expand/Collapse All
│   ├── faq.js                  # Messages from the Maesters single-open FAQ accordion
│   ├── effects.js              # Scroll reveals, tilt, ember canvas, lightbox & progressive media slots
│   └── main.js                 # App bootstrap, event-detail hydration & rulebook download wiring
└── assets/
    ├── audio/                  # Optional theme.mp3 slot
    ├── docs/
    │   └── HackXelerate-2027-Rulebook.pdf
    ├── images/
    │   ├── banners/
    │   │   ├── about-castle.jpg
    │   │   └── iron-throne.jpg
    │   ├── gallery/            # Future event photos slot
    │   ├── hero/               # Additional hero artwork slot
    │   ├── houses/             # House sigils slot
    │   ├── logos/              # Optional official kpriet-logo.png & csbs-logo.png slots
    │   ├── hero-fallback.jpg
    │   ├── kingdom-map.webp
    │   ├── about-castle.webp
    │   ├── iron-throne.webp
    │   ├── crest-logo.svg
    │   ├── hero-backdrop.svg
    │   ├── realm-citadel.svg
    │   ├── iron-throne.svg
    │   └── maester-crest.svg
    └── videos/
        ├── hero/               # Optional hero video subfolder
        └── past-events/        # Future HackXelerate 2026 event videos slot
```

---

## How to Run Locally

1. **Using Python:**
   ```bash
   python -m http.server 4127
   ```
   Open `http://localhost:4127/` in your browser.

2. **Using Node.js:**
   ```bash
   npx serve .
   ```

3. **VS Code Live Server:** Right-click `index.html` and choose **Open with Live Server**.

---

## Configuration & Asset Updates

All editable event settings live in `js/config.js` (`window.HX27_CONFIG`):

- **Update Event Details:** Replace `null` values in `eventDetails` (`eventDate`, `registrationDeadline`, `registrationFee`, `prizes`) once officially announced. Any `null` field displays `"To Be Announced"`.
- **Update External Registration URL:** Update `registrationUrl` in `js/config.js` and the matching `href` values on the registration anchors in `index.html` (all anchors must keep `target="_blank" rel="noopener noreferrer"`).
- **Replace the Rulebook PDF:** Replace `assets/docs/HackXelerate-2027-Rulebook.pdf` (or update `rulebook.path` / `rulebook.filename` in `js/config.js`).
- **Add Hero Video:** Upload `assets/videos/hero-background.mp4` and set `media.heroVideoEnabled: true` in `js/config.js`.
- **Add Past-Event Videos:** Upload MP4 clips to `assets/videos/past-events/`, set `media.enableVideos: true`, and add entries to `media.pastEventVideos` in `js/config.js`.
- **Add Official Logos:** Upload `assets/images/logos/kpriet-logo.png` and `assets/images/logos/csbs-logo.png`, then set `logos.kpriet` and `logos.csbs` in `js/config.js`.
- **Add Optional Audio:** Upload `assets/audio/theme.mp3` and set `audioSrc: "assets/audio/theme.mp3"` in `js/config.js`. Playback starts only after user interaction.

See `ASSETS_GUIDE.md` for detailed media formatting and compression tips.

---

## How to Deploy to Vercel

No build step or output directory is required because `index.html` sits at the repository root.

1. Push your repository to GitHub (`git push origin main`).
2. Sign in to [Vercel](https://vercel.com/) and select **Add New → Project**.
3. Import your GitHub repository.
4. Set **Framework Preset** to `Other`, **Root Directory** to `./`, and leave **Build Command** and **Output Directory** empty.
5. Click **Deploy**. Vercel serves the static assets using the caching and security headers in `vercel.json`.
