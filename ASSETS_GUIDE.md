# HackXelerate 2027 — Organized Asset Upload Locations

All asset directories are pre-structured so you can drop in your media files without breaking layouts or hunting for paths:

## 1. Official Rulebook PDF
- `assets/docs/HackXelerate-2027-Rulebook.pdf`
- Once uploaded, set `rulebook.fileExists: true` in `js/config.js` (and we will update the countdown target date, tracks, prize pool, 2-day agenda, rules, FAQs, and coordinators from your PDF).

## 2. Videos
- `assets/videos/hero-background.mp4` — Main Game of Thrones full-screen hero background video (auto-activates when uploaded)
- `assets/videos/past-events/past-2026.mp4` — HackXelerate 2026 highlight clip
- `assets/videos/past-events/past-2025.mp4` — HackXelerate 2025 highlight clip
- `assets/videos/past-events/past-2024.mp4` — HackXelerate 2024 highlight clip
- Once past-event videos are uploaded, set `media.enableVideos: true` in `js/config.js`.

## 3. Images & Logos (Organized by Section)
- `assets/images/hero-fallback.jpg` — Hero fallback background image displayed whenever `hero-background.mp4` is unavailable (auto-activates when uploaded)
- `assets/images/logos/` — Official college (`kpriet-logo.png`) and department (`csbs-logo.png`) crests auto-activate in the footer when uploaded
- `assets/images/hero/` — Additional Game of Thrones hero artwork
- `assets/images/houses/` — Great Houses banners / sigils
- `assets/images/gallery/` — Previous year photos and video thumbnails
- `assets/images/banners/` — Section artwork (`about-castle.jpg` for About, `iron-throne.jpg` for the Registration section), Maester, and Finale visuals
- Current temporary SVG heraldic placeholders live in `assets/images/*.svg` so the layout renders cleanly before upload.
- **Performance Tip:** Convert heavy `.png`/`.jpg` photos to `.webp` (keeping hero/gallery files under ~300–500 KB) and compress `.mp4` videos (H.264, `1080p` max, muted, ~2–6 MB) with matching poster images.

## 4. Background Soundtrack
- `assets/audio/theme.mp3` — Optional ambient medieval/GoT audio loop
- Once uploaded, set `audioSrc: "assets/audio/theme.mp3"` in `js/config.js`.
