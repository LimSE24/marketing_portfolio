(function () {
  const data = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- profile ---------- */
  const p = data.profile;
  $("#name").textContent = p.name;
  $("#role").textContent = p.role;
  $("#intro").textContent = p.intro;
  $("#year-top").textContent = "’" + String(new Date().getFullYear()).slice(2);
  $("#home-role").textContent = p.role;
  $("#foot-name").textContent = p.name;
  $("#year").textContent = new Date().getFullYear();
  document.title = `${p.name} — Portfolio`;
  const email = $("#email"), phone = $("#phone");
  email.textContent = p.email; email.href = "mailto:" + p.email;
  phone.textContent = p.phone; phone.href = "tel:" + String(p.phone).replace(/[^0-9+]/g, "");

  /* ---------- helpers ---------- */
  const youtubeId = (url) => {
    const m = String(url).match(/(?:shorts\/|youtu\.be\/|v=|embed\/)([\w-]{11})/);
    return m ? m[1] : "";
  };
  const placeholder = (label, i) =>
    `<div class="placeholder"><strong>${label} ${String(i + 1).padStart(2, "0")}</strong>작업물 넣을 자리</div>`;
  const meta = (it) =>
    `<div class="meta"><span class="client">${esc(it.client)}</span><h3>${esc(it.title)}</h3><p>${esc(it.desc)}</p></div>`;

  const thumbs = {
    shorts(it, i) {
      const yt = youtubeId(it.youtube);
      if (it.src) return `<video src="${esc(it.src)}" ${it.poster ? `poster="${esc(it.poster)}"` : ""} muted loop playsinline preload="metadata"></video><span class="play">▶</span>`;
      if (yt) return `<img src="https://i.ytimg.com/vi/${yt}/oardefault.jpg" onerror="this.src='https://i.ytimg.com/vi/${yt}/hqdefault.jpg'" alt="" loading="lazy"><span class="play">▶</span>`;
      return placeholder("쇼츠", i);
    },
    cardnews(it, i) {
      const s = it.slides || [];
      if (s.length) return `<img src="${esc(s[0])}" alt="" loading="lazy"><span class="badge">1 / ${s.length}</span>`;
      return placeholder("카드뉴스", i);
    },
    detail(it, i) {
      return it.src ? `<img src="${esc(it.src)}" alt="" loading="lazy">` : placeholder("상세페이지", i);
    },
    poster(it, i) {
      return it.src ? `<img src="${esc(it.src)}" alt="" loading="lazy">` : placeholder("포스터", i);
    },
  };

  /* ---------- render lists ---------- */
  Object.keys(thumbs).forEach((key) => {
    const list = data[key] || [];
    const box = $(`[data-list="${key}"]`);
    box.innerHTML = list
      .map((it, i) => `<article class="item" data-key="${key}" data-i="${i}"><div class="thumb">${thumbs[key](it, i)}</div>${meta(it)}</article>`)
      .join("");
    document.querySelectorAll(`[data-count="${key}"]`).forEach((c) => (c.textContent = String(list.length).padStart(2, "0")));
  });

  // 쇼츠 mp4: 마우스 올리면 미리보기 재생
  document.querySelectorAll(".grid-shorts video").forEach((v) => {
    const item = v.closest(".item");
    item.addEventListener("mouseenter", () => v.play().catch(() => {}));
    item.addEventListener("mouseleave", () => { v.pause(); v.currentTime = 0; });
  });


  /* ---------- 소개 페이지 카드 ---------- */
  const CATS = [
    ["shorts", "01", "쇼츠", "Shorts"],
    ["cardnews", "02", "카드뉴스", "Card News"],
    ["detail", "03", "상세페이지", "Detail Page"],
    ["poster", "04", "포스터", "Poster"],
  ];
  $("#cat-grid").innerHTML = CATS.map(([k, n, ko, en]) => `
    <a class="cat" href="#${k}">
      <span class="cat-num">${n}</span>
      <span class="cat-ko">${ko}</span>
      <span class="cat-en">${en}</span>
      <span class="cat-count">${String((data[k] || []).length).padStart(2, "0")}</span>
      <span class="cat-arrow" aria-hidden="true">↗</span>
    </a>`).join("");

  /* ---------- 페이지 이동 (사이드바 목차) ---------- */
  const app = $("#app");
  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...document.querySelectorAll(".sb-nav a")];
  const TITLES = { home: "소개", shorts: "쇼츠", cardnews: "카드뉴스", detail: "상세페이지", poster: "포스터" };

  function route() {
    const id = (location.hash || "#home").slice(1);
    const key = TITLES[id] ? id : "home";
    pages.forEach((pg) => pg.classList.toggle("is-active", pg.dataset.page === key));
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.page === key));
    $("#mobile-title").textContent = TITLES[key];
    app.classList.remove("is-open");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();

  $("#collapse").addEventListener("click", () => app.classList.add("is-collapsed"));
  $("#expand").addEventListener("click", () => app.classList.remove("is-collapsed"));
  $("#open").addEventListener("click", () => app.classList.add("is-open"));
  $("#scrim").addEventListener("click", () => app.classList.remove("is-open"));

  /* ---------- viewer ---------- */
  const viewer = $("#viewer");
  const body = $("#viewer-body");
  const caption = $("#viewer-caption");
  const prev = $(".viewer-nav.prev");
  const next = $(".viewer-nav.next");
  let slides = [];
  let idx = 0;
  let cap = "";

  function show() {
    body.innerHTML = slides[idx];
    body.scrollTop = 0;
    prev.hidden = next.hidden = slides.length < 2;
    caption.textContent = slides.length > 1 ? `${cap}  ·  ${idx + 1} / ${slides.length}` : cap;
  }

  function open(key, i) {
    const it = data[key][i];
    cap = [it.client, it.title].filter(Boolean).join(" — ");
    body.classList.toggle("is-scroll", key === "detail");
    if (key === "shorts") {
      const yt = youtubeId(it.youtube);
      if (it.src) slides = [`<video src="${esc(it.src)}" controls autoplay playsinline></video>`];
      else if (yt) slides = [`<iframe src="https://www.youtube.com/embed/${yt}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`];
      else return;
    } else if (key === "cardnews") {
      if (!(it.slides || []).length) return;
      slides = it.slides.map((s) => `<img src="${esc(s)}" alt="">`);
    } else {
      if (!it.src) return;
      slides = [`<img src="${esc(it.src)}" alt="">`];
    }
    idx = 0;
    show();
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function close() {
    viewer.hidden = true;
    body.innerHTML = "";
    document.body.style.overflow = "";
  }
  const step = (d) => { if (slides.length > 1) { idx = (idx + d + slides.length) % slides.length; show(); } };

  document.addEventListener("click", (e) => {
    const item = e.target.closest(".item");
    if (item) open(item.dataset.key, +item.dataset.i);
  });
  $(".viewer-close").addEventListener("click", close);
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  viewer.addEventListener("click", (e) => { if (e.target === viewer) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") app.classList.remove("is-open");
    if (viewer.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

})();
