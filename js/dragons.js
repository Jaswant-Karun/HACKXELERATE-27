/**
 * HackXelerate 2027 — Articulated Photorealistic Dragon Flight Engine
 * Renders segmented dragon-body & dragon-wings RGBA textures onto Canvas
 * with asymmetric wingbeats, body lift heave, trailing tail sine wave,
 * smooth curved flight paths, cloud occlusion fades, and IntersectionObserver pausing.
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
      opacity: 0.72,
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
      opacity: 0.56,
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
      opacity: 0.48,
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
      opacity: 0.78,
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
      opacity: 0.72,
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
      opacity: 0.44,
      startProgress: 0.54,
    },
  };

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function initDragons() {
    const canvases = [...document.querySelectorAll("[data-dragon-preset]")];
    if (!canvases.length) return;

    Promise.all([
      loadImage("assets/images/scenes/dragon-body.webp"),
      loadImage("assets/images/scenes/dragon-wings.webp"),
    ])
      .then(([bodyImg, wingsImg]) => {
        const tw = bodyImg.naturalWidth;
        const th = bodyImg.naturalHeight;
        const shoulderX = tw * 0.52;
        const shoulderY = th * 0.59;
        const tailSplitX = Math.round(tw * 0.38);
        const tailSlices = 5;

        const isReduced = prefersReducedMotion();
        const controllers = [];

        canvases.forEach((canvas) => {
          const presetKey = canvas.getAttribute("data-dragon-preset");
          const cfg = PRESETS[presetKey] || PRESETS.hero;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          const state = {
            canvas,
            ctx,
            cfg,
            width: 0,
            height: 0,
            visible: false,
            progress: cfg.startProgress,
            wingPhase: cfg.startProgress * 12,
          };

          function resize() {
            const parent = canvas.parentElement;
            state.width = canvas.width = (parent && parent.clientWidth) || window.innerWidth;
            state.height = canvas.height = (parent && parent.clientHeight) || 600;
          }

          resize();
          window.addEventListener("resize", resize);
          controllers.push(state);
        });

        function renderDragonFrame(state, dt) {
          const { ctx, cfg, width, height } = state;
          if (!width || !height) return;

          ctx.clearRect(0, 0, width, height);

          if (!isReduced) {
            state.wingPhase += dt * cfg.beatSpeed;
            const totalTravel = width + tw * 0.65;
            state.progress = (state.progress + (cfg.speed * dt) / Math.max(480, totalTravel)) % 1;
          }

          const isMobile = window.innerWidth < 768;
          const baseScale = isMobile ? cfg.scaleMobile : cfg.scaleDesktop;
          const dragonW = tw * baseScale;

          // Position along curved sky flight path
          const span = width + dragonW * 1.45;
          const rawX = state.progress * span - dragonW * 0.72;
          const x = cfg.dir === 1 ? rawX : width - rawX;

          const arcTheta = state.progress * Math.PI * 2;
          const y = height * cfg.baseY + Math.sin(arcTheta) * (height * cfg.arcAmp);
          const slopeY = Math.cos(arcTheta) * (height * cfg.arcAmp) * 2 * Math.PI;
          const bankAngle = Math.max(-0.14, Math.min(0.14, (slopeY / span) * 1.25));

          // Subtle natural cloud-band occlusion fade near screen edges & mid-sky drift
          const edgeFade = Math.min(
            1,
            Math.max(0, state.progress * 7),
            Math.max(0, (1 - state.progress) * 7)
          );
          const cloudMist = 0.86 + 0.14 * Math.cos(state.progress * Math.PI * 3);

          // Asymmetric natural wingbeat + torso heave + pitch
          const wp = state.wingPhase;
          const flapWave = Math.sin(wp) - 0.14 * Math.sin(wp * 2);
          // Smooth positive scale keeping shoulder joint rooted anatomically behind the spine (0.38 .. 1.06)
          const wingScaleY = 0.72 + flapWave * 0.3;
          const wingPitch = Math.cos(wp) * 0.065;
          const bodyLift = -Math.sin(wp) * 7 * baseScale;
          const bodyPitch = Math.cos(wp) * 0.032;

          ctx.save();
          ctx.globalAlpha = cfg.opacity * edgeFade * cloudMist;
          ctx.translate(x, y + bodyLift);
          if (cfg.dir === -1) ctx.scale(-1, 1);
          ctx.rotate(bankAngle + bodyPitch);
          ctx.scale(baseScale, baseScale);

          // Subtle ambient drop shadow under dragon in flight
          ctx.shadowColor = "rgba(4, 6, 10, 0.55)";
          ctx.shadowBlur = 18;
          ctx.shadowOffsetY = 12;

          // 1. Draw articulated wings FIRST, pivoted at shoulder socket so wing root stays tucked cleanly behind body
          ctx.save();
          ctx.translate(shoulderX - tw / 2, shoulderY - th / 2);
          ctx.rotate(wingPitch);
          ctx.scale(1, Math.max(0.32, wingScaleY));
          ctx.drawImage(
            wingsImg,
            0, 0, tw, th,
            -shoulderX, -shoulderY, tw, th
          );
          ctx.restore();

          // 2. Draw articulated trailing tail in 5 wave-lagged slices ON TOP (left 38%)
          const sliceW = tailSplitX / tailSlices;
          for (let s = 0; s < tailSlices; s += 1) {
            const sx = s * sliceW;
            const tailDist = 1 - s / tailSlices;
            const waveY = Math.sin(wp - tailDist * 1.75) * (14 * tailDist);
            ctx.drawImage(
              bodyImg,
              sx, 0, sliceW + 1.5, th,
              sx - tw / 2, -th / 2 + waveY, sliceW + 1.5, th
            );
          }

          // 3. Draw armored chest, shoulder spine, legs, neck & head ON TOP (right 62%)
          ctx.drawImage(
            bodyImg,
            tailSplitX, 0, tw - tailSplitX, th,
            tailSplitX - tw / 2, -th / 2, tw - tailSplitX, th
          );

          ctx.restore();
        }

        // Only animate canvases currently intersecting the viewport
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
        // Silent graceful fallback if dragon textures are absent
      });
  }

  window.HX27_Dragons = { init: initDragons };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDragons, { once: true });
  } else {
    initDragons();
  }
})();
