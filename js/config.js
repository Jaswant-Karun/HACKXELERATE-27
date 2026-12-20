/**
 * HackXelerate 2027 — Central Configuration & Content Registry
 * Update editable fields below once the official 2027 Rulebook PDF & media assets arrive.
 */
window.HX27_CONFIG = {
  registrationUrl:
    "https://dossier.events/event/01a225f5-079e-7592-a199-fd4dee6158ae?src=copy",

  // Editable Royal Summons placeholders — replace "To Be Announced" once Rulebook PDF confirms dates/fees/prizes
  eventDetails: {
    eventName: "HackXelerate 2027",
    organizer: "Department of Computer Science and Business Systems",
    institution: "KPR Institute of Engineering and Technology",
    location: "Coimbatore, Tamil Nadu",
    eventType: "National Level Hackathon",
    participation: "Open to all academic streams and years",
    eventDate: "To Be Announced",
    registrationDeadline: "To Be Announced",
    registrationFee: "To Be Announced",
    prizes: "To Be Announced",
  },

  // Rulebook PDF path (verified present at assets/docs/HackXelerate-2027-Rulebook.pdf)
  rulebook: {
    path: "assets/docs/HackXelerate-2027-Rulebook.pdf",
    fileExists: true,
  },

  // Institutional logo slots (set paths once kpriet-logo.png / csbs-logo.png are uploaded)
  logos: {
    kpriet: null,
    csbs: null,
  },

  // Set audioSrc (e.g. "assets/audio/theme.mp3") once background track is uploaded
  audioSrc: null,

  // Hero background references are wired directly in index.html:
  //   assets/videos/hero-background.mp4  (video)
  //   assets/images/hero-fallback.jpg    (fallback image)
  // Past-event gallery clips activate once enableVideos is set to true:
  media: {
    enableVideos: false,
    heroVideo: "assets/videos/hero-background.mp4",
    heroFallback: "assets/images/hero-fallback.jpg",
    past2026Video: "assets/videos/past-events/past-2026.mp4",
    past2025Video: "assets/videos/past-events/past-2025.mp4",
    past2024Video: "assets/videos/past-events/past-2024.mp4",
  },
};
