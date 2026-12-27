/**
 * HackXelerate 2027 — Sticky Transparent-to-Dark Navigation, Scroll Spy & Mobile Drawer
 */
(function () {
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("drawer-close-btn");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-nav-link-btn");
    const navLinks = document.querySelectorAll(".nav-link");

    function onScroll() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    document.querySelectorAll('.scroll-cue[href^="#"]').forEach((cue) => {
      cue.addEventListener("click", (event) => {
        const target = document.querySelector(cue.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    function openDrawer() {
      if (!drawer || !backdrop || !menuBtn) return;
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      menuBtn.classList.add("is-active");
      drawer.setAttribute("aria-hidden", "false");
      backdrop.setAttribute("aria-hidden", "false");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer || !backdrop || !menuBtn) return;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      menuBtn.classList.remove("is-active");
      drawer.setAttribute("aria-hidden", "true");
      backdrop.setAttribute("aria-hidden", "true");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    }

    if (menuBtn) {
      menuBtn.addEventListener("click", () => {
        if (drawer && drawer.classList.contains("is-open")) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    mobileLinks.forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
        closeDrawer();
        if (menuBtn) menuBtn.focus();
      }
    });

    // Active section highlight via IntersectionObserver
    if ("IntersectionObserver" in window && navLinks.length > 0) {
      const linkById = new Map();
      navLinks.forEach((link) => {
        const hash = link.getAttribute("href");
        if (hash && hash.startsWith("#")) {
          linkById.set(hash.slice(1), link);
        }
      });

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeLink = linkById.get(entry.target.id);
            if (!activeLink) return;
            navLinks.forEach((l) => l.classList.remove("is-active"));
            activeLink.classList.add("is-active");
          });
        },
        { rootMargin: "-38% 0px -52% 0px", threshold: 0.01 }
      );

      linkById.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
      });
    }
  }

  window.HX27_Navigation = { init: initNavigation };
})();
