(() => {
  "use strict";
  const cfg = window.JANIYA || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Tautan WhatsApp / telepon / sosial dari config
  $$("[data-wa]").forEach(a => {
    a.href = cfg.whatsapp ? cfg.whatsapp + (cfg.greeting ? `?text=${encodeURIComponent(cfg.greeting)}` : "") : "#kontak";
  });
  const tel = (cfg.phone || "").replace(/\D/g, "").replace(/^0/, "62");
  $$("[data-tel]").forEach(a => tel ? (a.href = `tel:+${tel}`) : a.setAttribute("hidden", ""));
  [["instagram", "[data-ig]"], ["facebook", "[data-fb]"]].forEach(([k, sel]) => {
    $$(sel).forEach(a => cfg[k] ? (a.href = cfg[k]) : a.setAttribute("hidden", ""));
  });
  $$("[data-mail]").forEach(a => cfg.email ? (a.href = `mailto:${cfg.email}`) : a.setAttribute("hidden", ""));

  // Navigasi mobile
  const toggle = $(".nav-toggle"), nav = $("#nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav?.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); } });

  // Penanda menu aktif
  const links = $$(".nav a"), map = new Map(links.map(a => [a.hash, a]));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.removeAttribute("aria-current"));
      map.get("#" + e.target.id)?.setAttribute("aria-current", "true");
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => io.observe(s));
  }

  // Katalog (skeleton): tab lini mengubah warna aksen & kode produk
  const grid = $("#skeleton-grid"), tabs = $$(".tab"), COUNT = 8;
  const render = tab => {
    const color = tab.dataset.color, code = tab.dataset.code;
    grid.style.setProperty("--accent", color);
    grid.innerHTML = Array.from({ length: COUNT }, (_, i) => `
      <li class="card" style="--i:${i}" aria-hidden="true">
        <div class="sk sk--img" data-code="${code}-${String(i + 1).padStart(2, "0")}"></div>
        <div class="sk sk--line sk--w85"></div><div class="sk sk--line sk--w60"></div>
        <div class="sk sk--btn"></div>
      </li>`).join("");
    tabs.forEach(t => { t.setAttribute("aria-selected", t === tab); t.tabIndex = t === tab ? 0 : -1; });
    tab.style.setProperty("--c", color);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => render(t));
    t.addEventListener("keydown", e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); render(n);
    });
  });
  if (tabs[0]) render(tabs[0]);

  // Animasi muncul saat di-scroll (dimatikan bila pengguna memilih mengurangi gerakan)
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !calm) {
    const targets = [".section__head", ".notice", ".tabs", ".line", ".work", ".about > *", ".fact", ".steps li", "#pesan h3", "details", ".contact a"];
    const seen = new Map(), items = [];
    targets.forEach(sel => $$(sel).forEach(el => {
      const n = seen.get(el.parentElement) || 0; seen.set(el.parentElement, n + 1);
      el.classList.add("reveal"); el.style.setProperty("--d", Math.min(n, 5) * 70 + "ms"); items.push(el);
    }));
    document.documentElement.classList.add("js-reveal");
    const ro = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in"); ro.unobserve(e.target);
    }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(el => ro.observe(el));
  }

  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
