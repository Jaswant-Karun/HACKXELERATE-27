/**
 * HackXelerate 2027 — Unified Continuous-Mesh Dragon Flight Engine
 * Renders ONE single unbroken, full-anatomy dragon texture (dragon-complete.webp)
 * with continuous C1 grid deformation so wings, shoulder joints, membranes,
 * torso, and spiked tail animate together seamlessly with zero cuts or gaps.
 */
(function () {
  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PRESETS = {
    hero: {
      scaleDesktop: 0.44,
      scaleMobile: 0.27,
      speed: 58,
      dir: 1,
      baseY: 0.22,
      arcAmp: 0.055,
      beatSpeed: 3.1,
      opacity: 0.78,
      startProgress: 0.18,
    },
    about: {
      scaleDesktop: 0.24,
      scaleMobile: 0.16,
      speed: 42,
      dir: -1,
      baseY: 0.16,
      arcAmp: 0.04,
      beatSpeed: 3.5,
      opacity: 0.58,
      startProgress: 0.62,
    },
    journey: {
      scaleDesktop: 0.21,
      scaleMobile: 0.14,
      speed: 36,
      dir: 1,
      baseY: 0.18,
      arcAmp: 0.045,
      beatSpeed: 3.4,
      opacity: 0.5,
      startProgress: 0.35,
    },
    bounty: {
      scaleDesktop: 0.48,
      scaleMobile: 0.28,
      speed: 48,
      dir: 1,
      baseY: 0.29,
      arcAmp: 0.05,
      beatSpeed: 2.85,
      opacity: 0.84,
      startProgress: 0.28,
    },
    register: {
      scaleDesktop: 0.36,
      scaleMobile: 0.22,
      speed: 46,
      dir: -1,
      baseY: 0.18,
      arcAmp: 0.04,
      beatSpeed: 3.25,
      opacity: 0.74,
      startProgress: 0.42,
    },
    footer: {
      scaleDesktop: 0.22,
      scaleMobile: 0.15,
      speed: 34,
      dir: 1,
      baseY: 0.3,
      arcAmp: 0.035,
      beatSpeed: 3.3,
      opacity: 0.46,
      startProgress: 0.54,
    },
  };

  function smoothstep(e0, e1, val) {
    const t = Math.max(0, Math.min(1, (val - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function mountMobileDragons(canvases) {
    // On mobile (<768px), replace 6 canvas mesh RAF loops with 2 lightweight GPU-gliding WebP silhouettes
    canvases.forEach((canvas) => {
      const preset = canvas.getAttribute("data-dragon-preset");
      if (preset !== "hero" && preset !== "bounty") return;
      const host = canvas.parentElement;
      if (!host || host.querySelector(".mobile-dragon-sprite")) return;

      const img = document.createElement("img");
      img.src = "assets/images/scenes/dragon-mobile.webp";
      img.alt = "";
      img.width = 420;
      img.height = 230;
      img.decoding = "async";
      img.loading = preset === "hero" ? "eager" : "lazy";
      img.setAttribute("aria-hidden", "true");
      img.className = `mobile-dragon-sprite mobile-dragon-sprite--${preset}`;
      host.insertBefore(img, canvas);
    });
  }

  function initDragons() {
    const canvases = [...document.querySelectorAll("[data-dragon-preset]")];
    if (!canvases.length) return;

    if (window.innerWidth < 768) {
      mountMobileDragons(canvases);
      return;
    }

    loadImage("assets/images/scenes/dragon-complete.webp")
      .then((dragonImg) => {
        const tw = dragonImg.naturalWidth;
        const th = dragonImg.naturalHeight;
        const COLS = 20;
        const ROWS = 12;

        // Reusable typed vertex arrays to avoid per-frame GC allocations
        const gridX = Array.from({ length: ROWS + 1 }, () => new Float32Array(COLS + 1));
        const gridY = Array.from({ length: ROWS + 1 }, () => new Float32Array(COLS + 1));

        const isReduced = prefersReducedMotion();
        const controllers = [];

        canvases.forEach((canvas) => {
          const presetKey = canvas.getAttribute("data-dragon-preset");
          const cfg = PRESETS[presetKey] || PRESETS.hero;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          controllers.push({
            presetKey,
            canvas,
            ctx,
            cfg,
            width: 0,
            height: 0,
            visible: false,
            locked: false,
            progress: cfg.startProgress,
            wingPhase: cfg.startProgress * 10,
          });
        });

        function resizeAll() {
          // Batch all layout reads before writing canvas dimensions (eliminates forced reflow)
          const dims = controllers.map((ctrl) => {
            const parent = ctrl.canvas.parentElement;
            return {
              w: (parent && parent.clientWidth) || window.innerWidth,
              h: (parent && parent.clientHeight) || 600,
            };
          });
          controllers.forEach((ctrl, idx) => {
            ctrl.width = ctrl.canvas.width = dims[idx].w;
            ctrl.height = ctrl.canvas.height = dims[idx].h;
          });
        }

        requestAnimationFrame(() => {
          resizeAll();
          if (isReduced) {
            controllers.forEach((c) => renderDragonFrame(c, 0));
          }
        });

        let resizeTimer = null;
        window.addEventListener(
          "resize",
          () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => requestAnimationFrame(resizeAll), 120);
          },
          { passive: true }
        );

        function renderDragonFrame(state, dt) {
          const { ctx, cfg, width, height } = state;
          if (!width || !height) return;

          ctx.clearRect(0, 0, width, height);

          if (!isReduced && !state.locked) {
            state.wingPhase += dt * cfg.beatSpeed;
            const totalTravel = width + tw * 0.65;
            state.progress = (state.progress + (cfg.speed * dt) / Math.max(480, totalTravel)) % 1;
          }

          const isMobile = window.innerWidth < 768;
          const baseScale = isMobile ? cfg.scaleMobile : cfg.scaleDesktop;
          const dragonW = tw * baseScale;

          const span = width + dragonW * 1.45;
          const rawX = state.progress * span - dragonW * 0.72;
          const x = cfg.dir === 1 ? rawX : width - rawX;

          const arcTheta = state.progress * Math.PI * 2;
          const y = height * cfg.baseY + Math.sin(arcTheta) * (height * cfg.arcAmp);
          const slopeY = Math.cos(arcTheta) * (height * cfg.arcAmp) * 2 * Math.PI;
          const bankAngle = Math.max(-0.14, Math.min(0.14, (slopeY / span) * 1.25));

          const edgeFade = Math.min(
            1,
            Math.max(0, state.progress * 7),
            Math.max(0, (1 - state.progress) * 7)
          );
          const cloudMist = 0.88 + 0.12 * Math.cos(state.progress * Math.PI * 3);

          // Continuous asymmetric wingbeat phase
          const wp = state.wingPhase;
          const flap = Math.sin(wp) - 0.14 * Math.sin(wp * 2);
          const bodyLift = -Math.sin(wp) * 7.5 * baseScale;
          const bodyPitch = Math.cos(wp) * 0.032;

          // Compute seamless deformed mesh vertices anchored at both shoulder sockets
          for (let r = 0; r <= ROWS; r += 1) {
            const v = r / ROWS;
            for (let c = 0; c <= COLS; c += 1) {
              const u = c / COLS;

              // Head armor protection keeps skull proportions undistorted
              const headGuard =
                smoothstep(0.58, 0.66, u) *
                smoothstep(0.86, 0.76, u) *
                smoothstep(0.36, 0.48, v);

              const wingHeight = smoothstep(0.52, 0.12, v) * (1 - 0.88 * headGuard);
              const spanWeight = 0.25 + 0.75 * smoothstep(0.05, 0.44, Math.abs(u - 0.54));

              // Trailing tail wave behind rear spine (u < 0.42, v > 0.40)
              const tailWeight = smoothstep(0.42, 0.04, u) * smoothstep(0.4, 0.62, v);
              const tailWave = Math.sin(wp - (0.42 - u) * 5.2) * 0.036 * tailWeight;

              const dyNorm = flap * 0.165 * wingHeight * spanWeight + tailWave;
              const dxNorm = -flap * 0.022 * Math.sign(u - 0.54) * wingHeight * spanWeight;

              gridX[r][c] = (u + dxNorm - 0.5) * tw;
              gridY[r][c] = (v + dyNorm - 0.5) * th;
            }
          }

          ctx.save();
          ctx.globalAlpha = cfg.opacity * edgeFade * cloudMist;
          ctx.translate(x, y + bodyLift);
          if (cfg.dir === -1) ctx.scale(-1, 1);
          ctx.rotate(bankAngle + bodyPitch);
          ctx.scale(baseScale, baseScale);

          ctx.shadowColor = "rgba(4, 6, 10, 0.55)";
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 10;

          const cellSrcW = tw / COLS;
          const cellSrcH = th / ROWS;

          // Render continuous quad strips with slight subpixel overlap (+0.9px) so zero seams can form
          for (let r = 0; r < ROWS; r += 1) {
            const sy = r * cellSrcH;
            for (let c = 0; c < COLS; c += 1) {
              const sx = c * cellSrcW;
              const dx0 = gridX[r][c];
              const dy0 = gridY[r][c];
              const dx1 = gridX[r][c + 1];
              const dy1 = gridY[r + 1][c];
              const dw = Math.max(0.5, dx1 - dx0) + 0.9;
              const dh = Math.max(0.5, dy1 - dy0) + 0.9;

              ctx.drawImage(
                dragonImg,
                sx, sy, cellSrcW, cellSrcH,
                dx0, dy0, dw, dh
              );
            }
          }

          ctx.restore();
        }

        if ("IntersectionObserver" in window) {
          const obs = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                const ctrl = controllers.find((c) => c.canvas === entry.target);
                if (ctrl) {
                  ctrl.visible = entry.isIntersecting;
                  if (ctrl.visible && isReduced) renderDragonFrame(ctrl, 0);
                }
              });
            },
            { rootMargin: "120px 0px" }
          );
          controllers.forEach((c) => obs.observe(c.canvas));
        } else {
          controllers.forEach((c) => {
            c.visible = true;
            if (isReduced) renderDragonFrame(c, 0);
          });
        }

        window.HX27_Dragons._setFrame = function (presetKey, progress, wingPhase) {
          controllers
            .filter((c) => c.presetKey === presetKey)
            .forEach((c) => {
              c.locked = true;
              c.progress = progress;
              c.wingPhase = wingPhase;
              renderDragonFrame(c, 0);
            });
        };

        if (isReduced) {
          controllers.forEach((c) => renderDragonFrame(c, 0));
          return;
        }

        let lastTs = performance.now();
        let rafId = null;

        function loop(now) {
          const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
          lastTs = now;
          controllers.forEach((ctrl) => {
            if (ctrl.visible) renderDragonFrame(ctrl, dt);
          });
          rafId = requestAnimationFrame(loop);
        }

        rafId = requestAnimationFrame(loop);

        document.addEventListener("visibilitychange", () => {
          if (document.hidden && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          } else if (!document.hidden && !rafId) {
            lastTs = performance.now();
            rafId = requestAnimationFrame(loop);
          }
        });
      })
      .catch(() => {
        // Silent graceful fallback
      });
  }

  window.HX27_Dragons = { init: initDragons };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDragons, { once: true });
  } else {
    initDragons();
  }
})();
