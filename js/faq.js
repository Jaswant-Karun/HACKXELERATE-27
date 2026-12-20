/**
 * HackXelerate 2027 — Accessible FAQ Accordion
 */
(function () {
  function initFaq() {
    const items = document.querySelectorAll(".faq-item");
    if (items.length === 0) return;

    items.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      if (!btn) return;

      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");

        // Close sibling items for clean reading
        items.forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });

        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  window.HX27_FAQ = { init: initFaq };
})();
