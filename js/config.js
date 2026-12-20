/**
 * HackXelerate 2027 — Central Configuration & Content Registry
 * All official event details, prize breakdown, participant benefits, registration URL,
 * rulebook, logos, video, and audio settings are managed centrally here.
 */
window.HX27_CONFIG = {
  registrationUrl:
    "https://dossier.events/event/01a225f5-079e-7592-a199-fd4dee6158ae?src=copy",

  unannouncedLabel: "To Be Announced",

  eventDetails: {
    eventName: "HACKXELERATE ’27",
    organizer: "Department of Computer Science and Business Systems (CSBS)",
    institution: "KPR Institute of Engineering and Technology",
    venue: "KPR Institute of Engineering and Technology, Coimbatore",
    venueUpper: "KPR INSTITUTE OF ENGINEERING AND TECHNOLOGY, COIMBATORE",
    location: "Coimbatore, Tamil Nadu",
    eventType: "National Level Hackathon",
    participation: "Open to all academic streams and years",

    // Confirmed Dates & Registration Fee
    startDate: "2027-02-02",
    endDate: "2027-02-03",
    datesDisplay: "2nd February 2027 – 3rd February 2027",
    datesShort: "2–3 FEBRUARY 2027",
    datesTitleCase: "2–3 February 2027",
    registrationFee: "₹600 per participant",
    registrationFeeShort: "₹600",
    registrationFeeHero: "REGISTRATION FEE: ₹600",

    // Editable Unannounced Fields (null renders as "To Be Announced")
    teamSize: null,
    registrationDeadline: null,

    // Confirmed Prize Pool & Breakdown (₹25,000 + ₹15,000 + ₹10,000 = ₹50,000)
    totalPrizePool: "₹50,000",
    prizes: {
      first: "₹25,000",
      second: "₹15,000",
      third: "₹10,000",
    },

    // Confirmed Registered Participant Benefits
    benefits: [
      "Participation Certificate",
      "Event T-Shirt",
      "Food",
      "Refreshments",
    ],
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
    pastEventVideos: [],
  },

  // Set to "assets/audio/theme.mp3" once an authorized audio track is uploaded
  audioSrc: null,
};
