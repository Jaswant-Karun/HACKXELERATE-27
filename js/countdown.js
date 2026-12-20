/**
 * HackXelerate 2027 — Live Countdown Timer
 */
(function () {
  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function initCountdown() {
    const config = window.HX27_CONFIG || {};
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const captionEl = document.getElementById("countdown-caption");
    const badgeEl = document.getElementById("event-date-badge");

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    if (badgeEl && config.eventDateBadgeText) {
      badgeEl.textContent = config.eventDateBadgeText;
    }

    if (!config.eventStartISO) {
      daysEl.textContent = "--";
      hoursEl.textContent = "--";
      minsEl.textContent = "--";
      secsEl.textContent = "--";
      if (captionEl) captionEl.textContent = "Official Dates Announcing Soon";
      return;
    }

    const targetMs = new Date(config.eventStartISO).getTime();
    if (Number.isNaN(targetMs)) return;

    let timerId = null;

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minsEl.textContent = "00";
        secsEl.textContent = "00";
        if (captionEl) captionEl.textContent = "The Battle Has Begun";
        if (timerId) clearInterval(timerId);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(minutes);
      secsEl.textContent = pad(seconds);
    }

    tick();
    timerId = setInterval(tick, 1000);
  }

  window.HX27_Countdown = { init: initCountdown };
})();
