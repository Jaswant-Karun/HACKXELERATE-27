/**
 * HackXelerate 2027 — Ambient Soundtrack Controller
 * Gracefully hides the audio control when no audioSrc is configured,
 * and starts playback on page load when the browser permits it.
 */
(function () {
  const STORAGE_KEY = "hx27_music_preference";

  function initAudio() {
    const toggleBtn = document.getElementById("audio-toggle");
    const audioEl = document.getElementById("bg-audio");
    const config = window.HX27_CONFIG || {};

    if (!toggleBtn || !audioEl) return;

    if (!config.audioSrc) {
      toggleBtn.hidden = true;
      toggleBtn.disabled = true;
      toggleBtn.setAttribute("aria-hidden", "true");
      return;
    }

    toggleBtn.hidden = false;
    toggleBtn.disabled = false;
    toggleBtn.removeAttribute("aria-hidden");
    // Do not download the 34 MB soundtrack during page load. It is attached
    // only when the visitor explicitly starts playback.
    const loadAudio = () => {
      if (!audioEl.src) {
        audioEl.src = config.audioSrc;
        audioEl.load();
      }
    };

    const labelEl = toggleBtn.querySelector(".audio-label");
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isPlaying = false;

    function updateUI(playing, armedOnly) {
      toggleBtn.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
      if (labelEl) {
        if (playing) {
          labelEl.textContent = "Playing";
        } else if (armedOnly) {
          labelEl.textContent = "Play Sound";
        } else {
          labelEl.textContent = "Sound";
        }
      }
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    // Ambient audio is opt-in: downloading it during startup makes the page
    // compete with the hero and image resources on slower connections.
    const allowAutoplay = false;
    updateUI(false, allowAutoplay);

    function startPlayback() {
      if (isPlaying || !allowAutoplay) return;
      loadAudio();
      audioEl
        .play()
        .then(() => {
          isPlaying = true;
          localStorage.setItem(STORAGE_KEY, "on");
          updateUI(true, false);
        })
        .catch(() => {
          updateUI(false, true);
        });
    }

    if (allowAutoplay) {
      audioEl.autoplay = true;
      startPlayback();
      ["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
        document.addEventListener(eventName, startPlayback, { once: true, passive: true });
      });
    }

    toggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        audioEl.pause();
        isPlaying = false;
        localStorage.setItem(STORAGE_KEY, "off");
        updateUI(false, false);
      } else {
        loadAudio();
        audioEl.autoplay = false;
        audioEl
          .play()
          .then(() => {
            isPlaying = true;
            localStorage.setItem(STORAGE_KEY, "on");
            updateUI(true, false);
          })
          .catch(() => {
            isPlaying = false;
            updateUI(false, false);
          });
      }
    });
  }

  window.HX27_Audio = { init: initAudio };
})();
