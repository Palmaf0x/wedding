// main.js: reads window.WEDDING (from content.js) and fills the page.
(() => {
  const W = window.WEDDING;
  const $ = (sel, root = document) => root.querySelector(sel);
  const isPlaceholder = (s) => !s || /^\[.*\]$/.test(s);

  // Escape text before putting it in innerHTML, so content can never inject markup.
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // "+237 6 73 47 06 61" -> "+237673470661" for tel: links, "237673470661" for WhatsApp.
  const digits = (phone) => phone.replace(/[^\d+]/g, "");
  const contactCard = (c) => `
    <div class="contact-card reveal">
      <h3>${esc(c.name)}</h3>
      <p class="phone">${esc(c.phone)}</p>
      <div class="card-actions">
        <a class="btn btn-small" href="tel:${esc(digits(c.phone))}">Appeler</a>
        <a class="btn btn-small btn-outline" href="https://wa.me/${esc(digits(c.phone).replace("+", ""))}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>`;

  const venueById = (id) => W.venues.find((v) => v.id === id) || W.venues[0];

  const initial = (name) => (isPlaceholder(name) ? "·" : name.trim()[0]);

  /* ---------- Simple text bindings ---------- */
  const binds = {
    partner1: W.couple.partner1,
    partner2: W.couple.partner2,
    monogram: `${initial(W.couple.partner1)} & ${initial(W.couple.partner2)}`,
    monogramLong: `${W.couple.partner1} & ${W.couple.partner2}`,
    hashtag: W.couple.hashtag,
    dateLabel: W.dateLabel,
    cityLabel: W.cityLabel,
    rsvpDeadline: W.rsvpDeadline,
    dressCode: W.dressCode,
    verseTitle: W.verse.title,
    verseText: W.verse.text,
    verseRef: W.verse.ref,
    lodgingText: W.lodging.text,
    drawingsIntro: W.drawings?.intro,
  };
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    if (key === "heroPhoto") return;
    el.textContent = binds[key] ?? "";
  });

  // Hero photo: only swap it in once the file actually loads, so a missing file keeps the gradient.
  if (W.photos.hero) {
    const probe = new Image();
    probe.onload = () => {
      $('[data-bind="heroPhoto"]').style.backgroundImage = `url("${W.photos.hero}")`;
    };
    probe.src = W.photos.hero;
  }

  /* ---------- List renderers ---------- */
  const render = {
    // Zig-zag chapters: CSS flips every other one so photo and text alternate sides.
    // Long chapters show the first PREVIEW paragraphs; the rest sits behind "Lire la suite".
    story: () => {
      const PREVIEW = 3;
      const para = (p) =>
        typeof p === "string" ? `<p>${esc(p)}</p>` : `<blockquote class="pull">${esc(p.quote)}</blockquote>`;
      return W.story
        .map((s, i) => {
          const shown = s.paragraphs.slice(0, PREVIEW).map(para).join("");
          const rest = s.paragraphs.slice(PREVIEW).map(para).join("");
          return `<li class="chapter reveal">
            ${s.photo ? `<figure class="arch"><img src="${esc(s.photo)}" alt="${esc(s.title)}" loading="lazy"></figure>` : ""}
            <div class="chapter-text">
              <span class="year">${esc(s.label)}</span>
              <h3>${esc(s.title)}</h3>
              <div class="chapter-body">${shown}</div>
              ${s.highlight ? `<figure class="chapter-highlight">
               <span class="highlight-frame"><img src="${esc(s.highlight.src)}" alt="${esc(s.highlight.alt)}" loading="lazy"></span>
               ${s.highlight.caption ? `<figcaption>${esc(s.highlight.caption)}</figcaption>` : ""}
             </figure>` : ""}
             ${rest ? `<div class="chapter-more" id="more-${i}" hidden>${rest}</div>
                <button class="read-more" aria-expanded="false" aria-controls="more-${i}">Lire la suite</button>` : ""}
            </div>
          </li>`;
        })
        .join("");
    },

    band: () =>
      W.photos.band
        ? `<img src="${esc(W.photos.band.src)}" alt="" loading="lazy"><p class="band-caption reveal">${esc(W.photos.band.caption)}</p>`
        : "",

    // Event cards styled like the save-the-date: big day number, month, time, place.
    events: () =>
      W.events
        .map((e) => {
          const v = venueById(e.venue);
          return `<article class="event reveal">
            <h3>${esc(e.title)}</h3>
            <div class="event-date">
              <span class="event-day">${esc(e.day)}</span>
              <span class="event-month">${esc(e.weekday)}<br>${esc(e.month)}</span>
            </div>
            <p class="event-time">${esc(e.time)}</p>
            <a class="event-place" href="#lieu" data-venue="${esc(v.id)}">${esc(v.name)}</a>
          </article>`;
        })
        .join(""),

    venueTabs: () =>
      W.venues
        .map((v, i) => {
          const what = W.events.filter((e) => e.venue === v.id).map((e) => e.title).join(" · ");
          return `<button role="tab" class="venue-tab" data-venue="${esc(v.id)}" aria-selected="${i === 0}">
            <strong>${esc(v.name)}</strong><span>${esc(what)}</span></button>`;
        })
        .join(""),

    lodging: () => contactCard(W.lodging.contact),

    contacts: () => W.contacts.map(contactCard).join(""),

    // Featured photos keep their index in W.photos.gallery, so the lightbox
    // still steps through every photo in the order of content.js.
    galleryFeatured: () =>
      W.photos.gallery
        .map((p, i) => ({ ...p, i }))
        .filter((p) => p.featured)
        .map(
          (p) => `<figure class="featured-photo reveal">
            <button class="featured-frame" data-index="${p.i}" aria-label="Agrandir : ${esc(p.alt)}">
              <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy"></button>
            ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}
          </figure>`
        )
        .join(""),

    // Each drawing's flex-grow is its width/height ratio, so all three
    // end up the same height on one row whatever their shape.
    drawingsStory: () => (W.drawings?.story || []).map((p) => `<p>${esc(p)}</p>`).join(""),

    drawings: () => {
      const items = W.drawings?.items || [];
      if (items.length) $("#dessins").hidden = false;
      return items
        .map(
          (d, i) => `<figure class="drawing reveal" style="--ratio: ${d.ratio || 1}">
            <button class="drawing-paper" data-index="${i}" aria-label="Agrandir : ${esc(d.alt)}">
              <img src="${esc(d.src)}" alt="${esc(d.alt)}" loading="lazy"></button>
            ${d.caption ? `<figcaption>${esc(d.caption)}</figcaption>` : ""}
          </figure>`
        )
        .join("");
    },

    gallery: () => {
      if (W.photos.gallery.length) $("#gallery").hidden = false;
      return W.photos.gallery
        .map((p, i) => ({ ...p, i }))
        .filter((p) => !p.featured)
        .map(
          (p) => `<button class="gallery-item reveal" data-index="${p.i}" aria-label="Agrandir : ${esc(p.alt)}">
            <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">
            ${p.caption ? `<span class="gallery-caption">${esc(p.caption)}</span>` : ""}</button>`
        )
        .join("");
    },

    faq: () =>
      W.faq.map((f) => `<details class="reveal"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join(""),

    registryIntro: () => [].concat(W.registry.intro || []).map((p) => `<p>${esc(p)}</p>`).join(""),

    registry: () => {
      if (W.registry.links.length) $("#registry").hidden = false;
      const steps = (W.registry.steps || []).map((s) => `<li>${esc(s)}</li>`).join("");
      return (steps ? `<ol class="registry-steps">${steps}</ol>` : "") + W.registry.links
        .map((l) =>
          l.url
            ? `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
            : `<span class="btn" aria-disabled="true">${esc(l.label)}</span>`
        )
        .join("");
    },
  };
  document.querySelectorAll("[data-render]").forEach((el) => {
    const fn = render[el.dataset.render];
    if (fn) el.innerHTML = fn();
  });

  /* ---------- Venues: tabs switch the details, GPS buttons and map ---------- */
  const selectVenue = (id) => {
    const v = venueById(id);
    const q = encodeURIComponent(v.mapQuery);
    document.querySelectorAll(".venue-tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.venue === v.id));
    $('[data-render="venueDetails"]').innerHTML = `
      <h3>${esc(v.name)}</h3>
      <p>${esc(v.address)}</p>
      ${v.notes ? `<p class="muted">${esc(v.notes)}</p>` : ""}
      <div class="gps-actions">
        <a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">Itinéraire depuis ma position</a>
        <a class="btn btn-outline" href="${esc(v.shareUrl || `https://www.google.com/maps/search/?api=1&query=${q}`)}" target="_blank" rel="noopener">Ouvrir dans Google Maps</a>
        <a class="btn btn-outline" href="https://waze.com/ul?q=${q}&navigate=yes" target="_blank" rel="noopener">Ouvrir dans Waze</a>
      </div>`;
    // Google's keyless embed: maps.google.com/maps?q=...&output=embed
    $('[data-render="map"]').innerHTML = `<iframe src="https://maps.google.com/maps?q=${q}&z=15&output=embed"
      loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Carte : ${esc(v.name)}"></iframe>`;
  };
  selectVenue(W.venues[0].id);
  // Both the tabs and the place links on event cards carry data-venue.
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-venue]");
    if (el) selectVenue(el.dataset.venue);
  });

  /* ---------- Story: "Lire la suite" ---------- */
  document.querySelectorAll(".read-more").forEach((btn) =>
    btn.addEventListener("click", () => {
      const more = document.getElementById(btn.getAttribute("aria-controls"));
      const open = more.hidden; // currently hidden -> we are opening it
      more.hidden = !open;
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "Réduire" : "Lire la suite";
      // When collapsing a long chapter, bring its title back into view.
      if (!open) btn.closest(".chapter").scrollIntoView({ block: "start" });
    })
  );

  /* ---------- Lightbox ---------- */
  const box = $(".lightbox");
  const boxImg = box.querySelector("img");
  const boxCaption = box.querySelector("figcaption");
  let current = 0;
  let list = W.photos.gallery; // which set of images the arrows step through
  const show = (i) => {
    current = (i + list.length) % list.length; // wrap around both ways
    boxImg.src = list[current].src;
    boxImg.alt = list[current].alt;
    boxCaption.textContent = list[current].caption || "";
    boxCaption.hidden = !list[current].caption;
  };
  const openFrom = (section, images) =>
    $(section).addEventListener("click", (e) => {
      const item = e.target.closest("[data-index]");
      if (!item) return;
      list = images;
      show(Number(item.dataset.index));
      box.showModal();
    });
  openFrom("#gallery", W.photos.gallery);
  if (W.drawings) openFrom("#dessins", W.drawings.items);
  box.querySelector(".prev").addEventListener("click", () => show(current - 1));
  box.querySelector(".next").addEventListener("click", () => show(current + 1));
  box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => e.target === box && box.close()); // click the backdrop to close
  document.addEventListener("keydown", (e) => {
    if (!box.open) return;
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* ---------- Countdown ---------- */
  const target = new Date(W.date).getTime();
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    $('[data-count="days"]').textContent = d;
    $('[data-count="hours"]').textContent = h;
    $('[data-count="minutes"]').textContent = m;
  };
  tick();
  setInterval(tick, 30000);

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const toggle = $(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Fermer" : "Menu";
  });
  nav.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.textContent = "Menu";
    })
  );

  /* ---------- Scroll reveal ---------- */
  document.querySelectorAll(".section > h2, .section > .eyebrow, .section > .narrow, .rsvp-form, .venue-grid, .venue-tabs, .dress, .verse > *").forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- RSVP ---------- */
  const form = $("#rsvp-form");
  const status = $(".form-status");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    status.className = "form-status";
    if (!form.checkValidity()) {
      status.textContent = "Merci d'indiquer votre nom, votre email et si vous serez présent(e).";
      status.classList.add("error");
      return;
    }
    const btn = form.querySelector("button");
    btn.disabled = true;
    status.textContent = "Envoi en cours…";
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Une erreur est survenue.");
      form.reset();
      status.textContent = "Merci ! Votre réponse a bien été reçue.";
    } catch (err) {
      status.textContent = `${err.message} Réessayez, ou contactez Fabrice ou Willy.`;
      status.classList.add("error");
    } finally {
      btn.disabled = false;
    }
  });
})();
