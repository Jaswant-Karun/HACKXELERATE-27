/**
 * HackXelerate 2027 — Live Event Countdown Timer (IST)
 * Target timestamp is configured centrally via HX27_CONFIG.countdownTarget.
 */
(function () {
  let intervalId = null;

  function pad(value) {
    return String(Math.max(0, value)).padStart(2, "0");
  }

  function updateUnit(el, nextValue) {
    if (!el) return;
    const formatted = pad(nextValue);
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      el.classList.remove("is-ticking");
      // Force minimal reflow for subtle numeral tick transition
      void el.offsetWidth;
      el.classList.add("is-ticking");
    }
  }

  function initCountdown() {
    const config = window.HX27_CONFIG || {};
    const wrapper = document.getElementById("hero-countdown");
    const gridEl = document.getElementById("countdown-grid");
    const completeEl = document.getElementById("countdown-complete");
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");

    if (!wrapper || !gridEl || !daysEl || !hoursEl || !minsEl || !secsEl) return;

    const targetIso = config.countdownTarget || "2027-02-02T00:00:00+05:30";
    const targetMs = new Date(targetIso).getTime();
    if (Number.isNaN(targetMs)) return;

    const completeText = config.countdownCompleteText || "THE BATTLE HAS BEGUN.";

    function stopTimer() {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    function showCompletedState() {
      stopTimer();
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      gridEl.hidden = true;
      if (completeEl) {
        completeEl.textContent = completeText;
        completeEl.hidden = false;
      }
    }

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        showCompletedState();
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      updateUnit(daysEl, days);
      updateUnit(hoursEl, hours);
      updateUnit(minsEl, minutes);
      updateUnit(secsEl, seconds);
    }

    stopTimer();
    gridEl.hidden = false;
    if (completeEl) completeEl.hidden = true;
    tick();
    if (targetMs - Date.now() > 0) {
      intervalId = setInterval(tick, 1000);
      window.addEventListener("pagehide", stopTimer, { once: true });
    }
  }

  window.HX27_Countdown = { init: initCountdown };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCountdown, { once: true });
  } else {
    initCountdown();
  }
})();
