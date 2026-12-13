/* ==========================================================
   events.js  –  Event cards, filter, search, details modal
   Works on index.html (upcoming preview) and events.html (full list)
   ========================================================== */

(function () {
  "use strict";

  /** Build the HTML for one event card. */
  function cardHTML(ev) {
    return `
      <article class="event-card reveal in" data-id="${ev.id}">
        <div class="event-media">
          <img src="${ev.image}" alt="${escapeHTML(ev.name)} poster" loading="lazy" width="800" height="500">
          <span class="badge badge-category">${escapeHTML(ev.category)}</span>
          <span class="badge badge-fee ${ev.fee === 0 ? "free" : ""}">${formatFee(ev.fee)}</span>
        </div>
        <div class="event-body">
          <h3>${escapeHTML(ev.name)}</h3>
          <p class="event-short">${escapeHTML(ev.short)}</p>
          <ul class="event-meta">
            <li><span aria-hidden="true">📅</span> ${formatDate(ev.date)} · ${escapeHTML(ev.time)}</li>
            <li><span aria-hidden="true">📍</span> ${escapeHTML(ev.venue)}</li>
          </ul>
          <div class="event-actions">
            <button type="button" class="btn btn-ghost btn-sm js-details" data-id="${ev.id}">View Details</button>
            <a class="btn btn-primary btn-sm" href="registration.html?event=${ev.id}">Register Now</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Details modal ---------- */
  let lastFocus = null;

  function openModal(id) {
    const ev = getEventById(id);
    const modal = document.getElementById("event-modal");
    if (!ev || !modal) return;
    lastFocus = document.activeElement;

    modal.querySelector(".modal-body").innerHTML = `
      <img class="modal-img" src="${ev.image}" alt="${escapeHTML(ev.name)} poster">
      <div class="modal-content">
        <span class="badge badge-category static">${escapeHTML(ev.category)}</span>
        <h2 id="modal-title">${escapeHTML(ev.name)}</h2>
        <p>${escapeHTML(ev.description)}</p>
        <dl class="detail-grid">
          <div><dt>Date</dt><dd>${formatDate(ev.date)}</dd></div>
          <div><dt>Time</dt><dd>${escapeHTML(ev.time)}</dd></div>
          <div><dt>Venue</dt><dd>${escapeHTML(ev.venue)}</dd></div>
          <div><dt>Fee</dt><dd>${formatFee(ev.fee)}</dd></div>
          <div><dt>Team size</dt><dd>${escapeHTML(ev.teamSize)}</dd></div>
          <div><dt>Prize</dt><dd>${escapeHTML(ev.prize)}</dd></div>
        </dl>
        <h4>Rules</h4>
        <ul class="rule-list">${ev.rules.map((r) => "<li>" + escapeHTML(r) + "</li>").join("")}</ul>
        <a class="btn btn-primary" href="registration.html?event=${ev.id}">Register for ${escapeHTML(ev.name)}</a>
      </div>`;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    const modal = document.getElementById("event-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }

  function bindModal(root) {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-details");
      if (btn) openModal(btn.dataset.id);
    });
    const modal = document.getElementById("event-modal");
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target.matches("[data-close]") || e.target.closest(".modal-close")) closeModal();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  }

  /* ---------- Home page: first six events ---------- */
  function initHomePreview() {
    const grid = document.getElementById("upcoming-events");
    if (!grid) return;
    // Show the six events that happen first (sorted by date, then time order in list)
    const upcoming = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
    grid.innerHTML = upcoming.map(cardHTML).join("");
    bindModal(grid);
  }

  /* ---------- Events page: filter + search ---------- */
  function initEventsPage() {
    const grid = document.getElementById("events-grid");
    if (!grid) return;

    const search = document.getElementById("event-search");
    const chips = document.getElementById("category-chips");
    const empty = document.getElementById("no-results");
    const count = document.getElementById("result-count");
    const clear = document.getElementById("clear-filters");
    const sortSel = document.getElementById("event-sort");
    let category = "All";

    // Build the category chips
    ["All", ...CATEGORIES].forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (cat === "All" ? " active" : "");
      b.textContent = cat;
      b.dataset.category = cat;
      b.setAttribute("aria-pressed", cat === "All");
      chips.appendChild(b);
    });

    function render() {
      const q = search.value.trim().toLowerCase();
      let list = EVENTS.filter((ev) => {
        const okCat = category === "All" || ev.category === category;
        const okText = !q || ev.name.toLowerCase().includes(q) || ev.short.toLowerCase().includes(q) || ev.category.toLowerCase().includes(q);
        return okCat && okText;
      });

      if (sortSel.value === "date") list.sort((a, b) => a.date.localeCompare(b.date));
      if (sortSel.value === "name") list.sort((a, b) => a.name.localeCompare(b.name));
      if (sortSel.value === "fee") list.sort((a, b) => a.fee - b.fee);

      grid.innerHTML = list.map(cardHTML).join("");
      empty.hidden = list.length > 0;
      grid.hidden = list.length === 0;
      count.textContent = list.length + (list.length === 1 ? " event found" : " events found");
    }

    chips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      category = btn.dataset.category;
      chips.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c === btn);
        c.setAttribute("aria-pressed", c === btn);
      });
      render();
    });
    search.addEventListener("input", render);
    sortSel.addEventListener("change", render);
    clear.addEventListener("click", () => {
      search.value = "";
      category = "All";
      sortSel.value = "default";
      chips.querySelectorAll(".chip").forEach((c) => {
        const on = c.dataset.category === "All";
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on);
      });
      render();
      search.focus();
    });

    bindModal(grid);

    // Deep link support: events.html?category=Technical or #hackathon
    const params = new URLSearchParams(location.search);
    const wanted = params.get("category");
    if (wanted && CATEGORIES.includes(wanted)) {
      category = wanted;
      chips.querySelectorAll(".chip").forEach((c) => {
        const on = c.dataset.category === wanted;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on);
      });
    }
    render();
    const hashId = location.hash.slice(1);
    if (hashId && getEventById(hashId)) openModal(hashId);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHomePreview();
    initEventsPage();
  });
})();
