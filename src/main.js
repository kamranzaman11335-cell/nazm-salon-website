import { salon, services } from "./content.js";

document.documentElement.classList.add("js");

const pkr = (n) => "Rs " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const waUrl = (text) => `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(text)}`;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const generalMessage =
  `Assalam-o-Alaikum ${salon.name}! I'd like to book an appointment.\n` +
  "Please share available slots for this week.";
const siteMessage =
  `Assalam-o-Alaikum! I saw the ${salon.name} salon sample website and I'd like a website like this for my salon.`;

/* ---------- WhatsApp links ---------- */

document.querySelectorAll("a[data-whatsapp]").forEach((link) => {
  const kind = link.dataset.whatsapp;
  link.href = waUrl(kind === "site" ? siteMessage : generalMessage);
});

/* ---------- Header: scroll shadow + reading progress ---------- */

const header = document.querySelector(".site-header");
const progressBar = document.getElementById("progress-bar");
let scrollQueued = false;

function onScroll() {
  scrollQueued = false;
  const y = window.scrollY;

  if (header) header.classList.toggle("is-scrolled", y > 8);

  if (progressBar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0})`;
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(onScroll);
  },
  { passive: true },
);

window.addEventListener("resize", onScroll);
onScroll();

/* ---------- Scroll reveal ---------- */

const revealItems = [...document.querySelectorAll("[data-reveal]")];

if (revealItems.length) {
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-in"));
  }
}

/* ---------- Count-up numbers ---------- */

const counters = [...document.querySelectorAll("[data-count]")];

function runCounter(el) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || reduceMotion) return;

  const duration = 1400;
  const start = performance.now();
  const format = (value) => value.toLocaleString("en-US");

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(Math.round(target * eased));
    if (progress < 1) window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
}

if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

/* ---------- Service selection and visit tray (Services page) ---------- */

const byId = new Map(services.map((service) => [service.id, service]));
const rows = [...document.querySelectorAll(".svc")];
const selected = new Set();
let lastTrigger = null;

const tray = document.getElementById("tray");
const trayCount = document.getElementById("tray-count");
const trayTotal = document.getElementById("tray-total");
const trayBook = document.getElementById("tray-book");
const trayClose = document.getElementById("tray-close");
const trayStatus = document.getElementById("tray-status");

function totalOfSelection() {
  let total = 0;
  selected.forEach((id) => {
    total += byId.get(id).price;
  });
  return total;
}

function bookingMessage() {
  const lines = [...selected].map((id) => {
    const service = byId.get(id);
    const price = `${service.from ? "from " : ""}${pkr(service.price)}`;
    return `- ${service.name} — ${price} (${service.minutes} min)`;
  });
  return [
    `Assalam-o-Alaikum ${salon.name}! I'd like to book:`,
    ...lines,
    `Estimated total: ${pkr(totalOfSelection())}`,
    "Preferred day/time: (please suggest)",
  ].join("\n");
}

function updateTray() {
  if (!tray || !trayCount || !trayTotal || !trayBook || !trayStatus) return;

  const count = selected.size;

  rows.forEach((row) => {
    row.setAttribute("aria-pressed", String(selected.has(row.dataset.serviceId)));
  });

  if (count === 0) {
    tray.hidden = true;
    document.body.classList.remove("tray-open");
    trayStatus.textContent = "";
    return;
  }

  tray.hidden = false;
  document.body.classList.add("tray-open");
  trayCount.textContent = count === 1 ? "1 service" : `${count} services`;
  trayTotal.textContent = pkr(totalOfSelection());
  trayBook.href = waUrl(bookingMessage());
  trayStatus.textContent = "";
}

