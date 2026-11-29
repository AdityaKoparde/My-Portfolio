/* ===== EDIT THIS BLOCK: all site content lives here ===== */
const CONFIG = {
  name: "Aditya B Koparde",
  role: "Computer Science and Business Systems student at Visvesvaraya Technological University. I build full-stack products — React and TypeScript in front, Node and Python services behind.",
  availability: "Open to internships · remote or on-site around Belagavi",
  resume: "Aditya_B_Koparde_Resume.pdf",
  about: [
    "I'm studying Computer Science and Business Systems at VTU — a course that sits between computer science and how a business actually runs. Most of what I know comes from building: a multilingual civic grievance platform with its own Python AI service, a food-rescue dispatcher for surplus canteen meals, and VetScan360, an animal-screening tool I'm building for an IDT project.",
    "I'm looking for an internship or a first real project where the work matters, the feedback is honest, and I can be useful while I learn. I'd rather be corrected than flattered."
  ],
  now: "Currently working on VetScan360 for an IDT project.",
  basedIn: "Belagavi, Karnataka, India",

  education: [
    {
      year: "2026 — present",
      title: "B.Tech, Computer Science and Business Systems",
      org: "Visvesvaraya Technological University",
      note: "Coursework in programming, databases and business systems."
    },
    {
      year: "2025 — 2026",
      title: "Higher Secondary, Class 12",
      org: "PM SHRI Kendriya Vidyalaya No. 2, Belagavi Cantt.",
      note: ""
    },
    {
      year: "2023 — 2024",
      title: "Secondary, Class 10",
      org: "Dr. Rajendra Prasad Kendriya Vidyalaya, President Estate",
      note: ""
    }
  ],

  skills: [
    { group: "Languages & data", items: ["Python", "C", "MySQL", "HTML", "CSS", "JavaScript"] },
    { group: "Tools", items: ["Canva", "MS Office"] }
  ],

  projects: [
    {
      year: "2026",
      title: "VetScan360",
      text: "AI screening for animal disease — a photo plus vitals compared against a reference table, built as an IDT project. Preliminary screening only, never a diagnosis.",
      stack: "JavaScript · offline-first · ESP vitals firmware",
      live: "https://vetscan360.vercel.app",
      repo: "https://github.com/AdityaKoparde/vetscan360"
    },
    {
      year: "2026",
      title: "SKYLINE Weather",
      text: "A full-stack weather app: search a city and get current conditions, hourly and multi-day forecast in one clean screen.",
      stack: "TypeScript · full stack · REST weather API",
      live: "https://skyline-weather-app-gilt.vercel.app/",
      repo: "https://github.com/AdityaKoparde/SKYLINE-Weather-app"
    },
    {
      year: "2026",
      title: "TaskMate",
      text: "A responsive task manager for students — add assignments, set deadlines, and see what's due without opening a spreadsheet.",
      stack: "HTML · CSS · JavaScript · localStorage",
      live: "https://taskmate-omfv.onrender.com/",
      repo: "https://github.com/AdityaKoparde/TaskMate"
    },
    {
      year: "2026",
      title: "Basic Java Quiz",
      text: "A small quiz site written as a college task: timed questions, instant scoring, and a result summary at the end.",
      stack: "JavaScript · HTML · CSS",
      live: "https://basic-java-quiz.vercel.app",
      repo: "https://github.com/AdityaKoparde/A-Basic-Java-Quiz-Site"
    }
  ],
  projectsMeta: "Four builds · all deployed",

  languages: [
    { name: "English", level: "Reading, speaking, writing" },
    { name: "Hindi", level: "Reading, speaking, writing" },
    { name: "Marathi", level: "Spoken and understood" },
    { name: "Kannada", level: "Spoken and understood" }
  ],

  email: "adityakoparde001@gmail.com",
  linkedin: "https://www.linkedin.com/in/aditya-koparde-2b89b0430",
  github: "https://github.com/AdityaKoparde",
  footer: "© 2026 Aditya B Koparde"
};
/* ===== END EDIT BLOCK ===== */

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- render content ---------- */
$("#name").textContent = CONFIG.name;
$("#role").textContent = CONFIG.role;
$("#availability").textContent = CONFIG.availability;
$("#resume").href = CONFIG.resume;
$("#now").textContent = CONFIG.now;
$("#based").textContent = CONFIG.basedIn;
$("#projects-meta").textContent = CONFIG.projectsMeta;
$("#foot-name").textContent = CONFIG.footer;
$("#foot-loc").textContent = CONFIG.basedIn;

