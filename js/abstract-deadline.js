(() => {
  "use strict";

  const pad = (value) => String(Math.max(0, value)).padStart(2, "0");

  function initAbstractDeadline() {
    const targetIso = (window.HX27_CONFIG || {}).abstractDeadline;
    const targetMs = new Date(targetIso || "2027-01-20T23:59:59+05:30").getTime();
    const elements = document.querySelectorAll("[data-abstract-countdown]");
    if (!elements.length || Number.isNaN(targetMs)) return;

    const update = () => {
      const remaining = Math.max(0, targetMs - Date.now());
      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const value = remaining > 0
        ? `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
        : "CLOSED";
      elements.forEach((element) => {
        element.textContent = value;
        element.classList.toggle("is-closed", remaining <= 0);
      });
    };

    update();
    window.setInterval(update, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAbstractDeadline, { once: true });
  } else {
    initAbstractDeadline();
  }
})();
