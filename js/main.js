// main.js: reads window.WEDDING (from content.js) and fills the page.
(() => {
  const W = window.WEDDING;
  const $ = (sel, root = document) => root.querySelector(sel);
  const isPlaceholder = (s) => !s || /^\[.*\]$/.test(s);

  // Escape text before putting it in innerHTML, so content can never inject markup.
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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
    venueName: W.venue.name,
    venueAddress: W.venue.address,
    venueNotes: W.venue.notes,
    registryIntro: W.registry.intro,
    contactEmail: W.contactEmail,
  };
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    if (key === "heroPhoto") return;
    el.textContent = binds[key] ?? "";
  });
  const mail = $('[data-bind="contactEmail"]');
  if (mail && !isPlaceholder(W.contactEmail)) mail.href = `mailto:${W.contactEmail}`;
  document.title = `${W.couple.partner1} & ${W.couple.partner2}`;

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
    story: () =>
      W.story
        .map(
          (s) => `<li class="reveal">
            <span class="year">${esc(s.year)}</span>
            <div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
            ${s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.title)}" loading="lazy">` : ""}</div>
          </li>`
        )
        .join(""),

    schedule: () =>
      W.schedule
        .map(
          (e) => `<li class="reveal"><time>${esc(e.time)}</time>
            <div><strong>${esc(e.title)}</strong><span>${esc(e.place)}</span></div></li>`
        )
        .join(""),

    hotels: () =>
      W.venue.hotels
        .map((h) => {
          const name = h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.name)}</a>` : esc(h.name);
          return `<li><strong>${name}</strong><br><span class="muted">${esc(h.detail)}</span></li>`;
        })
        .join(""),

    map: () =>
      W.venue.mapEmbedUrl
        ? `<iframe src="${esc(W.venue.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map to the venue"></iframe>`
        : `<p>Map coming soon</p>`,

    gallery: () => {
      if (W.photos.gallery.length) $("#gallery").hidden = false;
      return W.photos.gallery
        .map((p) => `<img class="reveal" src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">`)
        .join("");
    },

    faq: () =>
      W.faq.map((f) => `<details class="reveal"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join(""),

    registry: () =>
      W.registry.links
        .map((l) =>
          l.url
            ? `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
            : `<span class="btn" aria-disabled="true">${esc(l.label)}</span>`
        )
        .join(""),
  };
  document.querySelectorAll("[data-render]").forEach((el) => {
    const fn = render[el.dataset.render];
    if (fn) el.innerHTML = fn();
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
    toggle.textContent = open ? "Close" : "Menu";
  });
  nav.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.textContent = "Menu";
    })
  );

  /* ---------- Scroll reveal ---------- */
  document.querySelectorAll(".section > h2, .section > .eyebrow, .rsvp-form, .venue-grid, .dress").forEach((el) => el.classList.add("reveal"));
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
      status.textContent = "Please fill in your name, email, and whether you can attend.";
      status.classList.add("error");
      return;
    }
    const btn = form.querySelector("button");
    btn.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      status.textContent = "Thank you! Your RSVP is in.";
    } catch (err) {
      status.textContent = `${err.message} Please try again, or email us.`;
      status.classList.add("error");
    } finally {
      btn.disabled = false;
    }
  });
})();
