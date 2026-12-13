/* ==========================================================
   main.js  –  Behaviour shared by every page
   - mobile hamburger menu, active link highlight
   - smooth scrolling, sticky header, back-to-top
   - toast notifications, countdown, stat counters
   - scroll-reveal animation, testimonials slider
   ========================================================== */

(function () {
  "use strict";

  /* ---------- Toast notifications (exposed globally) ---------- */
  function showToast(message, type) {
    let box = document.getElementById("toast-container");
    if (!box) {
      box = document.createElement("div");
      box.id = "toast-container";
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    const toast = document.createElement("div");
    toast.className = "toast toast-" + (type || "info");
    toast.setAttribute("role", type === "error" ? "alert" : "status");
    const icon = type === "success" ? "✓" : type === "error" ? "!" : "i";
    toast.innerHTML = '<span class="toast-icon">' + icon + "</span><span></span>";
    toast.lastChild.textContent = message;
    box.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 350);
    }, 4200);
  }
  window.showToast = showToast;

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 860) setOpen(false); });

    // Highlight the link that matches the current page
    const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    menu.querySelectorAll("a[data-page]").forEach((a) => {
      if (a.dataset.page === current) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- Header shadow + back-to-top ---------- */
  function initScrollUI() {
    const header = document.querySelector(".site-header");
    const topBtn = document.getElementById("back-to-top");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 20);
      if (topBtn) topBtn.classList.toggle("visible", y > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", id);
      });
    });
  }

  /* ---------- Countdown timer ---------- */
  function initCountdown() {
    const box = document.getElementById("countdown");
    if (!box) return;
    const target = new Date(FEST.startDate).getTime();
    const parts = {
      days: box.querySelector('[data-unit="days"]'),
      hours: box.querySelector('[data-unit="hours"]'),
      minutes: box.querySelector('[data-unit="minutes"]'),
      seconds: box.querySelector('[data-unit="seconds"]')
    };
    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        box.innerHTML = '<p class="countdown-live">🎉 The festival is live! Come join the celebration.</p>';
        clearInterval(timer);
        return;
      }
      const s = Math.floor(diff / 1000);
      parts.days.textContent = pad(Math.floor(s / 86400));
      parts.hours.textContent = pad(Math.floor((s % 86400) / 3600));
      parts.minutes.textContent = pad(Math.floor((s % 3600) / 60));
      parts.seconds.textContent = pad(s % 60);
    }
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Animated number counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const run = (el) => {
      const end = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1600;
      const start = performance.now();
      function frame(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(end * eased).toLocaleString("en-IN") + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(run);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => io.observe(c));
  }

  /* ---------- Reveal-on-scroll ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  }

  /* ---------- Testimonials slider ---------- */
  function initTestimonials() {
    const slider = document.getElementById("testimonial-slider");
    if (!slider) return;
    const slides = slider.querySelectorAll(".testimonial");
    const dotsBox = document.getElementById("testimonial-dots");
    let index = 0;
    let timer;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.setAttribute("aria-label", "Show testimonial " + (i + 1));
      dot.addEventListener("click", () => { show(i); restart(); });
      dotsBox.appendChild(dot);
    });
    const dots = dotsBox.querySelectorAll(".dot");

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("active", n === index));
      dots.forEach((d, n) => d.classList.toggle("active", n === index));
    }
    function restart() { clearInterval(timer); timer = setInterval(() => show(index + 1), 6000); }

    document.getElementById("testimonial-prev").addEventListener("click", () => { show(index - 1); restart(); });
    document.getElementById("testimonial-next").addEventListener("click", () => { show(index + 1); restart(); });
    show(0);
    restart();
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    document.querySelectorAll(".js-year").forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initScrollUI();
    initSmoothScroll();
    initCountdown();
    initCounters();
    initReveal();
    initTestimonials();
    initYear();
  });
})();
