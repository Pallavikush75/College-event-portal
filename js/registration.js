/* ==========================================================
   registration.js  –  Registration form, validation, storage
   Also powers the contact form (same validation helpers).
   ========================================================== */

(function () {
  "use strict";

  /* ---------- Validation helpers ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[6-9]\d{9}$/;           // 10-digit Indian mobile number
  const NAME_RE = /^[A-Za-z][A-Za-z .'-]{1,59}$/;

  function setError(field, message) {
    const group = field.closest(".form-group");
    if (!group) return;
    group.classList.toggle("has-error", Boolean(message));
    const out = group.querySelector(".error-msg");
    if (out) out.textContent = message || "";
    field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  /** Each validator returns an error string, or "" if the value is fine. */
  const rules = {
    fullName(v) {
      if (!v) return "Please enter your full name.";
      if (!NAME_RE.test(v)) return "Use letters only (2–60 characters).";
      return "";
    },
    email(v) {
      if (!v) return "College email is required.";
      if (!EMAIL_RE.test(v)) return "Enter a valid email, e.g. name@college.edu.in";
      return "";
    },
    phone(v) {
      const digits = v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, "");
      if (!v) return "Phone number is required.";
      if (!PHONE_RE.test(digits)) return "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
      return "";
    },
    college(v) { return v.length < 3 ? "Please enter your college name." : ""; },
    studentId(v) {
      if (!v) return "Student / enrollment ID is required.";
      if (!/^[A-Za-z0-9/-]{4,20}$/.test(v)) return "Use 4–20 letters, digits, / or -.";
      return "";
    },
    branch(v) { return v ? "" : "Please select your branch."; },
    year(v) { return v ? "" : "Please select your year of study."; },
    event(v) { return v ? "" : "Please choose an event."; },
    message(v) { return v.length > 300 ? "Message can be at most 300 characters." : ""; },
    subject(v) { return v.length < 3 ? "Please enter a subject." : ""; },
    contactMessage(v) {
      if (!v) return "Please write a message.";
      if (v.length < 10) return "Message should be at least 10 characters.";
      if (v.length > 500) return "Message can be at most 500 characters.";
      return "";
    }
  };

  /** Validate one field using its data-rule attribute. Returns true if valid. */
  function validateField(field) {
    const rule = field.dataset.rule;
    if (!rule || !rules[rule]) return true;
    const err = rules[rule](field.value.trim());
    setError(field, err);
    return !err;
  }

  /** Attach live validation to every field in a form. */
  function attachLiveValidation(form) {
    form.querySelectorAll("[data-rule]").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".form-group").classList.contains("has-error")) validateField(field);
      });
    });
  }

  /** Validate the whole form; focuses the first invalid field. */
  function validateForm(form) {
    let firstBad = null;
    form.querySelectorAll("[data-rule]").forEach((field) => {
      if (!validateField(field) && !firstBad) firstBad = field;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  /** Attach a live character counter to a textarea. */
  function attachCounter(textarea, counter, max) {
    const update = () => {
      counter.textContent = textarea.value.length + " / " + max;
      counter.classList.toggle("over", textarea.value.length > max);
    };
    textarea.addEventListener("input", update);
    update();
  }

  /* ---------- Registration ID ---------- */
  function generateRegistrationId(existing) {
    let id;
    do {
      const stamp = Date.now().toString(36).toUpperCase().slice(-5);
      const rand = Math.random().toString(36).toUpperCase().slice(2, 6).padEnd(4, "X");
      id = "AF27-" + stamp + rand;
    } while (existing.some((r) => r.registrationId === id));
    return id;
  }

  /* ---------- Registration page ---------- */
  function initRegistration() {
    const form = document.getElementById("registration-form");
    if (!form) return;

    const eventSelect = document.getElementById("event");
    const feeNote = document.getElementById("fee-note");
    const msgBox = document.getElementById("message");

    // Fill the event dropdown
    EVENTS.forEach((ev) => {
      const o = document.createElement("option");
      o.value = ev.id;
      o.textContent = ev.name + " (" + formatFee(ev.fee) + ")";
      eventSelect.appendChild(o);
    });

    // Preselect from ?event=hackathon
    const preset = new URLSearchParams(location.search).get("event");
    if (preset && getEventById(preset)) eventSelect.value = preset;

    function updateFeeNote() {
      const ev = getEventById(eventSelect.value);
      if (!ev) { feeNote.hidden = true; return; }
      feeNote.hidden = false;
      feeNote.innerHTML =
        "<strong>" + escapeHTML(ev.name) + "</strong> · " + formatDate(ev.date) + ", " + escapeHTML(ev.time) +
        " · " + escapeHTML(ev.venue) + " · Fee: <strong>" + formatFee(ev.fee) + "</strong>";
    }
    eventSelect.addEventListener("change", updateFeeNote);
    updateFeeNote();

    attachLiveValidation(form);
    attachCounter(msgBox, document.getElementById("message-counter"), 300);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(form)) {
        showToast("Please fix the highlighted fields.", "error");
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const registrations = Store.get(FEST.storageKeys.registrations, []);
      const email = data.email.trim().toLowerCase();

      // Block duplicate registration (same email + same event)
      const duplicate = registrations.find((r) => r.email === email && r.eventId === data.event);
      if (duplicate) {
        setError(document.getElementById("email"), "This email is already registered for this event.");
        document.getElementById("email").focus();
        showToast("Already registered! Your ID is " + duplicate.registrationId, "error");
        return;
      }

      const ev = getEventById(data.event);
      const record = {
        registrationId: generateRegistrationId(registrations),
        fullName: data.fullName.trim(),
        email: email,
        phone: data.phone.replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, ""),
        college: data.college.trim(),
        studentId: data.studentId.trim().toUpperCase(),
        branch: data.branch,
        year: data.year,
        eventId: ev.id,
        eventName: ev.name,
        fee: ev.fee,
        gender: data.gender || "Not specified",
        message: (data.message || "").trim(),
        registeredAt: new Date().toISOString()
      };
      registrations.push(record);
      Store.set(FEST.storageKeys.registrations, registrations);

      showConfirmation(record);
      form.reset();
      updateFeeNote();
      document.getElementById("message-counter").textContent = "0 / 300";
      renderMyRegistrations();
      showToast("Registration successful!", "success");
    });

    renderMyRegistrations();
    initConfirmationModal();

    const clearBtn = document.getElementById("clear-registrations");
    clearBtn.addEventListener("click", () => {
      if (!Store.get(FEST.storageKeys.registrations, []).length) return;
      if (confirm("Delete all demo registrations stored in this browser?")) {
        Store.set(FEST.storageKeys.registrations, []);
        renderMyRegistrations();
        showToast("All demo registrations cleared.", "info");
      }
    });

    // Cancel a single registration
    document.getElementById("my-registrations").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cancel]");
      if (!btn) return;
      const list = Store.get(FEST.storageKeys.registrations, []).filter((r) => r.registrationId !== btn.dataset.cancel);
      Store.set(FEST.storageKeys.registrations, list);
      renderMyRegistrations();
      showToast("Registration cancelled.", "info");
    });
  }

  /* ---------- "My registrations" list ---------- */
  function renderMyRegistrations() {
    const box = document.getElementById("my-registrations");
    if (!box) return;
    const list = Store.get(FEST.storageKeys.registrations, []);
    document.getElementById("registration-count").textContent = list.length;
    if (!list.length) {
      box.innerHTML = '<p class="muted">No registrations yet. Submit the form to see it here.</p>';
      return;
    }
    box.innerHTML = list
      .slice()
      .reverse()
      .map((r) => `
        <div class="reg-item">
          <div>
            <strong>${escapeHTML(r.eventName)}</strong>
            <span class="reg-id">${escapeHTML(r.registrationId)}</span>
            <small>${escapeHTML(r.fullName)} · ${escapeHTML(r.email)}</small>
          </div>
          <button type="button" class="link-btn" data-cancel="${escapeHTML(r.registrationId)}" aria-label="Cancel registration ${escapeHTML(r.registrationId)}">Cancel</button>
        </div>`)
      .join("");
  }

  /* ---------- Confirmation modal ---------- */
  function showConfirmation(r) {
    const modal = document.getElementById("confirm-modal");
    const ev = getEventById(r.eventId);
    modal.querySelector(".confirm-details").innerHTML = `
      <div class="reg-id-big" aria-label="Registration ID">${escapeHTML(r.registrationId)}</div>
      <dl class="detail-grid">
        <div><dt>Name</dt><dd>${escapeHTML(r.fullName)}</dd></div>
        <div><dt>Event</dt><dd>${escapeHTML(r.eventName)}</dd></div>
        <div><dt>Date &amp; time</dt><dd>${formatDate(ev.date)}, ${escapeHTML(ev.time)}</dd></div>
        <div><dt>Venue</dt><dd>${escapeHTML(ev.venue)}</dd></div>
        <div><dt>Email</dt><dd>${escapeHTML(r.email)}</dd></div>
        <div><dt>Fee</dt><dd>${formatFee(r.fee)}</dd></div>
      </dl>`;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }

  function initConfirmationModal() {
    const modal = document.getElementById("confirm-modal");
    if (!modal) return;
    const close = () => { modal.hidden = true; document.body.classList.remove("modal-open"); };
    modal.addEventListener("click", (e) => {
      if (e.target.matches("[data-close]") || e.target.closest(".modal-close")) close();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });
    document.getElementById("print-confirmation").addEventListener("click", () => window.print());
  }

  /* ---------- Contact page form ---------- */
  function initContact() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    attachLiveValidation(form);
    attachCounter(document.getElementById("contact-message"), document.getElementById("contact-counter"), 500);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(form)) {
        showToast("Please fix the highlighted fields.", "error");
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      const messages = Store.get(FEST.storageKeys.messages, []);
      messages.push({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        subject: data.subject.trim(),
        message: data.message.trim(),
        sentAt: new Date().toISOString()
      });
      Store.set(FEST.storageKeys.messages, messages);

      form.reset();
      document.getElementById("contact-counter").textContent = "0 / 500";
      const ok = document.getElementById("contact-success");
      ok.hidden = false;
      ok.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("Message sent! (demo – stored in your browser)", "success");
      setTimeout(() => { ok.hidden = true; }, 8000);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initRegistration();
    initContact();
  });
})();
