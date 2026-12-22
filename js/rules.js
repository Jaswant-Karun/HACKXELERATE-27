/**
 * HackXelerate 2027 — The King's Decree Collapsible Parchment Accordion
 */
(function () {
  function initRulesAccordion() {
    const container = document.getElementById("decree-accordion");
    const toggleAllBtn = document.getElementById("decree-toggle-all");
    const posterModal = document.getElementById("rule-poster-modal");
    const posterFrame = document.getElementById("rule-poster-frame");
    const posterTitle = document.getElementById("rule-poster-title");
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

    function closePoster() {
      if (!posterModal) return;
      posterModal.hidden = true;
      document.body.classList.remove("no-scroll");
      if (posterFrame) posterFrame.replaceChildren();
    }

    function openPoster(btn) {
      if (!posterModal || !posterFrame) return;

      const posterPath = btn.dataset.rulePoster;
      const title = btn.querySelector(".decree-cat-title")?.textContent.trim() || "Rule poster";
      if (posterTitle) posterTitle.textContent = title;

      posterFrame.replaceChildren();
      if (posterPath) {
        const image = document.createElement("img");
        image.src = posterPath;
        image.alt = `${title} poster`;
        image.loading = "eager";
        image.addEventListener("error", () => {
          posterFrame.textContent = "This rule poster could not be loaded.";
        }, { once: true });
        posterFrame.appendChild(image);
      } else {
        posterFrame.textContent = "The poster for this rule has not been uploaded yet.";
      }

      posterModal.hidden = false;
      document.body.classList.add("no-scroll");
      posterModal.querySelector(".rule-poster-close")?.focus();
    }

    items.forEach((item) => {
      const btn = item.querySelector(".decree-trigger");
      if (!btn) return;

      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        setItemState(item, willOpen);
        updateToggleAllLabel();
        openPoster(btn);
      });
    });

    posterModal?.querySelectorAll("[data-rule-poster-close]").forEach((closeButton) => {
      closeButton.addEventListener("click", closePoster);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && posterModal && !posterModal.hidden) closePoster();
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
