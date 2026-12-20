/**
 * HackXelerate 2027 — Application Entrypoint
 */
(function () {
  function syncEventDetails() {
    const config = window.HX27_CONFIG || {};
    const details = config.eventDetails;
    const fallbackLabel = config.unannouncedLabel || "To Be Announced";
    if (!details) return;

    document.querySelectorAll("[data-event-detail]").forEach((el) => {
      const key = el.getAttribute("data-event-detail");
      if (!key || !Object.prototype.hasOwnProperty.call(details, key)) return;
      const value = details[key];
      el.textContent = value === null || value === undefined || value === "" ? fallbackLabel : value;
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
    syncRulebookLinks();
    if (window.HX27_Navigation) window.HX27_Navigation.init();
    if (window.HX27_Audio) window.HX27_Audio.init();
    if (window.HX27_Rules) window.HX27_Rules.init();
    if (window.HX27_FAQ) window.HX27_FAQ.init();
    if (window.HX27_Effects) window.HX27_Effects.init();
  });
})();
