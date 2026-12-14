/* Locker Pro site — small enhancements only. The site works without JS. */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var isStatic = params.has("static");
  if (isStatic) document.documentElement.classList.remove("js");

  /* Current year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Sticky header state */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    var closeMenu = function () {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("no-scroll");
    };
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("no-scroll", open);
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* Reveal on scroll. Static previews and browsers without IO show everything. */
  var canReveal = !isStatic && "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canReveal) {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }
  if (canReveal) {
    var targets = document.querySelectorAll(
      ".section-head, .features-head, .backup-head, .feature-card, .backup-card, .unlock-art, .unlock-copy, .record-copy, .record-art, .security-copy, .vault-dial, .faq-intro, .faq-list, .cta-card, .support-card, .contact-card, .guide-step, .trouble, .prose-wrap"
    );
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el, index) {
      el.classList.add("reveal");
      var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : index;
      if (siblings > 0 && siblings < 4) {
        el.style.transitionDelay = (siblings * 55) + "ms";
      }
      observer.observe(el);
    });
  }
})();
