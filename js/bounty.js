/**
 * HackXelerate 2027 — THE ROYAL BOUNTY Interactive Poster
 * Default state shows ₹50,000 Total Prize Pool.
 * Desktop hover / focus on the ₹50,000 trigger smoothly reveals the 3 tiers;
 * clicking or tapping toggles a pinned state for touchscreens & keyboard users.
 */
(function () {
  let initialized = false;

  function initBountyPoster() {
    if (initialized) return;
    const poster = document.getElementById("bounty-poster");
    const trigger = document.getElementById("bounty-pool-trigger");
    const hint = document.getElementById("bounty-interact-hint");
    if (!poster || !trigger) return;

    initialized = true;
    let isPinned = false;

    function updateState(visible) {
      poster.classList.toggle("is-split-visible", visible);
      trigger.setAttribute("aria-expanded", String(visible));
      if (hint) {
        hint.textContent = visible
          ? isPinned
            ? "Pinned — Tap again to view ₹50,000"
            : "₹25,000 + ₹10,000 + ₹3,000 × 5 = ₹50,000"
          : "Hover or tap ₹50,000 for prize split";
      }
    }

    // Desktop hover interaction strictly on the ₹50,000 total prize box
    trigger.addEventListener("mouseenter", () => {
      updateState(true);
    });

    trigger.addEventListener("mouseleave", () => {
      if (!isPinned) {
        updateState(false);
      }
    });

    trigger.addEventListener("focus", () => {
      updateState(true);
    });

    trigger.addEventListener("blur", () => {
      if (!isPinned) {
        updateState(false);
      }
    });

    // Mobile tap & desktop click toggle
    trigger.addEventListener("click", () => {
      isPinned = !isPinned;
      updateState(isPinned);
    });
  }

  window.HX27_Bounty = { init: initBountyPoster };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBountyPoster, { once: true });
  } else {
    initBountyPoster();
  }
})();
