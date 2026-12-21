/**
 * HackXelerate 2027 — THE ROYAL MYSTERY Investigation Board
 * Draws live SVG crimson connecting threads between pin anchors,
 * illuminates clue chains on hover/focus, and manages Case Dossier inspection.
 */
(function () {
  const DOSSIERS = {
    "doc-1": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT I",
      title: "THE ROYAL SUMMONS",
      body: "HackXelerate 2027 is the annual national-level hackathon organized by the Department of Computer Science and Business Systems at KPR Institute of Engineering and Technology.",
      points: [
        "Open to passionate student innovators across all academic streams and years.",
        "Focused on collaboration, bold ideation, and technology-driven problem solving.",
        "Organized in Coimbatore, Tamil Nadu by Department of CSBS, KPRIET.",
      ],
      jumpHref: "#about",
      jumpLabel: "Explore Kingdom Section",
      showRegister: false,
    },
    "doc-2": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT II",
      title: "THE KINGDOM'S CHALLENGE",
      body: "Two days of high-stakes innovation at KPR Institute of Engineering and Technology, Coimbatore on 2–3 February 2027.",
      points: [
        "Event Dates: 2nd February 2027 – 3rd February 2027",
        "Venue: KPR Institute of Engineering and Technology, Coimbatore",
        "Registration Fee: ₹600 + taxes per participant",
        "Team Size: To Be Announced (official updates sent to team leaders)",
      ],
      jumpHref: "#event-details",
      jumpLabel: "View Event Summons",
      showRegister: true,
    },
    "doc-3": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT III",
      title: "THE BATTLE BEGINS",
      body: "Competitors progress from initial abstract shortlisting to rigorous on-campus evaluation before internal judges.",
      points: [
        "Stage 1 — The Call to the Kingdom: Maximum 1-page abstract (PDF format only) aligned with the theme.",
        "Stage 2 — The Battle of Innovation: Day 1 on-campus evaluation of developed demo models or prototypes.",
        "Shortlisted squads advance directly to the final conquest.",
      ],
      jumpHref: "#event-journey",
      jumpLabel: "Trace Competition Journey",
      showRegister: false,
    },
    "doc-4": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT IV",
      title: "THE KING'S DECREE",
      body: "Every kingdom follows its laws. Every competitor follows the official HackXelerate 2027 rulebook.",
      points: [
        "Hardware, software, and prototype projects are accepted; open-source libraries permitted.",
        "Strict prohibition of plagiarism; teams retain full intellectual property rights.",
        "No accommodation or transport provided; strictly no refunds.",
      ],
      jumpHref: "#rules",
      jumpLabel: "Read All Decrees & Rulebook",
      showRulebook: true,
    },
    "doc-5": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT V",
      title: "THE FINAL CONQUEST",
      body: "Selected teams present fully developed working models before a panel of experienced industry experts.",
      points: [
        "10-minute live project demonstration.",
        "3–5 minute Q&A session with industry evaluators.",
        "Working model must be operational; teams must bring necessary equipment.",
      ],
      jumpHref: "#event-journey",
      jumpLabel: "Inspect Final Stage",
      showRegister: false,
    },
    "doc-6": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT VI",
      title: "CLAIM YOUR PLACE — THE THRONE AWAITS!",
      body: "Your ideas, your kingdom, your legacy. Step forward with your team and claim your place at HackXelerate '27 on Dossier.",
      points: [
        "Confirmed Dates: 2–3 February 2027 • KPRIET, Coimbatore.",
        "Registration Fee: ₹600 + taxes per participant via official Dossier event portal.",
        "No internal forms — all official entries redirect directly to Dossier.",
      ],
      jumpHref: "#register",
      jumpLabel: "Go to Royal Announcement",
      showRegister: true,
    },
    "doc-7": {
      kicker: "CASE FILE #HX27-001 • DOCUMENT VII",
      title: "PREVIOUS KINGDOM CHRONICLES",
      body: "Archive of previous HackXelerate season photographs and highlight videos from past battles.",
      points: [
        "HackXelerate 2026 video reels will populate automatically once uploaded by the CSBS team.",
        "Real venue & realm exhibits currently displayed on the board (Exhibits A & B).",
        "No placeholder or fabricated event videos are used.",
      ],
      jumpHref: "#gallery",
      jumpLabel: "Visit Chronicle Archive",
      showRegister: false,
    },
    "exhibit-a": {
      kicker: "EXHIBIT A • PINNED ARTIFACT",
      title: "THE CITADEL — KPRIET, COIMBATORE",
      body: "Site of HackXelerate 2027, hosted by the Department of Computer Science and Business Systems at KPR Institute of Engineering and Technology.",
      points: [
        "On-campus Day 1 evaluation and Final Round arena.",
        "All participants from recognized academic streams and years welcome.",
      ],
      jumpHref: "#about",
      jumpLabel: "About the Kingdom",
      showRegister: false,
    },
    "exhibit-b": {
      kicker: "EXHIBIT B • PINNED ARTIFACT",
      title: "THE IRON THRONE — FINAL CONQUEST",
      body: "Only the most resilient prototypes reach the final round for 10-minute demonstrations before industry expert judges.",
      points: [
        "Active team participation is positively considered during evaluation.",
        "Bring required hardware and operational software rigs.",
      ],
      jumpHref: "#register",
      jumpLabel: "Claim Your Place",
      showRegister: true,
    },
  };

  // Thread edges anchored by DOM pin element IDs
  const THREAD_EDGES = [
    { from: "pin-case-tag", to: "pin-exhibit-a", dashed: false },
    { from: "pin-case-tag", to: "pin-exhibit-b", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-1", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-2", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-3", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-4", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-5", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-6", dashed: false },
    { from: "pin-case-tag", to: "pin-doc-7", dashed: false },
    { from: "pin-case-tag", to: "pin-archive", dashed: true },
    { from: "pin-doc-1", to: "pin-note-1", dashed: false },
    { from: "pin-doc-2", to: "pin-note-2", dashed: true },
    { from: "pin-doc-3", to: "pin-note-3", dashed: false },
    { from: "pin-doc-4", to: "pin-note-4", dashed: true },
    { from: "pin-doc-5", to: "pin-note-5", dashed: false },
    { from: "pin-doc-5", to: "pin-doc-6", dashed: false },
  ];

  function drawCrimsonThreads() {
    const canvas = document.getElementById("mystery-board-canvas");
    const svg = document.getElementById("board-threads-svg");
    if (!canvas || !svg) return;

    // Batch all DOM geometry reads before SVG DOM mutations to prevent forced reflows
    const canvasRect = canvas.getBoundingClientRect();
    if (!canvasRect.width || !canvasRect.height) return;

    const measuredEdges = [];
    THREAD_EDGES.forEach((edge) => {
      const fromEl = document.getElementById(edge.from);
      const toEl = document.getElementById(edge.to);
      if (!fromEl || !toEl) return;
      measuredEdges.push({
        edge,
        r1: fromEl.getBoundingClientRect(),
        r2: toEl.getBoundingClientRect(),
      });
    });

    const frag = document.createDocumentFragment();
    measuredEdges.forEach(({ edge, r1, r2 }) => {
      const x1 = r1.left - canvasRect.left + r1.width / 2;
      const y1 = r1.top - canvasRect.top + r1.height / 2;
      const x2 = r2.left - canvasRect.left + r2.width / 2;
      const y2 = r2.top - canvasRect.top + r2.height / 2;

      // Subtle catenary thread sag toward center
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 + Math.min(28, Math.hypot(x2 - x1, y2 - y1) * 0.06);

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
      path.setAttribute("class", `board-thread-line${edge.dashed ? " is-dashed" : ""}`);
      path.dataset.pins = `${edge.from},${edge.to}`;
      frag.appendChild(path);
    });

    svg.setAttribute("viewBox", `0 0 ${canvasRect.width} ${canvasRect.height}`);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.appendChild(frag);
  }

  function initBoardHoverHighlight() {
    const svg = document.getElementById("board-threads-svg");
    const items = document.querySelectorAll("[data-pin-id]");
    if (!svg || !items.length) return;

    items.forEach((item) => {
      const pinId = item.getAttribute("data-pin-id");
      if (!pinId) return;

      const activate = () => {
        svg.classList.add("has-focus");
        svg.querySelectorAll(".board-thread-line").forEach((line) => {
          const connected = (line.dataset.pins || "").split(",").includes(pinId);
          line.classList.toggle("is-active", connected);
        });
      };

      const deactivate = () => {
        svg.classList.remove("has-focus");
        svg.querySelectorAll(".board-thread-line.is-active").forEach((line) => {
          line.classList.remove("is-active");
        });
      };

      item.addEventListener("mouseenter", activate);
      item.addEventListener("mouseleave", deactivate);
      item.addEventListener("focusin", activate);
      item.addEventListener("focusout", deactivate);
    });
  }

  function initDossierModal() {
    const modal = document.getElementById("dossier-modal");
    const kickerEl = document.getElementById("dossier-kicker");
    const titleEl = document.getElementById("dossier-title");
    const bodyEl = document.getElementById("dossier-body");
    const pointsEl = document.getElementById("dossier-points");
    const jumpEl = document.getElementById("dossier-jump-link");
    const regEl = document.getElementById("dossier-register-link");
    const rulebookEl = document.getElementById("dossier-rulebook-link");
    const closeBtn = document.getElementById("dossier-close-btn");

    if (!modal || !titleEl || !bodyEl || !pointsEl) return;

    let lastTrigger = null;

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove("no-scroll");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function openDossier(id, trigger) {
      const data = DOSSIERS[id];
      if (!data) return;

      lastTrigger = trigger || null;
      if (kickerEl) kickerEl.textContent = data.kicker;
      titleEl.textContent = data.title;
      bodyEl.textContent = data.body;

      pointsEl.innerHTML = "";
      (data.points || []).forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        pointsEl.appendChild(li);
      });

      if (jumpEl) {
        jumpEl.setAttribute("href", data.jumpHref || "#about");
        jumpEl.textContent = data.jumpLabel || "View Section";
      }

      if (regEl) regEl.hidden = !data.showRegister;
      if (rulebookEl) rulebookEl.hidden = !data.showRulebook;

      modal.hidden = false;
      document.body.classList.add("no-scroll");
      if (closeBtn) closeBtn.focus();
    }

    document.querySelectorAll("[data-dossier-open]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        // Allow direct anchor clicks (e.g., Register Your Team button inside Doc 6) without intercepting
        if (event.target.closest("a[href]")) return;
        openDossier(btn.getAttribute("data-dossier-open"), btn);
      });
    });

    if (jumpEl) {
      jumpEl.addEventListener("click", () => {
        closeModal();
      });
    }

    modal.querySelectorAll("[data-dossier-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  let initialized = false;
  let hasEnteredViewport = false;

  function scheduleThreadDraw() {
    if (!hasEnteredViewport) return;
    requestAnimationFrame(drawCrimsonThreads);
  }

  function initInvestigationBoard() {
    if (initialized) {
      scheduleThreadDraw();
      return;
    }
    initialized = true;

    initBoardHoverHighlight();
    initDossierModal();

    const boardSection = document.getElementById("case-board");
    if (boardSection && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            hasEnteredViewport = true;
            obs.disconnect();
            scheduleThreadDraw();
          }
        },
        { rootMargin: "350px 0px" }
      );
      obs.observe(boardSection);
    } else {
      hasEnteredViewport = true;
      window.addEventListener("load", scheduleThreadDraw, { once: true });
    }

    let resizeTimer = null;
    window.addEventListener(
      "resize",
      () => {
        if (!hasEnteredViewport) return;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(scheduleThreadDraw, 120);
      },
      { passive: true }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleThreadDraw).catch(() => {});
    }
  }

  window.HX27_Board = { init: initInvestigationBoard, redrawThreads: drawCrimsonThreads };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInvestigationBoard, { once: true });
  } else {
    initInvestigationBoard();
  }
})();
