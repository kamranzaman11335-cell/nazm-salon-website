// Builds the shared header/footer and the static sections of every page from src/content.js.
// This keeps one content file while the pages still show prices and details without JavaScript.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const PAGES = ["index.html", "services.html", "lookbook.html", "team.html", "contact.html"];

const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const pkr = (n) => "Rs " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const pad2 = (n) => String(n).padStart(2, "0");

const WA_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.35-.35.52-.52.17-.18.23-.3.35-.5.12-.2.06-.37-.03-.52-.09-.15-.66-1.59-.9-2.18-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41Z"/></svg>';

/* ---------- Shared blocks ---------- */

function headerHtml(salon, navItems, activeId) {
  const sub = `${salon.fullName.replace(salon.name, "").trim()} · ${salon.city}`;
  const links = navItems
    .map((item) => {
      const current = item.id === activeId ? ' aria-current="page"' : "";
      return `          <a class="nav__link" href="${item.href}"${current}>${esc(item.label)}</a>`;
    })
    .join("\n");

  return `    <a class="skip-link" href="#main">Skip to content</a>
    <div class="progress" aria-hidden="true"><span id="progress-bar"></span></div>

    <header class="site-header" id="site-header">
      <div class="header__inner wrap">
        <a class="brand" href="/index.html" aria-label="${esc(salon.fullName)}, home">
          <span class="brand__name">${esc(salon.name)}</span>
          <span class="brand__sub">${esc(sub)}</span>
        </a>

        <nav class="nav" id="site-nav" aria-label="Main">
${links}
        </nav>

        <div class="header__cta">
          <a
            class="btn btn--small btn--plum"
            href="https://wa.me/${salon.whatsapp}"
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp="general"
          >Book a slot</a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>`;
}

function footerHtml(salon, navItems, activeId) {
  const links = navItems
    .map((item) => {
      const current = item.id === activeId ? ' aria-current="page"' : "";
      return `              <li><a href="${item.href}"${current}>${esc(item.label)}</a></li>`;
    })
    .join("\n");

  return `    <footer class="site-footer">
      <div class="wrap">
        <div class="footer__grid">
          <div class="footer__about">
            <p class="footer__brand">${esc(salon.name)} <span>${esc(salon.fullName.replace(salon.name, "").trim())}</span></p>
            <p class="footer__note">${esc(salon.sampleNote)}</p>
          </div>

          <div class="footer__col">
            <p class="footer__heading">Explore</p>
            <ul class="footer__links">
${links}
            </ul>
          </div>

          <div class="footer__col footer__col--cta">
            <p class="footer__ask">Want a site like this for your salon?</p>
            <a
              class="btn btn--rose"
              href="https://wa.me/${salon.whatsapp}"
              target="_blank"
              rel="noopener noreferrer"
              data-whatsapp="site"
            >Message on WhatsApp</a>
            <p class="footer__small">Sample site · ${esc(salon.city)}, Pakistan</p>
          </div>
        </div>

        <div class="footer__base">
          <p>© 2026 ${esc(salon.fullName)} (sample brand)</p>
          <p><a href="https://instagram.com/${esc(salon.instagram)}" target="_blank" rel="noopener noreferrer">Instagram @${esc(salon.instagram)}</a></p>
        </div>
      </div>
    </footer>

    <a
      class="wa-fab"
      href="https://wa.me/${salon.whatsapp}"
      target="_blank"
      rel="noopener noreferrer"
      data-whatsapp="general"
      aria-label="Chat with ${esc(salon.name)} on WhatsApp"
    >${WA_ICON}</a>`;
}

/* ---------- Home ---------- */

function tickerHtml({ ticker }) {
  const items = ticker.map((item) => `<span class="ticker__item">${esc(item)}</span>`).join("");
  return `    <div class="ticker" aria-hidden="true">
      <div class="ticker__track">
        <div class="ticker__group">${items}</div>
        <div class="ticker__group">${items}</div>
      </div>
    </div>`;
}

