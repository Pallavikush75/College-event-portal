/* ==========================================================
   data.js  –  Shared sample data for Aurora Fest 2027
   Loaded before every other script. All values are SAMPLE data.
   ========================================================== */

const FEST = {
  name: "Aurora Fest 2027",
  // Festival starts here – used by the countdown timer (local time).
  startDate: "2027-03-18T09:00:00",
  storageKeys: {
    registrations: "aurora_registrations",
    messages: "aurora_messages"
  }
};

/* Categories used by the filter chips on the Events page */
const CATEGORIES = ["Technical", "Cultural", "Literary", "Creative", "Sports"];

/* The nine festival events */
const EVENTS = [
  {
    id: "hackathon",
    name: "Hackathon",
    category: "Technical",
    image: "assets/images/event-hackathon.svg",
    short: "24 hours of building, breaking and shipping. Turn an idea into a working prototype.",
    description:
      "Form a team, pick a problem statement and build a working prototype in 24 non-stop hours. Mentors from the industry panel will guide you, and the best projects pitch live on the main stage.",
    date: "2027-03-18", time: "10:00 AM", venue: "Innovation Lab, Block C",
    fee: 300, teamSize: "2 – 4 members", prize: "₹50,000 + goodies",
    rules: ["Teams of 2 to 4 students.", "Bring your own laptop and chargers.", "Pre-existing code is not allowed.", "Judging is on innovation, impact and demo quality."]
  },
  {
    id: "dance",
    name: "Dance Competition",
    category: "Cultural",
    image: "assets/images/event-dance.svg",
    short: "Solo and group performances across classical, contemporary and hip-hop styles.",
    description:
      "Light up the main stage with your moves. Choose any dance style and perform a 5-minute act in front of a panel of professional choreographers and a cheering crowd.",
    date: "2027-03-19", time: "05:00 PM", venue: "Main Auditorium",
    fee: 200, teamSize: "Solo or group (up to 8)", prize: "₹30,000 + trophy",
    rules: ["Maximum performance time is 5 minutes.", "Submit your music track in advance.", "Vulgar content leads to disqualification.", "Props are allowed with prior approval."]
  },
  {
    id: "singing",
    name: "Singing Competition",
    category: "Cultural",
    image: "assets/images/event-singing.svg",
    short: "Show off your voice in a two-round live singing contest with a live band.",
    description:
      "Two rounds – an elimination round followed by a grand finale with live band accompaniment. Sing in any language and genre, from soulful ghazals to modern pop.",
    date: "2027-03-19", time: "11:00 AM", venue: "Open Air Theatre",
    fee: 150, teamSize: "Solo", prize: "₹20,000 + studio session",
    rules: ["Songs can be in any language.", "Karaoke tracks are allowed in round one.", "Finalists perform with the live band.", "Time limit: 4 minutes per round."]
  },
  {
    id: "coding",
    name: "Coding Challenge",
    category: "Technical",
    image: "assets/images/event-coding.svg",
    short: "Solve algorithmic problems against the clock on an online judge.",
    description:
      "A competitive programming contest featuring data structures, algorithms and logical puzzles. Climb the live leaderboard and prove your problem-solving speed.",
    date: "2027-03-18", time: "02:00 PM", venue: "Computer Centre, Lab 3",
    fee: 0, teamSize: "Solo", prize: "₹15,000 + certificates",
    rules: ["C, C++, Java and Python are supported.", "No internet access except the judge.", "Ranking is by score, then by time.", "Plagiarism leads to immediate disqualification."]
  },
  {
    id: "debate",
    name: "Debate Competition",
    category: "Literary",
    image: "assets/images/event-debate.svg",
    short: "Sharpen your arguments in a parliamentary-style debate on current topics.",
    description:
      "Two-member teams argue for and against motions on technology, society and policy. Topics are announced 15 minutes before each round, so quick thinking is key.",
    date: "2027-03-20", time: "10:30 AM", venue: "Seminar Hall 2",
    fee: 100, teamSize: "2 members", prize: "₹10,000 + trophy",
    rules: ["English or Hindi is allowed.", "Each speaker gets 5 minutes.", "Respectful language is mandatory.", "The judges' decision is final."]
  },
  {
    id: "photography",
    name: "Photography Contest",
    category: "Creative",
    image: "assets/images/event-photography.svg",
    short: "Capture the spirit of the fest. Theme: 'Moments in Motion'.",
    description:
      "Roam the campus for three hours and submit your three best frames on the theme 'Moments in Motion'. Light edits are fine; heavy manipulation is not.",
    date: "2027-03-19", time: "08:30 AM", venue: "Campus Wide (start: Main Gate)",
    fee: 0, teamSize: "Solo", prize: "₹8,000 + exhibition",
    rules: ["Maximum 3 photos per participant.", "Mobile cameras are allowed.", "Submit original JPEG files.", "Winners are displayed in the gallery."]
  },
  {
    id: "fashion",
    name: "Fashion Show",
    category: "Cultural",
    image: "assets/images/event-fashion.svg",
    short: "Walk the ramp with themed collections, creativity and confidence.",
    description:
      "Teams present a themed collection on the runway. Costumes, styling, choreography and overall impact are scored by a panel of designers.",
    date: "2027-03-20", time: "06:30 PM", venue: "Main Auditorium",
    fee: 250, teamSize: "Team of 6 – 12", prize: "₹35,000 + trophy",
    rules: ["Each team gets 8 minutes.", "Theme must be declared at registration.", "Own costumes and makeup are required.", "No offensive or political content."]
  },
  {
    id: "quiz",
    name: "Quiz Competition",
    category: "Literary",
    image: "assets/images/event-quiz.svg",
    short: "General knowledge, tech, pop culture and current affairs in one thrilling quiz.",
    description:
      "A written prelims followed by a buzzer-round finale. Expect questions on science, technology, sports, movies, history and current events.",
    date: "2027-03-20", time: "02:00 PM", venue: "Seminar Hall 1",
    fee: 50, teamSize: "2 members", prize: "₹7,000 + hampers",
    rules: ["Teams of exactly 2.", "Phones must be switched off.", "Top 6 teams reach the finals.", "Ties are broken by a sudden-death question."]
  },
  {
    id: "sports",
    name: "Sports Tournament",
    category: "Sports",
    image: "assets/images/event-sports.svg",
    short: "Football, cricket, volleyball and athletics – compete for the overall championship.",
    description:
      "Inter-college tournaments across football, box cricket, volleyball and track events. Every victory adds to your college's points on the championship table.",
    date: "2027-03-18", time: "08:00 AM", venue: "College Sports Ground",
    fee: 500, teamSize: "Team of 7 – 15", prize: "₹60,000 + championship trophy",
    rules: ["Bring a valid college ID card.", "Sports kit is the team's responsibility.", "Fixtures are shared a day before.", "The referee's decision is final."]
  }
];

/* ---------- Small helpers shared by several pages ---------- */

/** Find an event by id. */
function getEventById(id) {
  return EVENTS.find((e) => e.id === id) || null;
}

/** "Free" or "₹300". */
function formatFee(fee) {
  return fee === 0 ? "Free" : "₹" + fee;
}

/** "Thu, 18 Mar 2027". */
function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

/** Escape text before inserting into innerHTML. */
function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- localStorage wrapper (falls back to memory) ---------- */
const memoryStore = {};
const Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return key in memoryStore ? memoryStore[key] : fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      memoryStore[key] = value; // private mode / storage disabled
    }
  }
};
