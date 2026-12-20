/**
 * HackXelerate 2027 — The King's Decree Collapsible Parchment Accordion
 */
(function () {
  function initRulesAccordion() {
    const container = document.getElementById("decree-accordion");
    const toggleAllBtn = document.getElementById("decree-toggle-all");
    if (!container) return;

    const items = Array.from(container.querySelectorAll(".decree-item"));

    function setItemState(item, open) {
      const btn = item.querySelector(".decree-trigger");
      item.classList.toggle("is-open", open);
      if (btn) btn.setAttribute("aria-expanded", String(open));
    }

    function updateToggleAllLabel() {
      if (!toggleAllBtn) return;
      const allOpen = items.every((item) => item.classList.contains("is-open"));
      toggleAllBtn.textContent = allOpen ? "Collapse All Decrees" : "Expand All Decrees";
    }

    items.forEach((item) => {
      const btn = item.querySelector(".decree-trigger");
      if (!btn) return;

      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        setItemState(item, willOpen);
        updateToggleAllLabel();
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const allOpen = items.every((item) => item.classList.contains("is-open"));
        const targetState = !allOpen;
        items.forEach((item) => setItemState(item, targetState));
        updateToggleAllLabel();
      });
      updateToggleAllLabel();
    }
  }

  window.HX27_Rules = { init: initRulesAccordion };
})();
