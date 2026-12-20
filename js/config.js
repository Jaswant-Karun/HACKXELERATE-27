/**
 * HackXelerate 2027 — Central Configuration & Content Registry
 * All editable event values, registration URL, rulebook, logos, video, and audio settings live here.
 * Unannounced fields use null and render as "To Be Announced" in the UI.
 */
window.HX27_CONFIG = {
  registrationUrl:
    "https://dossier.events/event/01a225f5-079e-7592-a199-fd4dee6158ae?src=copy",

  unannouncedLabel: "To Be Announced",

  eventDetails: {
    eventName: "HackXelerate 2027",
    organizer: "Department of Computer Science and Business Systems",
    institution: "KPR Institute of Engineering and Technology",
    location: "Coimbatore, Tamil Nadu",
    eventType: "National Level Hackathon",
    participation: "Open to all academic streams and years",
    // Unannounced details remain null until officially confirmed
    eventDate: null,
    registrationDeadline: null,
    registrationFee: null,
    prizes: null,
  },

  rulebook: {
    path: "assets/docs/HackXelerate-2027-Rulebook.pdf",
    filename: "HackXelerate-2027-Rulebook.pdf",
    fileExists: true,
  },

  // Set paths (e.g. "assets/images/logos/kpriet-logo.png") once genuine logos are supplied
  logos: {
    kpriet: null,
    csbs: null,
  },

  // Hero video & past-event gallery settings
  media: {
    heroVideoEnabled: false,
    heroVideo: "assets/videos/hero-background.mp4",
    heroFallback: "assets/images/hero-fallback.jpg",
    enableVideos: false,
    // Populate with real clips when uploaded:
    // { year: "2026", title: "HackXelerate 2026 Highlights", src: "assets/videos/past-events/past-2026.mp4", poster: "assets/images/hero-fallback.jpg" }
    pastEventVideos: [],
  },

  // Set to "assets/audio/theme.mp3" once an authorized audio track is uploaded
  audioSrc: null,
};
