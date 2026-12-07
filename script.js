(function () {
  const data = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- profile ---------- */
  const p = data.profile;
  $("#name").textContent = p.name;
  $("#role").textContent = p.role;
  $("#intro").textContent = p.intro;
  $("#logo").textContent = p.name;
  document.title = `${p.name} — Portfolio`;
  const links = [...(p.email ? [{ label: p.email, url: "mailto:" + p.email }] : []), ...(p.links || [])];
  $("#contact").innerHTML = links.length
    ? links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")
    : `<span style="color:#888">연락처를 data.js 에 적어 주세요</span>`;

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
    const c = $(`[data-count="${key}"]`);
    if (c) c.textContent = String(list.length).padStart(2, "0");
  });

  // 쇼츠 mp4: 마우스 올리면 미리보기 재생
  document.querySelectorAll(".grid-shorts video").forEach((v) => {
    const item = v.closest(".item");
    item.addEventListener("mouseenter", () => v.play().catch(() => {}));
    item.addEventListener("mouseleave", () => { v.pause(); v.currentTime = 0; });
  });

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
    if (viewer.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- 목차 현재 위치 표시 ---------- */
  const navLinks = [...document.querySelectorAll(".toc a")];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".work").forEach((s) => io.observe(s));
})();
