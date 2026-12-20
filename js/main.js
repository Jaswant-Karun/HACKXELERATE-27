/**
 * HackXelerate 2027 — Application Entrypoint
 */
(function () {
  function syncRulebookLinks() {
    const config = window.HX27_CONFIG || {};
    const rulebook = config.rulebook || {};
    const noteEl = document.getElementById("rulebook-status-note");
    const downloadBtn = document.getElementById("download-rulebook-btn");

    if (rulebook.fileExists && rulebook.path) {
      document.querySelectorAll("[data-rulebook-link]").forEach((link) => {
        link.setAttribute("href", rulebook.path);
        link.setAttribute("download", "");
      });
      if (downloadBtn) {
        downloadBtn.setAttribute("href", rulebook.path);
        downloadBtn.setAttribute("download", "");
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

  function syncEventDetails() {
    const details = (window.HX27_CONFIG || {}).eventDetails;
    if (!details) return;
    document.querySelectorAll("[data-event-detail]").forEach((el) => {
      const key = el.getAttribute("data-event-detail");
      if (key && Object.prototype.hasOwnProperty.call(details, key) && details[key]) {
        el.textContent = details[key];
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncEventDetails();
    syncRulebookLinks();
    if (window.HX27_Navigation) window.HX27_Navigation.init();
    if (window.HX27_Audio) window.HX27_Audio.init();
    if (window.HX27_Countdown) window.HX27_Countdown.init();
    if (window.HX27_Agenda) window.HX27_Agenda.init();
    if (window.HX27_Rules) window.HX27_Rules.init();
    if (window.HX27_FAQ) window.HX27_FAQ.init();
    if (window.HX27_Effects) window.HX27_Effects.init();
  });
})();
