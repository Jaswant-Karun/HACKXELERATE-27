/**
 * HackXelerate 2027 — Scroll Reveals, Card Tilt, Ember Canvas, Lightbox & Progressive Media
 */
(function () {
  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initScrollReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (targets.length === 0) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initCardTilt() {
    if (prefersReducedMotion()) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;

    const cards = document.querySelectorAll("[data-tilt]");
    cards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateX = relY * -6;
        const rotateY = relX * 6;
        card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initEmberCanvas() {
    if (prefersReducedMotion() || window.innerWidth < 768) return;
    const canvas = document.getElementById("ember-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;

    const EMBER_COUNT = 34;
    const embers = [];

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
    }

    function createEmber(startAtBottom) {
      const isWinterMote = Math.random() < 0.24;
      return {
        x: Math.random() * width,
        y: startAtBottom ? height + Math.random() * 40 : Math.random() * height,
        r: 1 + Math.random() * 2.1,
        vy: isWinterMote ? 0.2 + Math.random() * 0.45 : 0.35 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.45,
        alpha: 0.25 + Math.random() * 0.5,
        isWinterMote,
      };
    }

    resize();
    for (let i = 0; i < EMBER_COUNT; i += 1) {
      embers.push(createEmber(false));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      embers.forEach((e, i) => {
        e.y -= e.vy;
        e.x += e.vx + Math.sin(e.y * 0.015) * 0.25;

        if (e.y < -12) {
          embers[i] = createEmber(true);
        }

        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.2);
        if (e.isWinterMote) {
          grad.addColorStop(0, `rgba(185, 210, 232, ${e.alpha})`);
          grad.addColorStop(0.55, `rgba(117, 141, 165, ${e.alpha * 0.55})`);
          grad.addColorStop(1, "rgba(117, 141, 165, 0)");
        } else {
          grad.addColorStop(0, `rgba(230, 213, 181, ${e.alpha})`);
          grad.addColorStop(0.45, `rgba(198, 161, 91, ${e.alpha * 0.72})`);
          grad.addColorStop(0.75, `rgba(158, 57, 48, ${e.alpha * 0.5})`);
          grad.addColorStop(1, "rgba(158, 57, 48, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });
  }

  function initLightbox() {
    const modal = document.getElementById("gallery-lightbox");
    const mediaSlot = document.getElementById("lightbox-media");
    const captionEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close-btn");
    const triggers = document.querySelectorAll("[data-lightbox]");

    if (!modal || !mediaSlot || !captionEl || triggers.length === 0) return;

    let lastFocused = null;

    function openLightbox(trigger) {
      lastFocused = document.activeElement;
      const type = trigger.getAttribute("data-media-type") || "image";
      const src = trigger.getAttribute("data-media-src");
      const caption = trigger.getAttribute("data-caption") || "";

      mediaSlot.innerHTML = "";
      if (type === "video" && src) {
        const video = document.createElement("video");
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        mediaSlot.appendChild(video);
      } else if (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = caption;
        mediaSlot.appendChild(img);
      }

      captionEl.textContent = caption;
      modal.hidden = false;
      document.body.classList.add("no-scroll");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      modal.hidden = true;
      mediaSlot.innerHTML = "";
      document.body.classList.remove("no-scroll");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => openLightbox(trigger));
      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(trigger);
        }
      });
    });

    modal.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeLightbox();
      }
    });
  }

  function initFallbackImage(imgId) {
    const imgEl = document.getElementById(imgId);
    if (!imgEl) return;
    imgEl.addEventListener("error", () => {
      imgEl.classList.add("is-unavailable");
    });
    if (imgEl.complete && imgEl.naturalWidth === 0) {
      imgEl.classList.add("is-unavailable");
    }
  }

  function initHeroMedia() {
    initFallbackImage("hero-fallback-img");
    initFallbackImage("about-castle-img");
    initFallbackImage("throne-bg-img");

    const heroVideo = document.getElementById("hero-bg-video");

    if (heroVideo) {
      const activateVideo = () => {
        heroVideo.classList.add("has-media");
        heroVideo.play().catch(() => {});
      };

      if (heroVideo.readyState >= 2) {
        activateVideo();
      } else {
        heroVideo.addEventListener("loadeddata", activateVideo, { once: true });
      }

      const source = heroVideo.querySelector("source");
      if (source) {
        source.addEventListener(
          "error",
          () => {
            heroVideo.classList.remove("has-media");
          },
          { once: true }
        );
      }
    }
  }

  function initLogoSlots() {
    const logos = (window.HX27_CONFIG || {}).logos;
    if (!logos) return;

    document.querySelectorAll("img[data-logo-key]").forEach((img) => {
      const key = img.getAttribute("data-logo-key");
      const src = key ? logos[key] : null;
      if (!src) return;
      img.src = src;
      img.classList.remove("is-unavailable");
      img.addEventListener(
        "error",
        () => {
          img.classList.add("is-unavailable");
        },
        { once: true }
      );
    });
  }

  function initMediaSlots() {
    initHeroMedia();
    initLogoSlots();

    const config = window.HX27_CONFIG || {};
    if (!config.media || !config.media.enableVideos) return;

    const galleryGrid = document.getElementById("chronicle-video-grid");
    if (galleryGrid && galleryGrid.children.length > 0) {
      galleryGrid.hidden = false;
    }

    const videos = document.querySelectorAll("video[data-video-src]");
    videos.forEach((video) => {
      const src = video.getAttribute("data-video-src");
      if (!src) return;
      video.src = src;
      video.addEventListener(
        "loadeddata",
        () => {
          video.classList.add("has-media");
          video.play().catch(() => {});
        },
        { once: true }
      );
    });
  }

  window.HX27_Effects = {
    init: function () {
      initScrollReveals();
      initCardTilt();
      initEmberCanvas();
      initLightbox();
      initMediaSlots();
    },
  };
})();