function groupCardsHtml({ serviceGroups, groupInfo, services }) {
  return serviceGroups
    .map((group, index) => {
      const info = groupInfo[group];
      const items = services.filter((service) => service.group === group);
      const count = items.length === 1 ? "1 service" : `${items.length} services`;
      const from = Math.min(...items.map((service) => service.price));
      return `        <article class="group-card" data-reveal style="--i:${index}">
          <a class="group-card__link" href="/services.html#group-${esc(info.slug)}">
            <div class="group-card__media">
              <img src="${esc(info.image)}" alt="${esc(info.alt)}" loading="lazy">
            </div>
            <div class="group-card__body">
              <p class="group-card__meta">${count} · from ${pkr(from)}</p>
              <h3 class="group-card__title">${esc(group)}</h3>
              <p class="group-card__text">${esc(info.blurb)}</p>
              <span class="group-card__more link-arrow">See prices <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </article>`;
    })
    .join("\n");
}

function valuesHtml({ values }) {
  return values
    .map(
      (item, index) => `          <li data-reveal style="--i:${index}">
            <span class="checkmark" aria-hidden="true"></span>
            <div>
              <strong>${esc(item.title)}</strong>
              <p>${esc(item.text)}</p>
            </div>
          </li>`,
    )
    .join("\n");
}

function statsHtml({ stats }) {
  const items = stats
    .map(
      (stat, index) => `          <div class="stat" data-reveal style="--i:${index}">
            <p class="stat__num"><span data-count="${stat.value}">${stat.value.toLocaleString("en-US")}</span>${esc(stat.suffix)}</p>
            <p class="stat__label">${esc(stat.label)}</p>
          </div>`,
    )
    .join("\n");
  return `        <div class="stats">
${items}
        </div>`;
}

function featuredHtml({ gallery }) {
  return gallery
    .slice(0, 4)
    .map(
      (item, index) => `      <figure class="shot shot--${esc(item.shape)}" data-reveal style="--i:${index}">
        <img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy">
        <figcaption>
          <span class="shot__tag">${esc(item.tag)}</span>
          <span class="shot__cap">${esc(item.caption)}</span>
        </figcaption>
      </figure>`,
    )
    .join("\n");
}

function stepsHtml({ processSteps }) {
  return processSteps
    .map(
      (step, index) => `        <li class="step" data-reveal style="--i:${index}">
          <span class="step__num" aria-hidden="true">${pad2(index + 1)}</span>
          <h3 class="step__title">${esc(step.title)}</h3>
          <p class="step__text">${esc(step.text)}</p>
        </li>`,
    )
    .join("\n");
}

function reviewsHtml({ reviews }, limit) {
  return reviews
    .slice(0, limit)
    .map(
      (review, index) => `      <figure class="quote" data-reveal style="--i:${index}">
        <blockquote><p>${esc(review.quote)}</p></blockquote>
        <figcaption>${esc(review.name)} <small>${esc(review.area)}</small></figcaption>
      </figure>`,
    )
    .join("\n");
}

/* ---------- Services ---------- */

function servicesHtml({ services, serviceGroups, groupInfo }) {
  return serviceGroups
    .map((group) => {
      const info = groupInfo[group];
      const items = services.filter((service) => service.group === group);
      const count = items.length === 1 ? "1 service" : `${items.length} services`;
      const rows = items
        .map((service) => {
          const price = `${service.from ? "<small>from</small> " : ""}${pkr(service.price)}`;
          return `          <li>
            <button class="svc" type="button" data-service-id="${esc(service.id)}" aria-pressed="false">
              <span class="svc__mark" aria-hidden="true"></span>
              <span class="svc__info">
                <span class="svc__name">${esc(service.name)}</span>
                <span class="svc__note">${esc(service.note)}</span>
              </span>
              <span class="svc__meta">
                <span class="svc__time">${esc(service.minutes)} min</span>
                <span class="svc__price">${price}</span>
              </span>
            </button>
          </li>`;
        })
        .join("\n");
      return `      <div class="svc-group" id="group-${esc(info.slug)}">
        <h3 class="svc-group__title">${esc(group)} <span class="svc-group__count">${count}</span></h3>
        <ul class="svc-list">
${rows}
        </ul>
      </div>`;
    })
    .join("\n");
}