if (tray && rows.length) {
  rows.forEach((row) => {
    row.addEventListener("click", () => {
      const id = row.dataset.serviceId;
      if (!byId.has(id)) return;
      if (selected.has(id)) {
        selected.delete(id);
      } else {
        selected.add(id);
        lastTrigger = row;
      }
      updateTray();
    });
  });

  trayBook.addEventListener("click", () => {
    if (selected.size === 0) return;
    trayStatus.textContent = "WhatsApp opened in a new tab. Send the message to request your slot.";
  });

  trayClose.addEventListener("click", () => {
    selected.clear();
    updateTray();
    if (lastTrigger) lastTrigger.focus();
  });
}

/* ---------- Mobile menu ---------- */

const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

function setNav(open) {
  if (!nav || !navToggle) return;
  nav.classList.toggle("nav--open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.querySelector("span").textContent = open ? "Close" : "Menu";
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    setNav(!nav.classList.contains("nav--open"));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNav(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880 && nav.classList.contains("nav--open")) setNav(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("nav--open")) {
      setNav(false);
      navToggle.focus();
    }
  });
}

/* ---------- FAQ accordion ---------- */

document.querySelectorAll(".qa__btn").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
  });
});

/* ---------- Lookbook filters ---------- */

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const galleryItems = [...document.querySelectorAll(".g-item")];
const filterStatus = document.getElementById("filter-status");

if (filterButtons.length && galleryItems.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      const label = button.textContent.trim();

      filterButtons.forEach((other) => {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      let shown = 0;
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.category === filter;
        item.hidden = !show;
        item.classList.remove("is-enter");
        if (!show) return;

        shown += 1;
        item.classList.add("is-in");
        void item.offsetWidth; // restart the entrance animation
        item.classList.add("is-enter");
      });

      if (filterStatus) {
        filterStatus.textContent =
          filter === "all"
            ? `Showing all ${shown} looks.`
            : `Showing ${shown} of ${galleryItems.length} looks in ${label}.`;
      }
    });
  });
}

/* ---------- Lookbook lightbox ---------- */

const lightbox = document.getElementById("lightbox");

if (lightbox && galleryItems.length) {
  const lbImg = document.getElementById("lightbox-img");
  const lbTag = document.getElementById("lightbox-tag");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCount = document.getElementById("lightbox-count");
  const lbClose = lightbox.querySelector(".lightbox__close");
  const lbPrev = lightbox.querySelector(".lightbox__nav--prev");
  const lbNext = lightbox.querySelector(".lightbox__nav--next");
  let current = 0;
  let lastFocus = null;

  const visibleItems = () => galleryItems.filter((item) => !item.hidden);

  function renderLightbox() {
    const items = visibleItems();
    const item = items[current];
    if (!item) return;
    const trigger = item.querySelector(".g-item__btn");
    lbImg.src = trigger.dataset.full;
    lbImg.alt = trigger.dataset.alt || "";
    lbTag.textContent = trigger.dataset.tag || "";
    lbCaption.textContent = trigger.dataset.caption || "";
    lbCount.textContent = `${current + 1} / ${items.length}`;
  }

  function openLightbox(item) {
    const items = visibleItems();
    current = Math.max(items.indexOf(item), 0);
    lastFocus = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(direction) {
    const items = visibleItems();
    if (!items.length) return;
    current = (current + direction + items.length) % items.length;
    renderLightbox();
  }

  galleryItems.forEach((item) => {
    const trigger = item.querySelector(".g-item__btn");
    trigger.addEventListener("click", () => openLightbox(item));
  });

  lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowLeft") stepLightbox(-1);
    else if (event.key === "ArrowRight") stepLightbox(1);
    else if (event.key === "Tab") {
      // Keep focus inside the open dialog.
      const focusables = [lbClose, lbPrev, lbNext];
      const index = focusables.indexOf(document.activeElement);
      event.preventDefault();
      const next = event.shiftKey
        ? (index - 1 + focusables.length) % focusables.length
        : (index + 1) % focusables.length;
      (focusables[index === -1 ? 0 : next] || lbClose).focus();
    }
  });
}
