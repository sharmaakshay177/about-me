(() => {
  document.documentElement.classList.add("js");

  // Published apps (from js/apps.js)
  const apps = Array.isArray(window.APPS) ? window.APPS : [];
  if (apps.length) {
    const list = document.getElementById("apps-list");
    const el = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    apps.forEach((app) => {
      const card = el("article", "app reveal");
      const top = el("div", "app__top");
      if (app.icon) {
        const img = el("img", "app__icon");
        img.src = app.icon; img.alt = ""; img.loading = "lazy";
        top.append(img);
      } else {
        top.append(el("span", "app__icon", (app.name || "?").charAt(0)));
      }
      const title = el("div");
      title.append(el("h3", "", app.name));
      if (app.platform) title.append(el("p", "app__platform", app.platform));
      top.append(title);
      card.append(top);
      if (app.description) card.append(el("p", "app__desc", app.description));
      if (app.links && app.links.length) {
        const links = el("div", "app__links");
        app.links.forEach((l) => {
          const a = el("a", "", `${l.label} ↗`);
          a.href = l.url; a.target = "_blank"; a.rel = "noopener";
          links.append(a);
        });
        card.append(links);
      }
      list.append(card);
    });
    document.getElementById("apps").hidden = false;
    document.querySelector(".nav__apps").hidden = false;
  }

  // Alternate section backgrounds across visible sections
  document.querySelectorAll("main > .section:not([hidden])").forEach((sec, i) =>
    sec.classList.toggle("section--alt", i % 2 === 1));

  // Number section labels in page order, skipping hidden sections
  let n = 0;
  document.querySelectorAll("section:not([hidden]) .label[data-n]").forEach((l) => {
    n += 1;
    l.textContent = `${String(n).padStart(2, "0")} / ${l.textContent}`;
  });

  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  const progress = document.querySelector(".nav__progress");
  const navLinks = [...links.querySelectorAll("li:not([hidden]) a")];

  // Mobile menu
  const setOpen = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
  navLinks.forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));

  // Scroll state + progress bar
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("is-scrolled", scrollY > 8);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the section in view
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
  const setActive = (id) =>
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => s && spy.observe(s));
  addEventListener("scroll", () => {
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
  }, { passive: true });

  // Reveal on scroll
  const reveal = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); reveal.unobserve(e.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
