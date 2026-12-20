# HackXelerate 2027 — Asset & Media Integration Guide

All asset directories are pre-structured inside `assets/` so you can drop in media files cleanly without broken references.

## 1. Integrated Assets (Already Present)
- `assets/images/hero-fallback.jpg` — Hero full-screen background image (`1437x787`)
- `assets/images/banners/about-castle.jpg` — About section castle visual (`1342x687`)
- `assets/images/banners/iron-throne.jpg` — Registration section Iron Throne backdrop (`1467x822`)
- `assets/images/kingdom-map.webp` — Westeros parchment map backdrop in `#event-journey`
- `assets/docs/HackXelerate-2027-Rulebook.pdf` — Official 2027 Rulebook PDF (`rulebook.fileExists: true` in `js/config.js`)
- `assets/images/*.svg` — Built-in heraldic crest, favicon, and fallback SVG visuals

## 2. How to Add the Hero Video
1. Place your muted MP4 loop at `assets/videos/hero-background.mp4` (recommended: H.264, `1080p` max, `<= 8 MB`).
2. In `js/config.js`, set:
   ```js
   media: {
     heroVideoEnabled: true,
     ...
   }
   ```
   When `prefers-reduced-motion: reduce` is enabled on a visitor's device, the site automatically keeps `hero-fallback.jpg` static without autoplaying video.

## 3. How to Add Past-Event Videos (Chronicle Vault)
1. Place real MP4 highlight clips inside `assets/videos/past-events/` (for example `past-2026.mp4`).
2. In `js/config.js`, set `enableVideos: true` and list each clip in `pastEventVideos`:
   ```js
   enableVideos: true,
   pastEventVideos: [
     {
       year: "2026",
       title: "HackXelerate 2026 Highlights",
       src: "assets/videos/past-events/past-2026.mp4",
       poster: "assets/images/hero-fallback.jpg"
     }
   ]
   ```

## 4. How to Add Official Logos
1. Save official transparent PNG/SVG/WebP crests at:
   - `assets/images/logos/kpriet-logo.png`
   - `assets/images/logos/csbs-logo.png`
2. In `js/config.js`, set:
   ```js
   logos: {
     kpriet: "assets/images/logos/kpriet-logo.png",
     csbs: "assets/images/logos/csbs-logo.png"
   }
   ```

## 5. How to Add Optional Ambient Audio
1. Place an authorized MP3 track at `assets/audio/theme.mp3`.
2. In `js/config.js`, set `audioSrc: "assets/audio/theme.mp3"`. The header Sound toggle appears automatically and starts playback only after user interaction.

## 6. How to Replace the Rulebook PDF
- Replace `assets/docs/HackXelerate-2027-Rulebook.pdf` with the updated PDF (keeping the same filename) or update `rulebook.path` and `rulebook.filename` in `js/config.js`.