function faqHtml({ faqs }) {
  return faqs
    .map((item, index) => {
      const n = index + 1;
      return `      <div class="qa" data-reveal style="--i:${index}">
        <h3 class="qa__h">
          <button class="qa__btn" type="button" aria-expanded="false" aria-controls="faq-panel-${n}" id="faq-btn-${n}">
            ${esc(item.q)}
            <span class="qa__icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="qa__panel" id="faq-panel-${n}" role="region" aria-labelledby="faq-btn-${n}" hidden>
          <p>${esc(item.a)}</p>
        </div>
      </div>`;
    })
    .join("\n");
}

/* ---------- Lookbook ---------- */

function filtersHtml({ galleryFilters }) {
  return galleryFilters
    .map((filter, index) => {
      const active = index === 0;
      return `        <button class="filter${active ? " is-active" : ""}" type="button" data-filter="${esc(filter.id)}" aria-pressed="${active}">${esc(filter.label)}</button>`;
    })
    .join("\n");
}

function galleryHtml({ gallery }) {
  return gallery
    .map((item, index) => {
      const shape = item.shape === "wide" ? " g-item--wide" : "";
      return `      <figure class="g-item${shape}" data-category="${esc(item.category)}" data-reveal style="--i:${index % 6}">
        <button
          class="g-item__btn"
          type="button"
          data-full="${esc(item.src)}"
          data-alt="${esc(item.alt)}"
          data-tag="${esc(item.tag)}"
          data-caption="${esc(item.caption)}"
          aria-label="Open larger image: ${esc(item.caption)}"
        >
          <img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy">
          <span class="g-item__overlay">
            <span class="shot__tag">${esc(item.tag)}</span>
            <span class="shot__cap">${esc(item.caption)}</span>
          </span>
          <span class="g-item__zoom" aria-hidden="true">+</span>
        </button>
      </figure>`;
    })
    .join("\n");
}

/* ---------- Team ---------- */

function teamHtml({ stylists }) {
  return stylists
    .map(
      (person, index) => `        <article class="person" data-reveal style="--i:${index}">
          <div class="person__top">
            <span class="person__mono" aria-hidden="true">${esc(initials(person.name))}</span>
            <span class="person__years">${esc(person.years)} yrs</span>
          </div>
          <h3 class="person__name">${esc(person.name)}</h3>
          <p class="person__role">${esc(person.role)}</p>
          <p class="person__line">${esc(person.line)}</p>
          <ul class="person__tags" aria-label="Specialties">
${person.tags.map((tag) => `            <li>${esc(tag)}</li>`).join("\n")}
          </ul>
        </article>`,
    )
    .join("\n");
}

/* ---------- Visit ---------- */

