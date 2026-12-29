/**
 * HackXelerate 2027 — Application Entrypoint
 */
(function () {
  function resolvePath(obj, path) {
    return path.split(".").reduce((acc, part) => {
      if (acc !== null && acc !== undefined && Object.prototype.hasOwnProperty.call(acc, part)) {
        return acc[part];
      }
      return undefined;
    }, obj);
  }

  function syncEventDetails() {
    const config = window.HX27_CONFIG || {};
    const details = config.eventDetails;
    const fallbackLabel = config.unannouncedLabel || "To Be Announced";
    if (!details) return;

    document.querySelectorAll("[data-event-detail]").forEach((el) => {
      const key = el.getAttribute("data-event-detail");
      if (!key) return;

      if (key === "teamSizeBanner") {
        const ts = details.teamSize;
        el.textContent =
          ts === null || ts === undefined || ts === ""
            ? "TEAM SIZE: 2–4 MEMBERS"
            : `TEAM SIZE: ${String(ts).toUpperCase()}`;
        return;
      }

      if (key === "teamSizeRule") {
        const ts = details.teamSize;
        el.textContent =
          ts === null || ts === undefined || ts === ""
            ? "Each team must consist of 2–4 members."
            : `Each team must consist of ${ts}.`;
        return;
      }

      const value = resolvePath(details, key);
      if (value === undefined) return;
      el.textContent = value === null || value === "" ? fallbackLabel : value;
    });
  }

  function syncRegistrationLinks() {
    const url = (window.HX27_CONFIG || {}).registrationUrl;
    if (!url) return;
    document.querySelectorAll("[data-registration-link]").forEach((anchor) => {
      anchor.setAttribute("href", url);
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    });
  }

  function syncRulebookLinks() {
    const config = window.HX27_CONFIG || {};
    const rulebook = config.rulebook || {};
    const noteEl = document.getElementById("rulebook-status-note");
    const downloadBtn = document.getElementById("download-rulebook-btn");
    const filename = rulebook.filename || "HackXelerate-2027-Rulebook.pdf";

    if (rulebook.fileExists && rulebook.path) {
      document.querySelectorAll("[data-rulebook-link]").forEach((link) => {
        link.setAttribute("href", rulebook.path);
        link.setAttribute("download", filename);
      });
      if (downloadBtn) {
        downloadBtn.setAttribute("href", rulebook.path);
        downloadBtn.setAttribute("download", filename);
      }
      if (noteEl) {
        noteEl.textContent = "Official HackXelerate 2027 Rulebook PDF ready for download.";
      }
    } else if (downloadBtn) {
      downloadBtn.addEventListener("click", (event) => {
        event.preventDefault();
        if (noteEl) {
          noteEl.textContent =
            "The official 2027 Rulebook PDF will be available shortly once uploaded by the CSBS team.";
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncEventDetails();
    syncRegistrationLinks();
    syncRulebookLinks();
    if (window.HX27_Navigation) window.HX27_Navigation.init();
    if (window.HX27_Audio) window.HX27_Audio.init();
    if (window.HX27_Countdown) window.HX27_Countdown.init();

    // Yield after first hero paint before hydrating lower-page sections & ambient layers
    const initDeferredFeatures = () => {
      if (window.HX27_Board) window.HX27_Board.init();
      if (window.HX27_Bounty) window.HX27_Bounty.init();
      if (window.HX27_Dragons) window.HX27_Dragons.init();
      if (window.HX27_Rules) window.HX27_Rules.init();
      if (window.HX27_FAQ) window.HX27_FAQ.init();
      if (window.HX27_Effects) window.HX27_Effects.init();
    };

    requestAnimationFrame(() => {
      setTimeout(initDeferredFeatures, 0);
    });
  });
})();
