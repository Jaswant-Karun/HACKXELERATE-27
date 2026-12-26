(() => {
  "use strict";

  function initChronicleVideo() {
    const video = document.querySelector(".chronicle-vault-bg");
    if (!video) return;

    if (window.matchMedia && window.matchMedia("(max-width: 767px)").matches) return;

    const sources = (video.getAttribute("data-sources") || video.getAttribute("data-src") || "")
      .split("|")
      .map((source) => source.trim())
      .filter(Boolean);
    if (!sources.length) return;

    let sourceIndex = 0;
    let playingSource = false;

    const setSource = (index) => {
      sourceIndex = (index + sources.length) % sources.length;
      video.src = sources[sourceIndex];
      video.load();
      playingSource = false;
    };

    const playCurrent = () => {
      video.muted = true;
      video.play().then(() => {
        playingSource = true;
      }).catch(() => {});
    };

    const advance = () => {
      setSource(sourceIndex + 1);
      video.addEventListener("canplay", playCurrent, { once: true });
    };

    video.addEventListener("ended", () => {
      if (sources.length > 1) advance();
      else playCurrent();
    });

    video.autoplay = true;
    video.loop = false;
    setSource(0);
    video.addEventListener("canplay", playCurrent, { once: true });
    playCurrent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChronicleVideo, { once: true });
  } else {
    initChronicleVideo();
  }
})();
