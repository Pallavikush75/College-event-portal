# Aurora Fest 2027 – College Event Management Portal

## 1. Project Overview
A complete, responsive, frontend-only portal for a college festival, built with **HTML5, CSS3 and Vanilla JavaScript** only. Visitors can browse events, register, view a gallery and contact the organizers. All names, contacts and data are **sample/placeholder** content.

## 2. Objectives
- Build a professional multi-page website without frameworks or backend.
- Practise DOM manipulation, form validation, events and browser storage.
- Deliver a mobile-first, accessible, GitHub Pages-ready project.

## 3. Features
- Home: hero, CTAs, countdown timer, animated statistics, upcoming events, highlights, testimonials slider, footer.
- Events: 9 events, category filter, name search, sorting, details modal, "no results" message.
- Registration: 10-field form, live validation, 10-digit Indian mobile check, unique registration ID, duplicate prevention (same email + same event), confirmation modal, list of your registrations.
- Gallery: responsive grid, category filter, hover effects, lightbox with previous/next, close, keyboard and swipe support.
- Contact: sample committee details, validated contact form, success message, social links.
- Hamburger menu, smooth scrolling, active link highlight, back-to-top, toast notifications.

## 4. Technologies Used
HTML5 · CSS3 (Grid, Flexbox, custom properties, animations, media queries) · Vanilla JavaScript (ES6) · localStorage. Fonts (Inter, Space Grotesk) load from Google Fonts with system-font fallback.

## 5. Project Folder Structure
```
college-event-portal/
├── index.html
├── events.html
├── registration.html
├── gallery.html
├── contact.html
├── css/style.css
├── js/
│   ├── data.js          (shared event data + localStorage helper)
│   ├── main.js          (nav, countdown, counters, toasts, slider)
│   ├── events.js        (cards, filter, search, modal)
│   ├── registration.js  (registration + contact validation)
│   └── gallery.js       (grid + lightbox)
├── assets/
│   ├── images/          (original SVG artwork – never broken)
│   └── icons/           (logo, favicon, social icons)
└── README.md
```

## 6. Installation and Setup
No installation is needed. No Node.js, npm or server is required.

## 7. How to Run
Unzip the folder and double-click `index.html` (or right-click → Open with → your browser). Everything works from `file://`.

## 8. JavaScript Functionality
| File | Responsibility |
|---|---|
| `data.js` | `EVENTS` array, date/fee formatting, `Store` wrapper around localStorage |
| `main.js` | Hamburger menu, active link, sticky header, back-to-top, smooth scroll, countdown to `FEST.startDate`, count-up stats, scroll reveal, testimonials, toasts (`showToast`) |
| `events.js` | Renders cards, filters by category, searches by name, sorts, opens details modal, deep links (`events.html?category=Technical`) |
| `registration.js` | Rule-based validation (`data-rule` attributes), duplicate check, ID generation, confirmation modal, contact form |
| `gallery.js` | Filterable grid, lightbox (buttons, ← → Esc keys, swipe) |

## 9. localStorage Implementation
Two keys are used:
- `aurora_registrations` – array of registration objects (ID, name, email, phone, college, student ID, branch, year, event, fee, gender, message, timestamp).
- `aurora_messages` – array of contact messages.

Data stays in **your browser only**. Use the "Clear all demo data" button on the registration page, or clear site data in the browser, to reset. If storage is blocked (private mode) the app falls back to in-memory storage.

Registration ID format: `AF27-` + timestamp part + random part (e.g. `AF27-252PG8ERT`).

## 10. Responsive Design
Mobile-friendly layouts use CSS Grid/Flexbox with breakpoints at 1024px, 860px (hamburger menu) and 640px (single column). Images scale with `max-width: 100%`, tap targets are at least 42–46px, forms stack on small screens, and horizontal scrolling is prevented. `prefers-reduced-motion` is respected.

## 11. Limitations
- No backend: registrations are not sent anywhere and cannot be seen by organizers.
- localStorage is per browser/device and can be cleared by the user.
- No real payments, emails or authentication.
- Images are generated illustrations; swap in real photos for a real fest.

## 12. Future Scope
Backend + database, admin dashboard, email/SMS confirmation, online payments, QR-code tickets, login for participants, live schedule and results.

## 13. Customising
- Festival date: `FEST.startDate` in `js/data.js`.
- Events: edit the `EVENTS` array in `js/data.js`.
- Gallery photos: edit `PHOTOS` in `js/gallery.js` and put images in `assets/images/`.
- Contact details: replace the sample text in `contact.html` and the footer.

## 14. Upload to GitHub
1. Create an account and a new **public** repository (e.g. `college-event-portal`) on github.com. Do not add a README there.
2. In the project folder run:
```bash
git init
git add .
git commit -m "Initial commit: College Event Portal"
git branch -M main
git remote add origin https://github.com/<your-username>/college-event-portal.git
git push -u origin main
```
(No Git? On the repo page choose **Add file → Upload files**, drag in the folder contents, and commit.)

## 15. Host with GitHub Pages
1. Open the repository → **Settings → Pages**.
2. Under **Build and deployment**, set Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`, then **Save**.
3. Wait 1–2 minutes. Your site goes live at `https://<your-username>.github.io/college-event-portal/`.
4. After every change, `git add . && git commit -m "update" && git push` re-deploys it.
