/* ==========================================================
   gallery.js  –  Filterable image grid + lightbox
   ========================================================== */

(function () {
  "use strict";

  const PHOTOS = [
    { src: "assets/images/gallery-01.svg", title: "Dance night on the main stage", category: "Dance" },
    { src: "assets/images/gallery-02.svg", title: "Battle of the bands", category: "Cultural" },
    { src: "assets/images/gallery-03.svg", title: "Hackathon finale", category: "Technical" },
    { src: "assets/images/gallery-04.svg", title: "Coding sprint in the lab", category: "Technical" },
    { src: "assets/images/gallery-05.svg", title: "Trophy ceremony", category: "Sports" },
    { src: "assets/images/gallery-06.svg", title: "Inter-college football finals", category: "Sports" },
    { src: "assets/images/gallery-07.svg", title: "Fashion show runway", category: "Cultural" },
    { src: "assets/images/gallery-08.svg", title: "Photography walk", category: "Cultural" },
    { src: "assets/images/gallery-09.svg", title: "Debate hall", category: "Cultural" },
    { src: "assets/images/gallery-10.svg", title: "Quiz masters", category: "Technical" },
    { src: "assets/images/gallery-11.svg", title: "Opening ceremony fireworks", category: "Celebrations" },
    { src: "assets/images/gallery-12.svg", title: "Closing night crowd", category: "Celebrations" }
  ];
  const FILTERS = ["All", "Cultural", "Dance", "Technical", "Sports", "Celebrations"];

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("gallery-grid");
    const chips = document.getElementById("gallery-chips");
    const box = document.getElementById("lightbox");
    if (!grid || !chips || !box) return;

    const imgEl = box.querySelector(".lightbox-img");
    const capEl = box.querySelector(".lightbox-caption");
    const countEl = box.querySelector(".lightbox-count");
    let visible = PHOTOS.slice();   // photos currently shown (after filtering)
    let current = 0;
    let lastFocus = null;

    /* ----- Build filter chips ----- */
    FILTERS.forEach((f) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (f === "All" ? " active" : "");
      b.textContent = f;
      b.dataset.filter = f;
      b.setAttribute("aria-pressed", f === "All");
      chips.appendChild(b);
    });

    /* ----- Render grid ----- */
    function renderGrid() {
      grid.innerHTML = visible
        .map((p, i) => `
          <button type="button" class="gallery-item" data-index="${i}" aria-label="Open photo: ${escapeHTML(p.title)}">
            <img src="${p.src}" alt="${escapeHTML(p.title)}" loading="lazy" width="800" height="500">
            <span class="gallery-overlay">
              <span class="gallery-tag">${escapeHTML(p.category)}</span>
              <span class="gallery-title">${escapeHTML(p.title)}</span>
            </span>
          </button>`)
        .join("");
    }

    chips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      const f = btn.dataset.filter;
      visible = f === "All" ? PHOTOS.slice() : PHOTOS.filter((p) => p.category === f);
      chips.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c === btn);
        c.setAttribute("aria-pressed", c === btn);
      });
      renderGrid();
    });

    /* ----- Lightbox ----- */
    function show(i) {
      current = (i + visible.length) % visible.length;
      const p = visible[current];
      imgEl.src = p.src;
      imgEl.alt = p.title;
      capEl.textContent = p.title + " · " + p.category;
      countEl.textContent = current + 1 + " / " + visible.length;
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add("modal-open");
      box.querySelector(".lightbox-close").focus();
    }
    function close() {
      box.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocus) lastFocus.focus();
    }

    grid.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item");
      if (item) open(parseInt(item.dataset.index, 10));
    });
    box.querySelector(".lightbox-close").addEventListener("click", close);
    box.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
    box.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
    box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("lightbox-stage")) close(); });

    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });

    // Touch swipe on mobile
    let startX = 0;
    box.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    renderGrid();
  });
})();
