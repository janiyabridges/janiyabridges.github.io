(() => {
  "use strict";
  const cfg = window.JANIYA || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Tautan WhatsApp / telepon / sosial dari config
  $$("[data-wa]").forEach(a => {
    a.href = cfg.whatsapp ? cfg.whatsapp + (cfg.greeting ? `?text=${encodeURIComponent(cfg.greeting)}` : "") : "#hubungi";
  });
  $$("[data-mail]").forEach(a => cfg.email ? (a.href = `mailto:${cfg.email}`) : a.setAttribute("hidden", ""));

  // Navigasi mobile
  const toggle = $(".nav-toggle"), nav = $("#nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav?.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); } });

  // Tutup menu: ketuk area gelap atau tekan Escape
  const closeNav = () => { nav?.classList.remove("is-open"); toggle?.setAttribute("aria-expanded", "false"); };
  $(".header")?.addEventListener("click", e => { if (e.target === e.currentTarget) closeNav(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav?.classList.contains("is-open")) { closeNav(); toggle.focus(); } });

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

  // Katalog: data dari js/products.js (hanya di beranda)
  const catalog = () => {
  const grid = $("#catalog-grid"), tabs = $$(".tab"), filters = $("#filters"), status = $("#catalog-status");
  const CATS = { all: "Semua", bunga: "Bunga", snack: "Cokelat & snack", uang: "Uang", boneka: "Boneka & wisuda", unik: "Hadiah unik" };
  const wa = p => {
    const base = cfg.whatsapp;
    const msg = `Halo Janiya Craft, saya ingin tanya buket ${p.name} (${p.code}).`;
    return base ? `${base}?text=${encodeURIComponent(msg)}` : "#hubungi";
  };
  const DESC = {
    BLM: "Buket untuk setiap momen manis, dari bunga, cokelat dan snack, sampai uang dan boneka wisuda. Pilih favoritmu, lalu sesuaikan warna, isi, dan ucapannya.",
    CHR: "Gelang manik dan gelang nama yang bercerita tentang kamu. Cocok juga sebagai set couple atau bestie, dengan warna dan nama pilihanmu.",
    STC: "Jahitan rapi untuk dipakai sehari-hari: pouch, tote bag, dan scrunchie. Tambahkan bordir inisial supaya terasa milik sendiri.",
    TNY: "Kecil, lucu, dan bikin tampilan lebih hidup. Ada jepit rambut, bros, gantungan kunci, dan pin untuk dipakai atau dihadiahkan.",
    GFT: "Hampers yang dirangkai untuk ulang tahun, lahiran, wisuda, dan hari raya. Ceritakan penerimanya, lalu kita susun isinya.",
    DIY: "Saatnya berkreasi sendiri dengan manik, pita, kawat bulu, dan kit pemula. Seru untuk belajar di rumah maupun di kelas."
  };
  let line = "BLM", cat = "all";
  const cache = new Map(); // kartu dibuat sekali, lalu hanya disembunyikan/ditampilkan
  const card = (p, i) => {
    const li = document.createElement("li");
    li.className = "card";
    li.dataset.cat = p.cat;
    const src = `assets/img/products/`;
    li.innerHTML = `
      <div class="card__media"><img width="400" height="500" alt="Buket ${p.name}" loading="${i < 2 ? "eager" : "lazy"}" decoding="async"
        sizes="(max-width:335px) 240px, (max-width:520px) 45vw, 220px" srcset="${src}sm/${p.img}.webp 400w, ${src}${p.img}.webp 800w" src="${src}sm/${p.img}.webp"></div>
      <p class="card__code">${p.code}</p>
      <h3>${p.name}</h3>
      <p class="card__desc">${p.desc}</p>
      <a class="btn btn--primary" href="${wa(p)}" target="_blank" rel="noopener" aria-label="${p.price ? "Pesan" : "Tanya harga"} ${p.name}">${p.price ? `Pesan · ${p.price}` : "Tanya harga"}</a>`;
    const img = li.querySelector("img"), done = () => img.classList.add("is-loaded");
    img.addEventListener("load", done);
    img.addEventListener("error", done);
    return li;
  };
  const show = () => {
    if (!cache.has(line)) cache.set(line, (window.PRODUCTS || []).filter(p => p.line === line).map(card));
    const all = cache.get(line);
    let count = 0;
    all.forEach(li => { li.hidden = cat !== "all" && li.dataset.cat !== cat; if (!li.hidden) count++; });
    if (grid.firstElementChild !== all[0] || !all.length) grid.replaceChildren(...all);
    filters.hidden = !all.length;
    if (!filters.firstElementChild) {
      filters.innerHTML = `<button type="button" class="dd__btn" aria-expanded="false" aria-controls="dd-list"></button>
        <div class="dd__list" id="dd-list" hidden>${Object.entries(CATS).map(([k, label]) =>
          `<button type="button" class="dd__item" data-cat="${k}">${label}</button>`).join("")}</div>`;
    }
    $(".dd__btn", filters).innerHTML = `<span>Jenis:</span> ${CATS[cat]}`;
    $$(".dd__item", filters).forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
    status.textContent = count ? `${count} produk` : "Produk lini ini segera hadir. Tanyakan lewat WhatsApp.";
  };
  const openMenu = open => {
    const btn = $(".dd__btn", filters), list = $(".dd__list", filters);
    if (!btn) return;
    btn.setAttribute("aria-expanded", open); list.hidden = !open;
  };
  filters.addEventListener("click", e => {
    const item = e.target.closest("[data-cat]");
    if (item) { cat = item.dataset.cat; openMenu(false); show(); $(".dd__btn", filters).focus(); return; }
    const btn = e.target.closest(".dd__btn");
    if (btn) openMenu(btn.getAttribute("aria-expanded") !== "true");
  });
  filters.addEventListener("keydown", e => {
    if (e.key === "Escape") { openMenu(false); $(".dd__btn", filters).focus(); return; }
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); openMenu(true);
    const items = $$(".dd__item", filters), i = items.indexOf(document.activeElement);
    items[i < 0 ? 0 : (i + d + items.length) % items.length].focus();
  });
  document.addEventListener("click", e => { if (!e.composedPath().includes(filters)) openMenu(false); });
  filters.addEventListener("focusout", e => { if (e.relatedTarget && !filters.contains(e.relatedTarget)) openMenu(false); });
  const render = tab => {
    line = tab.dataset.code; cat = "all";
    $("#koleksi-desc").textContent = DESC[line];
    grid.style.setProperty("--accent", tab.style.getPropertyValue("--c"));
    tabs.forEach(t => { t.setAttribute("aria-selected", t === tab); t.tabIndex = t === tab ? 0 : -1; });
    show();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => render(t));
    t.addEventListener("keydown", e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); render(n);
    });
  });
  render(tabs[0]);
  };
  if ($("#catalog-grid")) catalog();

  // Animasi muncul saat di-scroll (dimatikan bila pengguna memilih mengurangi gerakan)
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !calm) {
    const targets = [".section__head", ".tabs", ".line", ".about > *", ".story > *", ".journey > *", ".skill", ".steps li", "#alur-pesan h3", "details", ".contact a"];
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

// Posisikan ulang setelah katalog terisi, dan arahkan alamat lama ke alamat baru
(() => {
  const old = { "#koleksi": "#galeri", "#pesan": "#alur-pesan", "#kontak": "#hubungi" };
  if (old[location.hash]) history.replaceState(null, "", old[location.hash]);
  const jump = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  if (location.hash) { jump(); addEventListener("load", jump, { once: true }); }
})();
