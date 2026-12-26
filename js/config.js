/**
 * HackXelerate 2027 — Central Configuration & Content Registry
 * All official event details, countdown target (IST), registration URL,
 * rulebook, logos, video, and audio settings are managed centrally here.
 */
window.HX27_CONFIG = {
  registrationUrl:
    "https://dossier.events/event/01a29bec-b8af-7c35-bf4e-e53da13b5411?src=copyintegret",

  // Official Countdown Target: 2 February 2027, 00:00:00 India Standard Time (IST)
  countdownTarget: "2027-02-02T00:00:00+05:30",
  countdownCompleteText: "THE BATTLE HAS BEGUN.",
  abstractDeadline: "2027-01-20T23:59:59+05:30",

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
    teamSize: "2–4 members",
    registrationDeadline: "20th January 2027",
  },

  contacts: [
    { name: "Yazhini M", phone: "+91 9845266374", tel: "+919845266374" },
    { name: "Nethra L", phone: "+91 9345833594", tel: "+919345833594" },
    { name: "Dharaneesh T R", phone: "+91 7200892702", tel: "+917200892702" },
  ],

  rulebook: {
    path: "assets/docs/KPRIET_Hackathon_Rulebook_Futura.pdf",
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
  audioSrc: "assets/music/GOT BACKGROUND.m4a",
};
