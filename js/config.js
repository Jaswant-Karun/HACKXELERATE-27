/**
 * HackXelerate 2027 — Central Configuration & Content Registry
 * Update values here once the official 2027 Rulebook PDF & media assets arrive.
 */
window.HX27_CONFIG = {
  registrationUrl:
    "https://dossier.events/event/01a225f5-079e-7592-a199-fd4dee6158ae?src=copy",

  // Editable Royal Summons placeholders — replace "To Be Announced" once Rulebook PDF is provided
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

  // Set ISO timestamp (e.g. "2027-04-09T09:00:00+05:30") once dates are confirmed in Rulebook PDF
  eventStartISO: null,
  eventDateBadgeText:
    "On-Campus • KPR Institute of Engineering and Technology • Dates TBA via Rulebook",

  // Rulebook PDF path (set fileExists: true once assets/docs/HackXelerate-2027-Rulebook.pdf is added)
  rulebook: {
    path: "assets/docs/HackXelerate-2027-Rulebook.pdf",
    fileExists: false,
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

  // Agenda structure (populate exact times & milestones from 2027 Rulebook PDF)
  agenda: {
    day1: {
      dateLabel: "Day 1 • Dates TBA",
      events: [
        {
          time: "Morning",
          title: "Arrival, Verification & Registration",
          note: "Squad check-in, ID verification, and workspace allocation at KPRIET.",
        },
        {
          time: "Forenoon",
          title: "Inauguration & Opening Decree",
          note: "Welcome address by Department of CSBS, theme briefing, and rules walkthrough.",
        },
        {
          time: "Midday",
          title: "Hackathon Kickoff & Midday Feast",
          note: "Teams begin prototyping their core architecture across chosen Houses.",
        },
        {
          time: "Afternoon",
          title: "Round One Evaluation & Screening",
          note: "First mentor & jury checkpoint assessing problem fit and technical approach.",
        },
        {
          time: "Evening & Night",
          title: "Round Two Overnight Build",
          note: "Shortlisted squads advance into deep engineering, mentorship, and dinner.",
        },
      ],
    },
    day2: {
      dateLabel: "Day 2 • Dates TBA",
      events: [
        {
          time: "Early Morning",
          title: "Final Sprint & Code Freeze Prep",
          note: "Integration testing, deployment hardening, and breakfast break.",
        },
        {
          time: "Forenoon",
          title: "Round Two Live Jury Demos",
          note: "Teams present working prototypes, business value, and technical depth.",
        },
        {
          time: "Afternoon",
          title: "Valedictory & Crowning Ceremony",
          note: "Announcement of winners, prize distribution, and closing celebration.",
        },
      ],
    },
  },
};
