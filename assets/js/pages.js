/* =========================================================================
   三島・沼津の住まいのノート — レンダリング / UI スクリプト
   ========================================================================= */
(function () {
  "use strict";

  /* ---------- ヘルパー ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const param = (k) => new URLSearchParams(location.search).get(k);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
  };
  const catName = (k) => (window.CATEGORIES[k] || {}).name || k;
  const catTone = (k) => (window.CATEGORIES[k] || {}).tone || "teal";
  const areaName = (k) => window.AREAS[k] || k;

  /* ---------- プレースホルダー画像（テーマ配色SVG） ---------- */
  const TONE_STOPS = {
    teal:   ["#8bdeea", "#28acc0"],
    lime:   ["#d3e874", "#acca24"],
    pink:   ["#fce6ed", "#f283a5"],
    orange: ["#fef1db", "#f8b74d"]
  };
  const KIND_ICON = {
    hero: "🚄", town: "⛲", sea: "⛵", money: "💰", reno: "🛠️",
    build: "🏡", map: "🗺️", family: "👨‍👩‍👧", viewing: "🔑", default: "🏠"
  };
  function placeholder(kind, tone, label) {
    const [a, b] = TONE_STOPS[tone] || TONE_STOPS.teal;
    const icon = KIND_ICON[kind] || KIND_ICON.default;
    const svg =
`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/>
    </linearGradient>
  </defs>
  <rect width='800' height='500' fill='url(#g)'/>
  <g fill='#ffffff' opacity='0.16'>
    <circle cx='120' cy='110' r='70'/><circle cx='690' cy='400' r='90'/>
    <circle cx='560' cy='90' r='36'/>
  </g>
  <path d='M0 430 Q200 380 400 430 T800 430 V500 H0 Z' fill='#ffffff' opacity='0.28'/>
  <text x='400' y='250' font-size='150' text-anchor='middle' dominant-baseline='central'>${icon}</text>
  ${label ? `<text x='400' y='355' font-size='30' font-weight='700' fill='#ffffff' text-anchor='middle' font-family='sans-serif'>${esc(label)}</text>` : ""}
</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function articleImage(a) {
    return placeholder(a.image, catTone(a.category), areaName(a.area));
  }
  function avatarImg(v) {
    const svg =
`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>
  <rect width='200' height='200' fill='#e8f8fb'/>
  <circle cx='100' cy='78' r='42' fill='#8bdeea'/>
  <path d='M28 190 Q100 120 172 190 Z' fill='#28acc0'/>
</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  window.SITE_PLACEHOLDER = placeholder;

  /* ---------- 記事カード ---------- */
  function cardHTML(a) {
    const tags = (a.tags || []).slice(0, 3).map((t) =>
      `<a class="tagchip" href="articles.html?tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join("");
    return `
<article class="card">
  <a class="card__thumb" href="article.html?id=${encodeURIComponent(a.id)}" aria-label="${esc(a.title)}">
    <img src="${articleImage(a)}" alt="${esc(a.title)}" loading="lazy" width="800" height="500">
    <span class="card__cat" data-tone="${catTone(a.category)}">${esc(catName(a.category))}</span>
  </a>
  <div class="card__body">
    <span class="card__date">${fmtDate(a.date)}・${esc(areaName(a.area))}</span>
    <h3 class="card__title"><a href="article.html?id=${encodeURIComponent(a.id)}">${esc(a.title)}</a></h3>
    <p class="card__excerpt">${esc(a.excerpt)}</p>
    <div class="card__tags">${tags}</div>
  </div>
</article>`;
  }

  /* ---------- ホーム: 最新記事 ---------- */
  function renderHomeLatest() {
    const box = $("#home-latest");
    if (!box) return;
    const list = [...window.ARTICLES].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 6);
    box.innerHTML = list.map(cardHTML).join("");
  }
  function renderHomePickup() {
    const box = $("#home-pickup");
    if (!box) return;
    const pick = window.ARTICLES.filter((a) => a.pickup)
      .sort((x, y) => y.date.localeCompare(x.date));
    const lead = pick[0];
    if (!lead) return;
    box.innerHTML = `
<a class="feature" href="article.html?id=${encodeURIComponent(lead.id)}">
  <div class="feature__thumb"><img src="${articleImage(lead)}" alt="${esc(lead.title)}" width="800" height="500"></div>
  <div class="feature__body">
    <span class="feature__label">PICK UP</span>
    <h3 class="feature__title">${esc(lead.title)}</h3>
    <p class="feature__excerpt">${esc(lead.excerpt)}</p>
    <span class="btn btn--primary" style="align-self:flex-start;margin-top:8px;">記事を読む</span>
  </div>
</a>`;
  }
  function renderHomeVoices() {
    const box = $("#home-voices");
    if (!box || !window.VOICES) return;
    box.innerHTML = window.VOICES.map((v) => `
<div class="voice">
  <img class="voice__avatar" src="${avatarImg(v)}" alt="${esc(v.name)}">
  <div>
    <p class="voice__q">${esc(v.quote)}</p>
    <p class="voice__meta"><b>${esc(v.name)}</b>／${esc(v.role)}</p>
  </div>
</div>`).join("");
  }
  function renderHomeStats() {
    const box = $("#home-stats");
    if (!box || !window.STATS) return;
    box.innerHTML = window.STATS.map((s) => `
<div class="stat">
  <div class="stat__num">${esc(s.num)}<small>${esc(s.unit)}</small></div>
  <div class="stat__label">${esc(s.label)}</div>
</div>`).join("");
  }

  /* ---------- 記事一覧ページ ---------- */
  function renderList() {
    const grid = $("#list-grid");
    if (!grid) return;
    const cat = param("category");
    const area = param("area");
    const tag = param("tag");
    const q = (param("q") || "").trim();
    const PER = 9;
    const page = Math.max(1, parseInt(param("page") || "1", 10));

    let items = [...window.ARTICLES].sort((x, y) => y.date.localeCompare(x.date));
    if (cat) items = items.filter((a) => a.category === cat);
    if (area) items = items.filter((a) => a.area === area);
    if (tag) items = items.filter((a) => (a.tags || []).includes(tag));
    if (q) {
      const kw = q.toLowerCase();
      items = items.filter((a) =>
        (a.title + a.excerpt + (a.tags || []).join("")).toLowerCase().includes(kw));
    }

    /* 見出し */
    const head = $("#list-head");
    if (head) {
      let title = "記事一覧", lead = "三島・沼津の住まいに役立つ記事をお届けします。";
      if (cat) { title = catName(cat); lead = (window.CATEGORIES[cat] || {}).desc || lead; }
      else if (area) { title = `${areaName(area)}の記事`; lead = `${areaName(area)}エリアの住まい情報`; }
      else if (tag) { title = `#${tag}`; lead = `「${tag}」に関する記事`; }
      else if (q) { title = `「${q}」の検索結果`; lead = `${items.length}件の記事が見つかりました`; }
      $("#list-title").textContent = title;
      $("#list-lead").textContent = lead;
      document.title = `${title}｜三島・沼津の住まいのノート`;
    }

    /* フィルタチップの activate */
    $$(".filterbar__chip").forEach((c) => {
      const active = (c.dataset.category || "") === (cat || "") && !area && !tag && !q;
      c.classList.toggle("is-active", active);
    });

    /* ページネーション */
    const total = items.length;
    const pages = Math.max(1, Math.ceil(total / PER));
    const cur = Math.min(page, pages);
    const slice = items.slice((cur - 1) * PER, cur * PER);

    if (!slice.length) {
      grid.className = "";
      grid.innerHTML = `<div class="list-empty"><p style="font-size:2rem;">😌 該当する記事が見つかりませんでした。</p><p><a class="btn btn--ghost" href="articles.html">すべての記事を見る</a></p></div>`;
      $("#list-pager").innerHTML = "";
      return;
    }
    grid.className = "card-grid";
    grid.innerHTML = slice.map(cardHTML).join("");

    /* pager */
    const pager = $("#list-pager");
    if (pager && pages > 1) {
      const base = new URLSearchParams(location.search);
      const link = (p, label, cls) => {
        base.set("page", p);
        return `<a class="${cls || ""}" href="articles.html?${base.toString()}">${label}</a>`;
      };
      let html = "";
      if (cur > 1) html += link(cur - 1, "‹");
      for (let p = 1; p <= pages; p++) {
        base.set("page", p);
        html += p === cur ? `<span class="is-current">${p}</span>`
          : `<a href="articles.html?${base.toString()}">${p}</a>`;
      }
      if (cur < pages) html += link(cur + 1, "›");
      pager.innerHTML = html;
    } else if (pager) { pager.innerHTML = ""; }

    /* 動的SEO */
    updateMeta({
      title: document.title,
      desc: (cat && (window.CATEGORIES[cat] || {}).desc) || "三島・沼津エリアの住まい・不動産に役立つ記事をお届けするオウンドメディアです。",
      url: location.origin + location.pathname + location.search
    });
  }

  /* ---------- サイドバー（一覧） ---------- */
  function renderSidebar() {
    const catBox = $("#sb-categories");
    if (catBox) {
      catBox.innerHTML = Object.entries(window.CATEGORIES).map(([k, c]) => {
        const n = window.ARTICLES.filter((a) => a.category === k).length;
        return `<li><a href="articles.html?category=${k}"><span>${c.icon} ${esc(c.name)}</span><span class="count">${n}</span></a></li>`;
      }).join("");
    }
    const areaBox = $("#sb-areas");
    if (areaBox) {
      areaBox.innerHTML = Object.entries(window.AREAS).map(([k, n]) => {
        const c = window.ARTICLES.filter((a) => a.area === k).length;
        if (!c) return "";
        return `<li><a href="articles.html?area=${k}"><span>📍 ${esc(n)}</span><span class="count">${c}</span></a></li>`;
      }).join("");
    }
    const tagBox = $("#sb-tags");
    if (tagBox) {
      const used = new Set(window.ARTICLES.flatMap((a) => a.tags || []));
      tagBox.innerHTML = [...used].map((t) =>
        `<a class="tagchip" href="articles.html?tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join("");
    }
  }

  /* ---------- 記事詳細ページ ---------- */
  function renderArticle() {
    const root = $("#article-root");
    if (!root) return;
    const id = param("id");
    const a = window.ARTICLES.find((x) => x.id === id);
    if (!a) {
      root.innerHTML = `<div class="container narrow list-empty"><p style="font-size:2rem;">😌 記事が見つかりませんでした。</p><p><a class="btn btn--ghost" href="articles.html">記事一覧へ</a></p></div>`;
      return;
    }

    /* 目次を本文h2から生成 */
    const tmp = document.createElement("div");
    tmp.innerHTML = a.body;
    const heads = $$("h2", tmp);
    const toc = heads.map((h, i) => {
      if (!h.id) h.id = "sec-" + i;
      return `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`;
    }).join("");
    const bodyHTML = tmp.innerHTML;

    const faqHTML = (a.faq || []).map((f) => `
<div class="faq__item">
  <button class="faq__q" type="button">${esc(f.q)}</button>
  <div class="faq__a"><div>${esc(f.a)}</div></div>
</div>`).join("");

    const tags = (a.tags || []).map((t) =>
      `<a class="tagchip" href="articles.html?tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join(" ");

    const related = window.ARTICLES
      .filter((x) => x.id !== a.id && (x.category === a.category || x.area === a.area))
      .sort((x, y) => y.date.localeCompare(x.date)).slice(0, 3);
    const relatedHTML = related.length ? `
<section class="related">
  <div class="section-head"><h2 class="section-head__ja">関連記事</h2></div>
  <div class="card-grid">${related.map(cardHTML).join("")}</div>
</section>` : "";

    const shareUrl = encodeURIComponent(location.href);
    const shareText = encodeURIComponent(a.title + "｜三島・沼津の住まいのノート");

    root.innerHTML = `
<nav class="breadcrumb" aria-label="パンくず"><div class="container narrow"><ol id="crumb">
  <li><a href="index.html">ホーム</a></li>
  <li><a href="articles.html?category=${a.category}">${esc(catName(a.category))}</a></li>
  <li>${esc(a.title)}</li>
</ol></div></nav>

<article class="article"><div class="container narrow">
  <header class="article__header">
    <div class="article__meta">
      <span class="article__cat">${esc(catName(a.category))}</span>
      <span class="article__date">${fmtDate(a.date)}</span>
      <span class="article__date">📍 ${esc(areaName(a.area))}</span>
    </div>
    <h1 class="article__title">${esc(a.title)}</h1>
  </header>

  <figure class="article__eyecatch"><img src="${articleImage(a)}" alt="${esc(a.title)}" width="800" height="450"></figure>

  ${toc ? `<nav class="toc"><h2>目次</h2><ol>${toc}</ol></nav>` : ""}

  <div class="prose">${bodyHTML}</div>

  <div class="card__tags" style="margin-top:28px;">${tags}</div>

  ${faqHTML ? `<section class="faq"><h2>よくある質問</h2>${faqHTML}</section>` : ""}

  <div class="author-box">
    <img src="${avatarImg({})}" alt="監修者">
    <div>
      <div class="role">監修 ／ 住まいのアドバイザー</div>
      <div class="name">住まいのノート編集部</div>
      <p class="bio">三島・沼津エリアの不動産・住宅事情に精通した編集部が、購入・建築・住み替えのリアルな情報をお届けします。※監修者情報はサンプルです。</p>
    </div>
  </div>

  <div class="share">
    <span>SHARE</span>
    <a href="https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}" target="_blank" rel="noopener" aria-label="Xでシェア">X</a>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener" aria-label="Facebookでシェア">f</a>
    <a href="https://social-plugins.line.me/lineit/share?url=${shareUrl}" target="_blank" rel="noopener" aria-label="LINEでシェア">L</a>
  </div>

  <div class="text-center" style="margin-top:34px;"><a class="btn btn--ghost btn--back" href="articles.html">記事一覧にもどる</a></div>

  ${relatedHTML}
</div></article>

<section class="cta">
  <div class="container">
    <h2 class="cta__title">住まいのこと、まずは気軽にご相談を</h2>
    <p class="cta__lead">三島・沼津エリアのプロが、あなたの「これから」に寄り添います。</p>
    <div class="cta__actions">
      <a class="btn btn--ghost" href="contact.html">無料で相談する</a>
      <a class="btn btn--lime" href="articles.html">ほかの記事を読む</a>
    </div>
  </div>
</section>`;

    document.title = `${a.title}｜三島・沼津の住まいのノート`;

    /* FAQ アコーディオン */
    $$(".faq__q", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq__item");
        const ans = item.querySelector(".faq__a");
        const open = item.classList.toggle("is-open");
        ans.style.maxHeight = open ? ans.scrollHeight + "px" : 0;
      });
    });

    /* 動的SEO + JSON-LD */
    updateMeta({
      title: document.title,
      desc: a.excerpt,
      url: location.origin + location.pathname + "?id=" + a.id,
      image: location.origin + "/assets/img/ogp.png",
      type: "article"
    });
    injectArticleJsonLd(a);
    injectBreadcrumbJsonLd([
      { name: "ホーム", url: location.origin + "/index.html" },
      { name: catName(a.category), url: location.origin + "/articles.html?category=" + a.category },
      { name: a.title, url: location.href }
    ]);
    if ((a.faq || []).length) injectFaqJsonLd(a.faq);
  }

  /* ---------- 動的メタ / OGP ---------- */
  function setMeta(sel, attr, val) {
    let el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement("meta");
      const m = sel.match(/\[(.+?)="(.+?)"\]/);
      if (m) el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, val);
  }
  function updateMeta({ title, desc, url, image, type }) {
    if (desc) setMeta('meta[name="description"]', "content", desc);
    let can = document.head.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
    if (url) can.href = url;
    if (title) setMeta('meta[property="og:title"]', "content", title);
    if (desc) setMeta('meta[property="og:description"]', "content", desc);
    if (url) setMeta('meta[property="og:url"]', "content", url);
    if (type) setMeta('meta[property="og:type"]', "content", type);
    if (image) setMeta('meta[property="og:image"]', "content", image);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    if (title) setMeta('meta[name="twitter:title"]', "content", title);
    if (desc) setMeta('meta[name="twitter:description"]', "content", desc);
  }
  function injectJsonLd(id, obj) {
    let s = document.getElementById(id);
    if (!s) { s = document.createElement("script"); s.type = "application/ld+json"; s.id = id; document.head.appendChild(s); }
    s.textContent = JSON.stringify(obj);
  }
  function injectArticleJsonLd(a) {
    injectJsonLd("ld-article", {
      "@context": "https://schema.org", "@type": "Article",
      headline: a.title, datePublished: a.date, dateModified: a.date,
      description: a.excerpt, articleSection: catName(a.category),
      author: { "@type": "Organization", name: "三島・沼津の住まいのノート 編集部" },
      publisher: { "@type": "Organization", name: "三島・沼津の住まいのノート" },
      mainEntityOfPage: location.href
    });
  }
  function injectBreadcrumbJsonLd(items) {
    injectJsonLd("ld-crumb", {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem", position: i + 1, name: it.name, item: it.url
      }))
    });
  }
  function injectFaqJsonLd(faq) {
    injectJsonLd("ld-faq", {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question", name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    });
  }

  /* ---------- 共通UI: ナビ開閉 / 現在地 / 検索 ---------- */
  function initHeader() {
    const toggle = $(".nav-toggle");
    const nav = $(".site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    /* 現在ページのナビをハイライト */
    const here = location.pathname.split("/").pop() || "index.html";
    $$(".gnav a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href === here || (here === "" && href === "index.html")) link.classList.add("is-current");
    });
    /* 年号 */
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }
  function initSearch() {
    $$("form[data-search]").forEach((f) => {
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = f.querySelector("input").value.trim();
        location.href = "articles.html" + (q ? "?q=" + encodeURIComponent(q) : "");
      });
    });
  }

  /* ---------- 初期化 ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initSearch();
    renderHomePickup();
    renderHomeLatest();
    renderHomeVoices();
    renderHomeStats();
    renderSidebar();
    renderList();
    renderArticle();
  });
})();
