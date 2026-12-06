/* =========================================================
   Kekik & Kül: site behaviour
   1. Analytics (dataLayer events + UTM source)
   2. Language switch (TR / EN)
   3. Header and mobile navigation
   4. Reservation form
   5. Open / closed status
   6. Newsletter
   7. Reveal on scroll
   ========================================================= */

/* ---------- 1. Analytics ----------
   Key actions go into window.dataLayer, which Google Tag Manager
   and GA4 read. That lets us measure the booking funnel:
   visit -> "book" click -> form started -> request sent. */
window.dataLayer = window.dataLayer || [];
let currentLang = "tr";

function track(event, params = {}) {
  window.dataLayer.push({ event, lang: currentLang, ...params });
  if (location.hostname === "localhost" || location.protocol === "file:") {
    console.log("[track]", event, params);
  }
}

// Any element with data-track="event_name" is tracked when clicked.
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-track]");
  if (el) track(el.dataset.track, { label: el.dataset.trackLabel || "" });
});

// Storage can be blocked (private mode), so never let it crash the page.
const store = {
  get: (area, k) => { try { return window[area].getItem(k); } catch { return null; } },
  set: (area, k, v) => { try { window[area].setItem(k, v); } catch { /* ignore */ } }
};

// Remember which campaign brought the visitor (?utm_source=instagram ...)
// so it can be attached to the booking event later.
const params = new URLSearchParams(location.search);
const utm = {};
["utm_source", "utm_medium", "utm_campaign"].forEach((k) => {
  if (params.get(k)) utm[k] = params.get(k);
});
if (Object.keys(utm).length) store.set("sessionStorage", "utm", JSON.stringify(utm));
const savedUtm = JSON.parse(store.get("sessionStorage", "utm") || "{}");

/* ---------- 3. Header and mobile navigation ---------- */
const header = document.querySelector(".site-header");
const nav = document.getElementById("site-nav");
const navToggle = document.querySelector(".nav-toggle");
const mobileCta = document.querySelector(".mobile-cta");

const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  nav.classList.toggle("open", open);
  header.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? MSG[currentLang].menuClose : MSG[currentLang].menuOpen);
}
navToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Hide the sticky mobile button while the form itself is on screen.
const ctaObserver = new IntersectionObserver(([entry]) => {
  mobileCta.classList.toggle("hide", entry.isIntersecting);
}, { threshold: 0.15 });
ctaObserver.observe(document.getElementById("reserve"));

/* ---------- 2. Language switch ---------- */
const originals = new Map(); // keeps the Turkish HTML so we can switch back

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (!originals.has(el)) originals.set(el, el.innerHTML);
    const key = el.dataset.i18n;
    el.innerHTML = lang === "en" && I18N.en[key] ? I18N.en[key] : originals.get(el);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    if (!el.dataset.trPh) el.dataset.trPh = el.placeholder;
    el.placeholder = lang === "en" ? I18N.en[el.dataset.i18nPlaceholder] : el.dataset.trPh;
  });

  const btn = document.getElementById("lang-switch");
  btn.textContent = MSG[lang].langBtn;
  btn.setAttribute("aria-label", MSG[lang].langAria);
  navToggle.setAttribute("aria-label", nav.classList.contains("open") ? MSG[lang].menuClose : MSG[lang].menuOpen);

  store.set("localStorage", "lang", lang);
  updateOpenStatus();
}

document.getElementById("lang-switch").addEventListener("click", () => {
  const next = currentLang === "tr" ? "en" : "tr";
  applyLang(next);
  track("language_switch", { to: next });
});

/* ---------- 4. Reservation form ---------- */
const form = document.getElementById("reserve-form");
const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
dateInput.min = toISO(new Date());

function nextSunday() {
  const d = new Date();
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
  return d;
}

// "Book for Sunday" fills in next Sunday at 13:00, one less step for the guest.
document.querySelector('[data-preset="sunday"]').addEventListener("click", () => {
  dateInput.value = toISO(nextSunday());
  if (![...timeSelect.options].some((o) => o.value === "13:00")) {
    timeSelect.add(new Option("13:00", "13:00"), 0);
  }
  timeSelect.value = "13:00";
});

let formStarted = false;
form.addEventListener("input", () => {
  if (!formStarted) { formStarted = true; track("reservation_start"); }
});

function validate(field) {
  let ok = field.checkValidity() && field.value.trim() !== "";
  if (field === dateInput && field.value) ok = field.value >= dateInput.min;
  field.closest(".field").classList.toggle("invalid", !ok);
  field.setAttribute("aria-invalid", !ok);
  return ok;
}
["name", "phone", "date"].forEach((id) => {
  document.getElementById(id).addEventListener("blur", (e) => validate(e.target));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["name", "phone", "date"].map((id) => document.getElementById(id));
  if (!fields.map(validate).every(Boolean)) {
    form.querySelector(".invalid input").focus();
    track("reservation_error");
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  const locale = currentLang === "tr" ? "tr-TR" : "en-GB";
  const date = new Date(data.date + "T00:00").toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
  const d = { ...data, date };

  document.getElementById("success-summary").textContent = MSG[currentLang].summary(d);
  document.getElementById("whatsapp-confirm").href =
    "https://wa.me/902120000000?text=" + encodeURIComponent(MSG[currentLang].wa(d));
  const success = document.getElementById("form-success");
  success.hidden = false;
  success.focus();

  // Main conversion. Name and phone are never sent to analytics (KVKK / GDPR).
  track("reservation_submit", { guests: data.guests, time: data.time, ...savedUtm });
});

/* ---------- 5. Open / closed status ---------- */
function updateOpenStatus() {
  const el = document.getElementById("open-status");
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday
  const h = now.getHours();
  const open = (day === 0 && h >= 12 && h < 22) || (day >= 2 && day <= 6 && h >= 18);
  el.textContent = open ? MSG[currentLang].openNow : MSG[currentLang].closedNow;
  el.className = "open-status " + (open ? "open" : "closed");
}

/* ---------- 6. Newsletter ---------- */
document.getElementById("newsletter").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("nl-email");
  const msg = document.getElementById("nl-msg");
  if (input.value && input.checkValidity()) {
    msg.textContent = MSG[currentLang].nlOk;
    input.value = "";
    track("newsletter_signup", savedUtm);
  } else {
    msg.textContent = MSG[currentLang].nlErr;
  }
});

/* ---------- 7. Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Start ---------- */
// ?lang=en in the URL (for English-language ads) wins, then the saved choice.
const startLang = params.get("lang") || store.get("localStorage", "lang");
applyLang(startLang === "en" ? "en" : "tr");