function visitHtml(salon) {
  const directions =
    "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(salon.mapQuery);
  const hours = salon.hours
    .map((slot) => `                <li><span>${esc(slot.days)}</span><span>${esc(slot.time)}</span></li>`)
    .join("\n");

  return `          <div class="visit__info" data-reveal>
            <p class="eyebrow">Find us</p>
            <h2 class="section__title" id="visit-title">Find us in Gulberg.</h2>
            <p class="visit__intro">
              We are on MM Alam Road, a two-minute walk from the main food street. Parking is
              available behind the building.
            </p>

            <div class="visit__block">
              <h3 class="visit__label">Address</h3>
              <address class="visit__address">
                ${salon.address.map(esc).join("<br>\n                ")}
              </address>
            </div>

            <div class="visit__block">
              <h3 class="visit__label">Hours</h3>
              <ul class="hours">
${hours}
              </ul>
            </div>

            <div class="visit__block">
              <h3 class="visit__label">Talk to us</h3>
              <p class="visit__links">
                <a href="tel:+${esc(salon.phoneLink)}">${esc(salon.phoneDisplay)}</a>
                <a
                  href="https://wa.me/${salon.whatsapp}"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-whatsapp="general"
                >WhatsApp</a>
                <a href="https://instagram.com/${esc(salon.instagram)}" target="_blank" rel="noopener noreferrer">@${esc(salon.instagram)}</a>
              </p>
            </div>

            <div class="visit__actions">
              <a
                class="btn btn--plum"
                href="${esc(directions)}"
                target="_blank"
                rel="noopener noreferrer"
              >Get directions</a>
            </div>
            <p class="visit__note">
              Slots are confirmed by our front desk on WhatsApp. The site does not lock a slot by
              itself.
            </p>
          </div>

          <figure class="visit__map" data-reveal style="--i:1">
            <div class="visit__map-fallback" aria-hidden="true">
              <span class="visit__pin"></span>
              <strong>MM Alam Road</strong>
              <span>Gulberg III, Lahore</span>
            </div>
            <iframe
              title="Map of ${esc(salon.name)} salon on MM Alam Road, Gulberg III, Lahore"
              src="${esc(salon.mapEmbed)}"
              loading="lazy"
            ></iframe>
            <figcaption>Map data from OpenStreetMap</figcaption>
          </figure>`;
}

/* ---------- Per-page block lists ---------- */

const pageBlocks = {
  home: ["header", "ticker", "home-groups", "home-values", "stats", "home-featured", "process", "home-reviews", "footer"],
  services: ["header", "services", "faq", "footer"],
  lookbook: ["header", "gallery-filters", "gallery", "reviews", "footer"],
  team: ["header", "stats", "team", "process", "footer"],
  contact: ["header", "visit", "footer"],
};

function blocksForPage(page, content) {
  return {
    header: () => headerHtml(content.salon, content.navItems, page),
    footer: () => footerHtml(content.salon, content.navItems, page),
    ticker: () => tickerHtml(content),
    "home-groups": () => groupCardsHtml(content),
    "home-values": () => valuesHtml(content),
    stats: () => statsHtml(content),
    "home-featured": () => featuredHtml(content),
    process: () => stepsHtml(content),
    "home-reviews": () => reviewsHtml(content, 3),
    services: () => servicesHtml(content),
    faq: () => faqHtml(content),
    "gallery-filters": () => filtersHtml(content),
    gallery: () => galleryHtml(content),
    reviews: () => reviewsHtml(content),
    team: () => teamHtml(content),
    visit: () => visitHtml(content.salon),
  };
}

export async function injectContent() {
  const contentUrl = pathToFileURL(resolve(root, "src/content.js")).href + `?t=${Date.now()}`;
  const content = await import(contentUrl);

  for (const page of PAGES) {
    const filePath = resolve(root, page);
    if (!existsSync(filePath)) throw new Error(`Missing page: ${page}`);

    let html = readFileSync(filePath, "utf8");
    const pageMatch = html.match(/<body[^>]*\bdata-page="([^"]+)"/);
    if (!pageMatch) throw new Error(`Missing data-page attribute on <body> in ${page}`);

    const pageId = pageMatch[1];
    const expected = pageBlocks[pageId];
    if (!expected) throw new Error(`Unknown data-page "${pageId}" in ${page}`);

    const blocks = blocksForPage(pageId, content);

    for (const key of expected) {
      const pattern = new RegExp(
        `([ \\t]*)(<!-- inject:${key}:start -->)[\\s\\S]*?(<!-- inject:${key}:end -->)`,
      );
      if (!pattern.test(html)) {
        throw new Error(`Missing inject markers for "${key}" in ${page}`);
      }
      html = html.replace(pattern, (_match, indent, start, end) => {
        const body = blocks[key]();
        return `${indent}${start}\n${body}\n${indent}${end}`;
      });
    }

    writeFileSync(filePath, html);
  }
}
