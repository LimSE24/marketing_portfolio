(function () {
  const data = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  // 작업이 하나도 없는 분류는 숨기고, 보이는 분류끼리 01, 02 … 번호를 다시 붙임
  const ALL_CATS = [
    ["shorts", "쇼츠", "Shorts"],
    ["cardnews", "카드뉴스", "Card News"],
    ["detail", "상세페이지", "Detail Page"],
    ["poster", "광고 · 홍보물", "Ad & Print"],
  ];
  const CATS = ALL_CATS.filter(([k]) => (data[k] || []).length).map(([k, ko, en], i) => [k, pad(i + 1), ko, en]);
  ALL_CATS.forEach(([k]) => {
    const c = CATS.find(([ck]) => ck === k);
    $$(`.sb-nav a[data-page="${k}"], .page[data-page="${k}"]`).forEach((el) => { if (!c) el.hidden = true; });
    if (c) {
      $$(`.sb-nav a[data-page="${k}"] i`).forEach((el) => (el.textContent = c[1]));
      $$(`.page[data-page="${k}"] .ph-num`).forEach((el) => (el.textContent = c[1]));
    }
  });
  const CAT = Object.fromEntries(CATS.map(([k, n, ko, en]) => [k, { n, ko, en }]));

  /* ---------- profile ---------- */
  const p = data.profile;
  $("#name").textContent = p.name;
  $("#role").textContent = p.role;
  // 단어 중간(예: "숏폼·" 뒤)에서 줄이 바뀌지 않도록 띄어쓰기 단위로 묶음
  $("#intro").innerHTML = p.intro.split("\n").map((l) => l.split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ")).join("<br>");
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
    const m = String(url || "").match(/(?:shorts\/|youtu\.be\/|v=|embed\/)([\w-]{11})/);
    return m ? m[1] : "";
  };
  // 이미지 목록: 카드뉴스는 slides, 나머지는 images(여러 장) 또는 src(한 장)
  const labelOf_ = (it) => (it.best ? `★ ${it.best}` : it.personal ? "개인 작업" : "");
  const imagesOf = (key, it) => {
    if (key === "cardnews") return it.slides || [];
    if (key === "shorts") return [];
    return (it.images && it.images.length) ? it.images : (it.src ? [it.src] : []);
  };
  const igId = (url) => {
    const m = String(url || "").match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/);
    return m ? m[1] : "";
  };
  // 영상 링크 하나로 플레이어 만들기: 유튜브 / 인스타 릴스 / mp4 파일
  const playerFor = (url, title, poster) => {
    const yt = youtubeId(url), ig = igId(url);
    if (yt) return `<iframe src="https://www.youtube.com/embed/${yt}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    if (ig) return `<iframe src="https://www.instagram.com/reel/${ig}/embed" title="${esc(title)}" allowfullscreen scrolling="no"></iframe>`;
    if (url) return `<video src="${esc(url)}" ${poster ? `poster="${esc(poster)}"` : ""} controls playsinline></video>`;
    return "";
  };
  const placeholder = (label, sub = "작업물 넣을 자리") =>
    `<div class="placeholder"><strong>${label}</strong>${sub}</div>`;
  const meta = (it) =>
    `<div class="meta"><span class="client">${esc(it.client)}</span><h3>${esc(it.title)}</h3><p>${esc(it.desc)}</p></div>`;

  const thumbs = {
    shorts(it, i) {
      const yt = youtubeId(it.youtube || it.src);
      if (it.src && !yt && !igId(it.src)) return `<video src="${esc(it.src)}" ${it.poster ? `poster="${esc(it.poster)}"` : ""} muted loop playsinline preload="metadata"></video><span class="play">▶</span>`;
      if (yt) return `<img src="https://i.ytimg.com/vi/${yt}/oardefault.jpg" onerror="this.src='https://i.ytimg.com/vi/${yt}/hqdefault.jpg'" alt="" loading="lazy"><span class="play">▶</span>`;
      return placeholder(esc(it.title || `쇼츠 ${i + 1}`));
    },
    cardnews(it, i) {
      const s = it.slides || [];
      if (s.length) return `<img src="${esc(s[0])}" alt="" loading="lazy"><span class="badge"><b>1</b> / ${s.length}</span>`;
      return placeholder(`카드뉴스 ${i + 1}`);
    },
    detail(it, i) {
      const im = imagesOf("detail", it);
      if (it.thumb) return `<img src="${esc(it.thumb)}" alt="" loading="lazy">`;
      return im.length ? `<img src="${esc(im[0])}" alt="" loading="lazy">` : placeholder(`상세페이지 ${i + 1}`);
    },
    poster(it, i) {
      const im = imagesOf("poster", it);
      return im.length ? `<img src="${esc(im[0])}" alt="" loading="lazy">${im.length > 1 ? `<span class="badge">${im.length}장</span>` : ""}` : placeholder(`광고 · 홍보물 ${i + 1}`);
    },
  };

  /* ---------- 목록 ---------- */
  // 정렬: "new" 최신순(기본) / "old" 오래된순. 분류(group) 순서는 유지하고 같은 분류 안에서 정렬
  let sortDir = sessionStorage.getItem("sortDir") === "old" ? "old" : "new";
  let shortsFilter = "";
  const gOrder = (g) => { const k = (data.shortsGroups || []).indexOf(g); return k < 0 ? 999 : k; };

  function renderList(key) {
    const list = data[key] || [];
    const order = list.map((it, i) => i)
      .sort((a, b) => {
        // 쇼츠 "전체": 분류 상관없이 보낸 순서(seq)대로. 분류를 고르면 그 분류 안에서 정렬
        if (key === "shorts" && !shortsFilter) { const d = (list[a].seq || a) - (list[b].seq || b); return sortDir === "new" ? -d : d; }
        return (gOrder(list[a].group) - gOrder(list[b].group)) || (sortDir === "new" ? b - a : a - b);
      });
    const grid = $(`[data-list="${key}"]`);
    grid.innerHTML = order
      .map((i) => [list[i], i])
      .map(([it, i]) => `<a class="item" href="#${key}/${i + 1}" data-key="${key}" data-i="${i}"${it.group ? ` data-group="${esc(it.group)}"` : ""}><div class="thumb"${it.ratio ? ` style="--ratio:${esc(it.ratio)}"` : ""}>${thumbs[key](it, i)}${labelOf_(it) ? `<span class="best${it.best ? "" : " is-personal"}">${esc(labelOf_(it))}</span>` : ""}</div>${meta(it)}</a>`)
      .join("");

    // 쇼츠 mp4: 마우스 올리면 미리보기 재생
    $$("video", grid).forEach((v) => {
      const item = v.closest(".item");
      item.addEventListener("mouseenter", () => v.play().catch(() => {}));
      item.addEventListener("mouseleave", () => { v.pause(); v.currentTime = 0; });
    });
    // 카드뉴스: 마우스 올리면 카드가 자동으로 넘어감
    if (key === "cardnews") $$(".item", grid).forEach((item) => {
      const slides = data.cardnews[+item.dataset.i].slides || [];
      const img = $("img", item), num = $(".badge b", item);
      if (!img || slides.length < 2) return;
      let t = null, k = 0;
      const set = (n) => { k = n; img.src = slides[k]; num.textContent = k + 1; };
      item.addEventListener("mouseenter", () => { t = setInterval(() => set((k + 1) % slides.length), 1400); });
      item.addEventListener("mouseleave", () => { clearInterval(t); set(0); });
    });
    if (key === "shorts") $$(".item", grid).forEach((it) => { it.hidden = !!shortsFilter && it.dataset.group !== shortsFilter; });
  }

  // 목록 위 막대: (쇼츠는 분류 버튼) + 정렬 버튼
  Object.keys(thumbs).forEach((key) => {
    const grid = $(`[data-list="${key}"]`);
    const bar = document.createElement("div");
    bar.className = "listbar";
    grid.before(bar);
    if (key === "shorts") bar.append($("#shorts-filters"));
    const sum = key === "shorts" && data.shortsSummary;
    if (sum && sum.items && sum.items.length) bar.insertAdjacentHTML("beforebegin", `
      <section class="series"${sum.group ? ` data-group="${esc(sum.group)}"` : ""} aria-label="${esc(sum.title)}">
        <div class="series-head"><span>${esc(sum.title)}</span>${sum.date ? `<em>${esc(sum.date)}</em>` : ""}</div>
        <div class="series-grid">${sum.items.map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("")}</div>
      </section>`);
    bar.insertAdjacentHTML("beforeend", `<label class="sort"><span class="sort-label">정렬</span>
      <select aria-label="정렬"><option value="new">최신순</option><option value="old">오래된순</option></select>
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></label>`);
    $$(`[data-count="${key}"]`).forEach((c) => (c.textContent = pad((data[key] || []).length)));
  });
  function applySort(dir) {
    sortDir = dir;
    sessionStorage.setItem("sortDir", dir);
    $$(".sort select").forEach((s) => { s.value = dir; });
    Object.keys(thumbs).forEach(renderList);
  }
  $$(".sort select").forEach((s) => s.addEventListener("change", () => applySort(s.value)));
  applySort(sortDir);

  /* ---------- 쇼츠 분류 버튼 ---------- */
  const groups = (data.shortsGroups || []).filter((g) => data.shorts.some((s) => s.group === g));
  const filterBox = $("#shorts-filters");
  if (groups.length) {
    const btn = (g, label, n) => `<button type="button" role="tab" data-filter="${esc(g)}">${esc(label)}<em>${pad(n)}</em></button>`;
    filterBox.innerHTML = btn("", "전체", data.shorts.length) + groups.map((g) => btn(g, g, data.shorts.filter((s) => s.group === g).length)).join("");
    const apply = (g) => {
      shortsFilter = g;
      renderList("shorts");
      $$("button", filterBox).forEach((b) => { const on = b.dataset.filter === g; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
      $$(".grid-shorts .item").forEach((it) => { it.hidden = !!g && it.dataset.group !== g; });
      $$(".series[data-group]").forEach((sec) => { sec.hidden = sec.dataset.group !== g; });
      sessionStorage.setItem("shortsFilter", g);
    };
    $$("button", filterBox).forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter)));
    apply(groups.includes(sessionStorage.getItem("shortsFilter")) ? sessionStorage.getItem("shortsFilter") : "");
  } else filterBox.hidden = true;

  /* ---------- 소개 페이지 목록 ---------- */
  $("#cat-grid").innerHTML = CATS.map(([k, n, ko, en]) => `
    <a class="cat" href="#${k}">
      <span class="cat-num">${n}</span>
      <span class="cat-ko">${ko}</span>
      <span class="cat-en">${en}</span>
      <span class="cat-count">${pad((data[k] || []).length)}</span>
      <span class="cat-arrow" aria-hidden="true">↗</span>
    </a>`).join("");

  /* ---------- 작업 상세 화면 ---------- */
  const project = $("#project");
  let stage = null; // 현재 상세 화면의 슬라이더 상태

  const INFO = [["type", "구분"], ["goal", "기획 의도"], ["request", "업체 요청"], ["target", "타깃"], ["role", "맡은 역할"], ["point", "디자인 포인트"], ["tools", "사용 툴"], ["period", "작업 기간"], ["result", "성과"], ["outcome", "진행 결과"]];
  const INFO_HINT = ["goal", "target", "point", "tools"];

  function renderProject(key, i) {
    const list = data[key] || [];
    const it = list[i];
    if (!it) return false;
    const c = CAT[key];
    const imgs = imagesOf(key, it);
    const filled = INFO.filter(([f]) => it[f]);
    const labelOf = (f, label) => (f === "point" && key === "shorts" ? "연출 포인트" : label);
    const rows = (filled.length ? filled : INFO.filter(([f]) => INFO_HINT.includes(f))).map(([f, label]) =>
      `<div><dt>${labelOf(f, label)}</dt><dd>${it[f] ? esc(it[f]) : '<span class="hint">data.js 에 적어 주세요</span>'}</dd></div>`).join("");

    // 이전·다음 작업: 같은 분류(group) 안에서 이동
    const peers = list.map((x, k) => k).filter((k) => !it.group || list[k].group === it.group);
    if (sortDir === "new") peers.reverse(); // 목록과 같은 순서
    const pos = peers.indexOf(i);
    const prevI = peers[(pos - 1 + peers.length) % peers.length], nextI = peers[(pos + 1) % peers.length];
    const nav = peers.length > 1 ? `
      <nav class="pj-pager" aria-label="다른 작업">
        <a href="#${key}/${prevI + 1}"><span>이전 작업</span>${esc(list[prevI].title)}</a>
        <a href="#${key}/${nextI + 1}"><span>다음 작업</span>${esc(list[nextI].title)}</a>
      </nav>` : "";

    let media = "";
    if (key === "shorts") {
      const yt = youtubeId(it.youtube);
      // 영상 파일(src)이 있으면 파일로 재생하고, 링크(youtube)는 "원본 보기" 버튼으로
      const link = it.youtube || it.link || "";
      media = `<div class="pj-video"${it.ratio ? ` style="--ratio:${esc(it.ratio)}"` : ""}>${playerFor(it.src || link, it.title, it.poster) || placeholder("쇼츠 영상", "mp4 파일 · 유튜브 쇼츠 · 인스타 릴스 링크")}</div>
        ${it.src && link ? `<a class="pj-source" href="${esc(link)}" target="_blank" rel="noopener">원본 게시물 보기 ↗</a>` : ""}`;
    } else if (key === "detail") {
      media = `<div class="pj-long">${imgs.length
        ? imgs.map((s) => `<img src="${esc(s)}" alt="${esc(it.title)}">`).join("")
        : `<div class="pj-long-ph">${placeholder("상세페이지 이미지", "긴 세로 이미지 · 이 안에서 스크롤")}</div>`}</div>`;
    } else {
      // 카드뉴스, 광고 · 홍보물: 슬라이더 (이미지가 없으면 예시 칸 5장)
      const demo = !imgs.length;
      const n = demo ? (key === "cardnews" ? 5 : 1) : imgs.length;
      const slide = (j) => demo
        ? `<figure class="slide">${placeholder(pad(j + 1), j === 0 ? "표지" : "")}</figure>`
        : `<figure class="slide"><img src="${esc(imgs[j])}" alt="${esc(it.title)} ${j + 1}" ${j > 1 ? 'loading="lazy"' : ""}></figure>`;
      const all = Array.from({ length: n }, (_, j) => j);
      media = `
        <div class="slider ratio-${key}" data-n="${n}"${it.ratio ? ` style="--ratio:${esc(it.ratio)}"` : ""}>
          <div class="slider-track">${all.map(slide).join("")}</div>
          ${n > 1 ? `<button class="sl-btn prev" type="button" aria-label="이전 장">‹</button><button class="sl-btn next" type="button" aria-label="다음 장">›</button>` : ""}
          ${n > 1 ? `<span class="sl-count"><b>01</b> / ${pad(n)}</span>` : ""}
        </div>
        ${n > 1 ? `
        <div class="pj-tools">
          <div class="strip"${it.ratio ? ` style="--ratio:${esc(it.ratio)}"` : ""}>${all.map((j) => `<button type="button" class="strip-btn" data-go="${j}" aria-label="${j + 1}번째 장">${demo ? `<span>${pad(j + 1)}</span>` : `<img src="${esc(imgs[j])}" alt="" loading="lazy">`}</button>`).join("")}</div>
          <button type="button" class="all-btn" aria-pressed="false">전체 보기</button>
        </div>
        <div class="sheet ratio-${key}" hidden${it.ratio ? ` style="--ratio:${esc(it.ratio)}"` : ""}>${all.map((j) => `<button type="button" class="sheet-item" data-go="${j}">${demo ? placeholder("", "") : `<img src="${esc(imgs[j])}" alt="${esc(it.title)} ${j + 1}" loading="lazy">`}<span>${pad(j + 1)}</span></button>`).join("")}</div>` : ""}`;
    }

    // 카드뉴스를 영상으로도 올렸다면: 카드 / 영상 전환 탭
    if (key === "cardnews" && it.video) {
      media = `
        <div class="pj-tabs" role="tablist">
          <button type="button" role="tab" class="is-on" aria-selected="true" data-tab="cards">카드 보기</button>
          <button type="button" role="tab" aria-selected="false" data-tab="video">▶ 영상 버전</button>
        </div>
        <div class="pj-pane" data-pane="cards">${media}</div>
        <div class="pj-pane" data-pane="video" hidden><div class="pj-video"${it.videoRatio ? ` style="--ratio:${esc(it.videoRatio)}"` : ""}>${playerFor(it.video, it.title, it.videoPoster)}</div></div>`;
    }

    project.innerHTML = `
      <a class="pj-back" href="#${key}">← ${it.group ? esc(it.group) : c.ko} 목록</a>
      <div class="pj pj-${key}">
        <header class="pj-head">
          <p class="pj-cat">${c.n} · ${c.en}${it.group ? ` — ${esc(it.group)}` : ` — ${pad(i + 1)}`}</p>
          <p class="pj-client">${esc(it.client)}</p>
          <h2 class="pj-title">${esc(it.title)}${labelOf_(it) ? ` <span class="best best-inline${it.best ? "" : " is-personal"}">${esc(labelOf_(it))}</span>` : ""}</h2>
          <p class="pj-desc">${esc(it.desc)}</p>
        </header>
        <div class="pj-stage">${media}</div>
        <div class="pj-body">
          ${it.stats && it.stats.length ? `
          <section class="pj-stats" aria-label="성과">
            <p class="pj-stats-head"><span>성과</span>${it.statsDate ? `<em>${esc(it.statsDate)}</em>` : ""}</p>
            <div class="pj-stats-grid">${it.stats.map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("")}</div>
            ${it.statsNote ? `<p class="pj-stats-note">${esc(it.statsNote)}</p>` : ""}
          </section>` : ""}
          <dl class="pj-facts">${rows}</dl>
          ${nav}
        </div>
      </div>`;
    setupSlider(it, imgs);
    $$(".pj-tabs button", project).forEach((b) => b.addEventListener("click", () => {
      $$(".pj-tabs button", project).forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-selected", x === b); });
      $$(".pj-pane", project).forEach((pn) => {
        pn.hidden = pn.dataset.pane !== b.dataset.tab;
        if (pn.hidden) $$("video", pn).forEach((v) => v.pause());
      });
    }));
    return true;
  }

  function setupSlider(it, imgs) {
    stage = null;
    const slider = $(".slider", project);
    if (!slider) return;
    const n = +slider.dataset.n;
    const track = $(".slider-track", slider);
    const count = $(".sl-count b", slider);
    const strip = $$(".strip-btn", project);
    let i = 0;
    const go = (k) => {
      i = (k + n) % n;
      track.style.transform = `translateX(${-i * 100}%)`;
      if (count) count.textContent = pad(i + 1);
      strip.forEach((b, j) => b.classList.toggle("is-on", j === i));
      const on = strip[i];
      if (on) on.parentElement.scrollTo({ left: on.offsetLeft - on.parentElement.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
    };
    stage = { step: (d) => go(i + d) };
    go(0);

    $(".sl-btn.prev", slider)?.addEventListener("click", () => go(i - 1));
    $(".sl-btn.next", slider)?.addEventListener("click", () => go(i + 1));
    $$("[data-go]", project).forEach((b) => b.addEventListener("click", () => {
      go(+b.dataset.go);
      if (b.classList.contains("sheet-item")) toggleSheet(false);
    }));

    // 손가락으로 넘기기
    let x0 = null;
    slider.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    // 이미지 클릭 → 크게 보기
    if (imgs.length) $$(".slide img", slider).forEach((im, j) => im.addEventListener("click", () => openViewer(imgs, j, `${it.client} — ${it.title}`)));

    // 전체 보기
    const allBtn = $(".all-btn", project), sheet = $(".sheet", project);
    function toggleSheet(on) {
      if (!sheet) return;
      sheet.hidden = !on;
      slider.hidden = on;
      $(".strip", project).hidden = on;
      allBtn.setAttribute("aria-pressed", on);
      allBtn.textContent = on ? "한 장씩 보기" : "전체 보기";
    }
    allBtn?.addEventListener("click", () => toggleSheet(sheet.hidden));
  }

  /* ---------- 페이지 이동 (사이드바 목차) ---------- */
  const app = $("#app");
  const pages = $$(".page");
  const navLinks = $$(".sb-nav a");
  const TITLES = { home: "소개", shorts: "쇼츠", cardnews: "카드뉴스", detail: "상세페이지", poster: "광고 · 홍보물" };

  function route() {
    const [id, num] = (location.hash || "#home").slice(1).split("/");
    let key = TITLES[id] && (id === "home" || CAT[id]) ? id : "home";
    let pageId = key;
    if (num && CAT[key] && renderProject(key, +num - 1)) pageId = "project";
    else { project.innerHTML = ""; stage = null; }
    pages.forEach((pg) => pg.classList.toggle("is-active", pg.dataset.page === pageId));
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

  /* ---------- 크게 보기 ---------- */
  const viewer = $("#viewer");
  const vbody = $("#viewer-body");
  const caption = $("#viewer-caption");
  const vprev = $(".viewer-nav.prev");
  const vnext = $(".viewer-nav.next");
  let vimgs = [], vi = 0, vcap = "";

  function vshow() {
    vbody.innerHTML = `<img src="${esc(vimgs[vi])}" alt="">`;
    vprev.hidden = vnext.hidden = vimgs.length < 2;
    caption.textContent = vimgs.length > 1 ? `${vcap}  ·  ${vi + 1} / ${vimgs.length}` : vcap;
  }
  function openViewer(imgs, start, cap) {
    vimgs = imgs; vi = start; vcap = cap;
    vshow();
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeViewer() {
    viewer.hidden = true;
    vbody.innerHTML = "";
    document.body.style.overflow = "";
  }
  const vstep = (d) => { if (vimgs.length > 1) { vi = (vi + d + vimgs.length) % vimgs.length; vshow(); } };

  $(".viewer-close").addEventListener("click", closeViewer);
  vprev.addEventListener("click", () => vstep(-1));
  vnext.addEventListener("click", () => vstep(1));
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") app.classList.remove("is-open");
    if (!viewer.hidden) {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowLeft") vstep(-1);
      if (e.key === "ArrowRight") vstep(1);
      return;
    }
    if (stage && (e.key === "ArrowLeft" || e.key === "ArrowRight")) stage.step(e.key === "ArrowLeft" ? -1 : 1);
  });
})();
