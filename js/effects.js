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
      { threshold: 0.01, rootMargin: "220px 0px 220px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initSectionFades() {
    const sections = [...document.querySelectorAll("main > .section:not(#home), footer.site-footer")];
    if (sections.length === 0) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      sections.forEach((sec) => sec.classList.add("is-section-visible"));
      return;
    }

    // Batch viewport reads before adding classes so initial load triggers zero forced reflow
    const vh = window.innerHeight || 800;
    const initiallyVisible = sections.map((sec) => {
      const rect = sec.getBoundingClientRect();
      return rect.top < vh * 0.96 && rect.bottom > 0;
    });

    sections.forEach((sec, idx) => {
      sec.classList.add("section-fade");
      if (initiallyVisible[idx]) {
        sec.classList.add("is-section-visible");
      }
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-section-visible", entry.isIntersecting);
        });
      },
      { threshold: 0, rootMargin: "20px 0px -20px 0px" }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    // Ensure direct anchor navigation reveals target section immediately
    function revealAnchorTarget(hash) {
      if (!hash || hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      const chapter = target.closest("main > .section, footer.site-footer") || target;
      chapter.classList.add("is-section-visible");
    }

    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (link) revealAnchorTarget(link.getAttribute("href"));
    });

    window.addEventListener("hashchange", () => revealAnchorTarget(window.location.hash));
    if (window.location.hash) revealAnchorTarget(window.location.hash);
  }

  function initVenueMap() {
    const iframe = document.getElementById("venue-map-iframe");
    if (!iframe) return;
    const dataSrc = iframe.getAttribute("data-src");
    const placeholder = document.getElementById("venue-map-placeholder");
    if (!dataSrc || iframe.getAttribute("src")) return;

    iframe.addEventListener(
      "load",
      () => {
        if (placeholder) placeholder.hidden = true;
      },
      { once: true }
    );

    function loadMap() {
      if (iframe.getAttribute("src")) return;
      requestAnimationFrame(() => {
        iframe.setAttribute("src", dataSrc);
      });
    }

    if (window.location.hash === "#venue" || !("IntersectionObserver" in window)) {
      loadMap();
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          obs.disconnect();
          loadMap();
        }
      },
      { rootMargin: "320px 0px" }
    );
    obs.observe(iframe.parentElement || iframe);
  }

  function initCardTilt() {
    if (prefersReducedMotion() || window.innerWidth < 768) return;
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

  function initEmberCanvas(canvasId, count) {
    if (prefersReducedMotion() || window.innerWidth < 768) return;
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;

    const EMBER_COUNT = count || 34;
    const embers = [];

    function resize() {
      if (canvasId === "global-ember-canvas") {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      } else {
        const parent = canvas.parentElement;
        width = canvas.width = (parent && parent.clientWidth) || window.innerWidth;
        height = canvas.height = (parent && parent.clientHeight) || window.innerHeight;
      }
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

    // Stop section particles when their canvas is outside the viewport.
    // The fixed global layer remains active, but the hero layer should not
    // consume a frame while the visitor is reading lower sections.
    if (canvasId !== "global-ember-canvas" && "IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            } else if (entry.isIntersecting && !rafId && !document.hidden) {
              draw();
            }
          });
        },
        { rootMargin: "120px 0px" }
      );
      sectionObserver.observe(canvas.parentElement || canvas);
    }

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
    const mediaConfig = (window.HX27_CONFIG || {}).media || {};
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    const isMobileViewport = window.innerWidth < 768;

    if (
      !heroVideo ||
      !mediaConfig.heroVideoEnabled ||
      !mediaConfig.heroVideo ||
      isMobileViewport ||
      saveData ||
      prefersReducedMotion()
    ) {
      return;
    }

    heroVideo.poster = heroVideo.getAttribute("data-poster") || mediaConfig.heroFallback || "";
    heroVideo.src = mediaConfig.heroVideo;

    const activateVideo = () => {
      if (prefersReducedMotion()) return;
      heroVideo.classList.add("has-media");
      heroVideo.play().catch(() => {});
    };

    if (heroVideo.readyState >= 2) {
      activateVideo();
    } else {
      heroVideo.addEventListener("loadeddata", activateVideo, { once: true });
    }

    heroVideo.addEventListener(
      "error",
      () => {
        heroVideo.classList.remove("has-media");
      },
      { once: true }
    );

    if (window.matchMedia) {
      const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (typeof rmQuery.addEventListener === "function") {
        rmQuery.addEventListener("change", (ev) => {
          if (ev.matches) {
            heroVideo.pause();
            heroVideo.classList.remove("has-media");
          }
        });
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

  function initPastEventsGallery() {
    const config = window.HX27_CONFIG || {};
    const media = config.media || {};
    const galleryGrid = document.getElementById("chronicle-video-grid");
    const vaultNotice = document.querySelector(".chronicle-vault-notice");

    if (!galleryGrid || !media.enableVideos || !Array.isArray(media.pastEventVideos) || media.pastEventVideos.length === 0) {
      return;
    }

    galleryGrid.innerHTML = "";
    media.pastEventVideos.forEach((clip) => {
      if (!clip || !clip.src) return;

      const figure = document.createElement("figure");
      figure.className = "bento-card";
      figure.setAttribute("data-lightbox", "");
      figure.setAttribute("data-media-type", "video");
      figure.setAttribute("data-media-src", clip.src);
      figure.setAttribute("data-caption", clip.title || "HackXelerate Event Highlight");
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", `Play ${clip.title || "event highlight video"}`);

      const video = document.createElement("video");
      video.className = "bento-video";
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (clip.poster) video.poster = clip.poster;
      video.src = clip.src;

      video.addEventListener(
        "loadeddata",
        () => {
          video.classList.add("has-media");
          if (!prefersReducedMotion()) {
            video.play().catch(() => {});
          }
        },
        { once: true }
      );

      const caption = document.createElement("figcaption");
      caption.className = "bento-overlay";
      const year = document.createElement("span");
      year.className = "realm-badge";
      year.textContent = clip.year || "Archive";
      const title = document.createElement("p");
      title.textContent = clip.title || "Event Highlight";
      caption.appendChild(year);
      caption.appendChild(title);

      figure.appendChild(video);
      figure.appendChild(caption);
      galleryGrid.appendChild(figure);
    });

    if (galleryGrid.children.length > 0) {
      galleryGrid.hidden = false;
      if (vaultNotice) vaultNotice.hidden = true;
      initLightbox();
    }
  }

  function initMediaSlots() {
    initHeroMedia();
    initLogoSlots();
    initPastEventsGallery();
  }

  function initParallaxScenes() {
    if (prefersReducedMotion() || window.innerWidth < 1024) return;
    const layers = document.querySelectorAll("[data-parallax-speed]");
    if (!layers.length) return;

    let ticking = false;
    function updateParallax() {
      ticking = false;
      layers.forEach((layer) => {
        const rect = layer.parentElement ? layer.parentElement.getBoundingClientRect() : layer.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
        const speed = parseFloat(layer.getAttribute("data-parallax-speed")) || 0.1;
        const offset = (rect.top * speed).toFixed(1);
        layer.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
  }

  function initHeroOffscreenPause() {
    if (window.innerWidth >= 768 || !("IntersectionObserver" in window)) return;
    const hero = document.getElementById("home");
    if (!hero) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          document.body.classList.toggle("is-hero-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );
    obs.observe(hero);
  }

  window.HX27_Effects = {
    init: function () {
      initHeroOffscreenPause();
      initSectionFades();
      initScrollReveals();
      initVenueMap();
      initCardTilt();
      initEmberCanvas("ember-canvas", 28);
      initEmberCanvas("global-ember-canvas", 22);
      initParallaxScenes();
      initLightbox();
      initMediaSlots();
    },
  };
})();
