/**
 * HackXelerate 2027 — Interactive 2-Day Agenda Switcher
 */
(function () {
  function initAgenda() {
    const config = window.HX27_CONFIG || {};
    const agendaData = config.agenda;
    const timelineEl = document.getElementById("agenda-timeline");
    const datePillEl = document.getElementById("agenda-active-date");
    const tabButtons = document.querySelectorAll(".agenda-tab[data-day]");

    if (!agendaData || !timelineEl || tabButtons.length === 0) return;

    function renderDay(dayKey) {
      const day = agendaData[dayKey];
      if (!day) return;

      if (datePillEl) {
        datePillEl.textContent = day.dateLabel;
      }

      timelineEl.innerHTML = "";
      day.events.forEach((item) => {
        const li = document.createElement("li");
        li.className = "agenda-item";

        const timeSpan = document.createElement("span");
        timeSpan.className = "agenda-time";
        timeSpan.textContent = item.time;

        const titleEl = document.createElement("h3");
        titleEl.className = "agenda-event-title";
        titleEl.textContent = item.title;

        li.appendChild(timeSpan);
        li.appendChild(titleEl);

        if (item.note) {
          const noteEl = document.createElement("p");
          noteEl.className = "agenda-event-note";
          noteEl.textContent = item.note;
          li.appendChild(noteEl);
        }

        timelineEl.appendChild(li);
      });
    }

    function selectTab(targetBtn) {
      const dayKey = targetBtn.getAttribute("data-day");
      tabButtons.forEach((btn) => {
        const active = btn === targetBtn;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderDay(dayKey);
    }

    tabButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectTab(btn));
      btn.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const nextIdx =
            event.key === "ArrowRight"
              ? (idx + 1) % tabButtons.length
              : (idx - 1 + tabButtons.length) % tabButtons.length;
          tabButtons[nextIdx].focus();
          selectTab(tabButtons[nextIdx]);
        }
      });
    });

    renderDay("day1");
  }

  window.HX27_Agenda = { init: initAgenda };
})();