$("#about-body").innerHTML = CONFIG.about.map(p => `<p>${esc(p)}</p>`).join("");

$("#timeline").innerHTML = CONFIG.education.map(j => `
  <div class="tl-row">
    <div class="tl-year">${esc(j.year)}</div>
    <div class="tl-body">
      <h3 class="tl-title">${esc(j.title)}</h3>
      <p class="tl-org">${esc(j.org)}</p>
      ${j.note ? `<p class="tl-note">${esc(j.note)}</p>` : ""}
    </div>
  </div>`).join("");

$("#skills-body").innerHTML = CONFIG.skills.map(g => `
  <div class="skill-group">
    <p class="label">${esc(g.group)}</p>
    ${g.items.map(i => `<div class="skill-row">${esc(i)}</div>`).join("")}
  </div>`).join("");

$("#projects-list").innerHTML = CONFIG.projects.map(p => `
  <article class="proj">
    <div class="proj-year">${esc(p.year)}</div>
    <div class="proj-body">
      <h3 class="proj-title">${esc(p.title)}</h3>
      <p class="proj-text">${esc(p.text)}</p>
      <p class="proj-stack">${esc(p.stack)}</p>
    </div>
    <div class="proj-links">
      ${p.live ? `<a class="live" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live</a>` : ""}
      ${p.repo ? `<a class="repo" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">Repo</a>` : ""}
    </div>
  </article>`).join("");

$("#langs").innerHTML = CONFIG.languages.map(l => `
  <div class="lang">
    <h3 class="lang-name">${esc(l.name)}</h3>
    <p class="lang-level">${esc(l.level)}</p>
  </div>`).join("");

$("#email-link").textContent = CONFIG.email;
$("#email-link").href = "mailto:" + CONFIG.email;
$("#li").href = CONFIG.linkedin;
$("#gh").href = CONFIG.github;

/* ---------- theme ---------- */
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4m0-12.8-1.4 1.4m-10 10-1.4 1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>';
const themeBtn = $("#theme");

function isDark() {
  const t = document.documentElement.dataset.theme;
  if (t === "dark") return true;
  if (t === "light") return false;
  return matchMedia("(prefers-color-scheme: dark)").matches;
}
function paintThemeBtn() {
  const dark = isDark();
  themeBtn.innerHTML = dark ? SUN : MOON;
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark" || storedTheme === "light") {
  document.documentElement.dataset.theme = storedTheme;
}
paintThemeBtn();

themeBtn.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  paintThemeBtn();
});

/* ---------- mobile menu ---------- */
const menuBtn = $("#menu-btn");
const nav = $("#site-nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

/* ---------- copy email ---------- */
const copyBtn = $("#copy");
const status = $("#status");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.email);
    copyBtn.textContent = "Copied";
  } catch {
    copyBtn.textContent = "Select and copy";
  }
  setTimeout(() => { copyBtn.textContent = "Copy address"; }, 2000);
});

/* ---------- contact form ---------- */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = "Add your name, a valid email and a message.";
    return;
  }
  const f = new FormData(form);
  const body = `${f.get("m")}\n\n— ${f.get("n")} (${f.get("e")})`;
  status.textContent = "Opening your email app…";
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio enquiry from " + f.get("n"))}&body=${encodeURIComponent(body)}`;
});

/* ---------- motion ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

requestAnimationFrame(() => {
  requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));
});

if (!reduce.matches && "IntersectionObserver" in window) {
  const ruleObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        obs.unobserve(en.target);
      }
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
  document.querySelectorAll(".section, .timeline").forEach(el => ruleObserver.observe(el));
} else {
  document.querySelectorAll(".section, .timeline").forEach(el => el.classList.add("is-in"));
}

/* ---------- active nav ---------- */
const links = [...nav.querySelectorAll('a[href^="#"]')];
const targets = links
  .map(a => ({ a, el: document.querySelector(a.getAttribute("href")) }))
  .filter(t => t.el);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const match = targets.find(t => t.el === en.target);
      if (!match) return;
      links.forEach(a => a.removeAttribute("aria-current"));
      match.a.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  targets.forEach(t => navObserver.observe(t.el));
}
