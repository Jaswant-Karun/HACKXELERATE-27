/**
 * HackXelerate 2027 — Ambient Soundtrack Controller
 */
(function () {
  const STORAGE_KEY = "hx27_music_preference";

  function initAudio() {
    const toggleBtn = document.getElementById("audio-toggle");
    const audioEl = document.getElementById("bg-audio");
    const config = window.HX27_CONFIG || {};

    if (!toggleBtn || !audioEl) return;

    const labelEl = toggleBtn.querySelector(".audio-label");
    let isPlaying = false;

    if (config.audioSrc) {
      audioEl.src = config.audioSrc;
    }

    function updateUI(playing) {
      toggleBtn.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
      if (labelEl) {
        labelEl.textContent = playing ? "Playing" : "Sound";
      }
    }

    // Restore preference only if audio asset is configured
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "on" && config.audioSrc) {
      audioEl
        .play()
        .then(() => {
          isPlaying = true;
          updateUI(true);
        })
        .catch(() => {
          updateUI(false);
        });
    }

    toggleBtn.addEventListener("click", () => {
      if (!config.audioSrc) {
        // Visually toggle indicator state cleanly until Phase 5 audio file is attached
        isPlaying = !isPlaying;
        updateUI(isPlaying);
        toggleBtn.title = isPlaying
          ? "Ambient sound slot armed (upload assets/audio/theme.mp3 in Phase 5)"
          : "Toggle Ambient Sound";
        return;
      }

      if (isPlaying) {
        audioEl.pause();
        isPlaying = false;
        localStorage.setItem(STORAGE_KEY, "off");
        updateUI(false);
      } else {
        audioEl
          .play()
          .then(() => {
            isPlaying = true;
            localStorage.setItem(STORAGE_KEY, "on");
            updateUI(true);
          })
          .catch(() => {
            isPlaying = false;
            updateUI(false);
          });
      }
    });
  }

  window.HX27_Audio = { init: initAudio };
})();
