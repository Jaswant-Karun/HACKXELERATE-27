(() => {
  "use strict";

  function initChronicleVideo() {
    const video = document.querySelector(".chronicle-vault-bg");
    if (!video) return;

    const source = video.getAttribute("data-src");
    if (!source) return;

    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && connection.saveData) return;

    let loaded = false;

    const loadAndPlay = () => {
      if (!loaded) {
        video.src = source;
        video.load();
        loaded = true;
      }

      video.play().catch(() => {});
    };

    const pause = () => video.pause();

    if (!("IntersectionObserver" in window)) {
      loadAndPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadAndPlay();
          } else if (loaded) {
            pause();
          }
        });
      },
      { rootMargin: "180px 0px", threshold: 0.05 }
    );

    observer.observe(video);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChronicleVideo, { once: true });
  } else {
    initChronicleVideo();
  }
})();
