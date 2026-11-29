(function () {
  "use strict";
  var RB = window.RB || { paintings: [], exhibitions: [], categories: [], labels: {}, contact: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var params = new URLSearchParams(location.search);
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* clean addresses: someone arriving on /obrazy.html or /index.html sees /obrazy or / instead */
  if (location.protocol !== "file:" && /\.html$/.test(location.pathname) && window.history && history.replaceState) {
    history.replaceState(null, "", location.pathname.replace(/index\.html$/, "").replace(/\.html$/, "") + location.search + location.hash);
  }

  var ICON = {
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8 11h6"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* ---------- helpers ---------- */
  function L(group, key) { return (RB.labels[group] || {})[key] || key || ""; }
  function sizeClass(p) { var a = p.w * p.h; return a < 2000 ? "maly" : a < 5000 ? "stredni" : "velky"; }
  function technique(p) { return L("technique", p.technique) + " " + (p.support || ""); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function byId(id) { for (var i = 0; i < RB.paintings.length; i++) if (RB.paintings[i].id === id) return i; return -1; }
  function setAccent(c) { if (c) document.documentElement.style.setProperty("--accent", c); }
  function statusHTML(p) { return '<span class="status" data-s="' + esc(p.status) + '">' + esc(L("status", p.status)) + "</span>"; }
  function d(s) { var a = s.split("-"); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function fmt(dt, withYear) { return dt.getDate() + ". " + (dt.getMonth() + 1) + "." + (withYear === false ? "" : " " + dt.getFullYear()); }
  function fmtRange(e) {
    var f = d(e.from);
    if (!e.to) return "od " + fmt(f);
    var t = d(e.to);
    if (f.getFullYear() === t.getFullYear() && f.getMonth() === t.getMonth()) return f.getDate() + ".–" + fmt(t);
    if (f.getFullYear() === t.getFullYear()) return fmt(f, false) + " – " + fmt(t);
    return fmt(f) + " – " + fmt(t);
  }
  function exState(e) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var f = d(e.from), t = e.to ? d(e.to) : null;
    if (today < f) return "upcoming";
    if (!t || today <= t) return "current";
    return "past";
  }

  /* ---------- nav ---------- */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    });
  }
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- smart header: slim bar that hides on scroll down, returns on scroll up ---------- */
  var header = $(".site-header");
  if (header) {
    var slot = document.createElement("div");
    slot.className = "header-slot";
    header.parentNode.insertBefore(slot, header);
    slot.appendChild(header);
    var measure = function () { if (!header.classList.contains("is-stuck")) slot.style.height = header.offsetHeight + "px"; };
    measure();
    window.addEventListener("resize", measure);
    var lastY = window.scrollY, ticking = false;
    var setStuck = function (on) {
      header.style.transition = "none"; /* switch states without a visible slide */
      header.classList.toggle("is-stuck", on);
      header.classList.toggle("is-hidden", on);
      void header.offsetHeight;
      header.style.transition = "";
      if (!on) measure();
    };
    var update = function () {
      ticking = false;
      var y = window.scrollY, stuck = header.classList.contains("is-stuck");
      if (!stuck && y > slot.offsetHeight) { setStuck(true); lastY = y; return; }
      if (stuck && y <= 2) { setStuck(false); lastY = y; return; }
      if (stuck && Math.abs(y - lastY) > 6) {
        var menuOpen = nav && nav.classList.contains("open");
        header.classList.toggle("is-hidden", y > lastY && !menuOpen);
        lastY = y;
      }
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    header.addEventListener("focusin", function () { header.classList.toggle("is-hidden", false); });
  }

  /* ---------- the stage: painting + dabs + zoom ---------- */
  function Stage(root, opts) {
    this.root = root; this.opts = opts || {};
    this.plate = $(".plate", root); this.img = $(".plate img", root);
    this.dabs = $(".dabs", root); this.label = $(".dab-label", root);
    this.unzoom = $(".unzoom", root);
    var self = this;
    if (this.unzoom) this.unzoom.addEventListener("click", function () { self.reset(true); });
    root.addEventListener("keydown", function (e) { if (e.key === "Escape") self.reset(true); });
  }
  Stage.prototype.render = function (p, animate) {
    var self = this;
    this.p = p;
    this.reset(false);
    var swap = function () {
      self.img.src = p.image;
      self.img.alt = p.alt || p.title;
      self.img.width = p.w * 20; self.img.height = p.h * 20;
      self.dabs.innerHTML = p.dabs.map(function (k, i) {
        return '<button type="button" class="dab" aria-pressed="false" data-i="' + i + '" aria-label="Detail: ' + esc(k.label) + '" style="--c:' + esc(k.c) +
          ';background-image:url(' + esc(p.image) + ');background-position:' + k.x + '% ' + k.y + '%"></button>';
      }).join("");
      $$(".dab", self.dabs).forEach(function (b) {
        b.addEventListener("click", function () { self.zoom(+b.getAttribute("data-i")); });
      });
      if (self.label) self.label.textContent = self.opts.hint || "";
      setAccent(p.accent);
      self.plate.classList.remove("swapping");
    };
    if (animate && !reduced) {
      this.plate.classList.add("swapping");
      var pre = new Image(); pre.src = p.image;
      var go = function () { setTimeout(swap, 180); };
      if (pre.complete) go(); else { pre.onload = go; pre.onerror = go; }
    } else swap();
  };
  Stage.prototype.zoom = function (i) {
    var k = this.p.dabs[i];
    var btns = $$(".dab", this.dabs);
    if (btns[i].getAttribute("aria-pressed") === "true") { this.reset(true); return; }
    btns.forEach(function (b, j) { b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
    this.img.style.transformOrigin = k.x + "% " + k.y + "%";
    this.plate.style.setProperty("--z", this.p.w * this.p.h < 2000 ? 2.6 : 3.2);
    this.plate.classList.add("zoomed");
    if (this.label) this.label.textContent = k.label + ": detail tahu štětce";
  };
  Stage.prototype.reset = function (focusBack) {
    var pressed = $('.dab[aria-pressed="true"]', this.dabs);
    $$(".dab", this.dabs).forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    this.plate.classList.remove("zoomed");
    if (this.label) this.label.textContent = this.opts.hint || "";
    if (focusBack && pressed) pressed.focus();
  };

  /* ---------- home ---------- */
  function home() {
    var hero = $("#hero");
    /* the hero shows only paintings marked `featured: true` in data.js (all of them if none are) */
    var feat = RB.paintings.filter(function (p) { return p.featured; });
    if (!feat.length) feat = RB.paintings;
    if (hero && feat.length) {
      var idx = 0;
      feat.forEach(function (p, i) { if (p.id === hero.getAttribute("data-start")) idx = i; });
      var stage = new Stage(hero, { hint: "Klepněte na barvu a podívejte se zblízka na tah štětce." });
      var count = $("#hero-count"), title = $("#hero-title"), meta = $("#hero-meta"), link = $("#hero-link"), live = $("#hero-live");
      var show = function (i, animate) {
        idx = (i + feat.length) % feat.length;
        var p = feat[idx];
        stage.render(p, animate);
        count.innerHTML = "<b>" + pad(idx + 1) + "</b> / " + pad(feat.length) + " · " + esc(p.title) + " · " + esc(p.size);
        title.textContent = p.title;
        meta.innerHTML = esc(technique(p)) + ", " + esc(p.size) + " · " + statusHTML(p);
        link.href = "obraz?id=" + encodeURIComponent(p.id);
        if (live && animate) live.textContent = "Obraz " + (idx + 1) + " z " + feat.length + ": " + p.title;
      };
      if (feat.length < 2) $(".steppers", hero).hidden = true;
      $("#hero-prev").addEventListener("click", function () { show(idx - 1, true); });
      $("#hero-next").addEventListener("click", function () { show(idx + 1, true); });
      show(idx, false);
    }
  }

  /* ---------- exhibitions ---------- */
  function stratum(e) {
    var s = exState(e);
    var tag = s === "upcoming" ? "Připravujeme" : s === "current" ? "Právě probíhá" : "Proběhlo";
    return '<li class="stratum is-' + s + '"><p class="when num">' + esc(fmtRange(e)) + "</p>" +
      '<div class="where"><h3>' + esc(e.venue) + "</h3>" + (e.address ? '<p class="ex-place">' + esc(e.address) + "</p>" : e.city ? '<p class="ex-place">' + esc(e.city) + "</p>" : "") +
        (e.note ? '<p class="ex-note">' + esc(e.note) + "</p>" : "") +
        (e.hours ? '<div class="ex-hours"><p class="ex-lab">Otevírací doba</p><dl>' + e.hours.map(function (h) { var i = h.indexOf(" "); return "<div><dt>" + esc(h.slice(0, i)) + '</dt><dd class="num">' + esc(h.slice(i + 1)) + "</dd></div>"; }).join("") + "</dl></div>" : "") +
        (e.leaflet ? '<p><a class="more" href="' + encodeURI(e.leaflet) + '" target="_blank" rel="noopener">Stáhnout leták (PDF)</a></p>' : "") + "</div>" +
      '<p class="tag">' + tag + "</p></li>";
  }
  function exhibitionsInto(el, onlyFuture) {
    if (!el) return;
    var all = RB.exhibitions.slice().sort(function (a, b) { return d(a.from) - d(b.from); });
    var future = all.filter(function (e) { return exState(e) !== "past"; });
    var past = all.filter(function (e) { return exState(e) === "past"; }).reverse();
    var html = (onlyFuture ? "" : '<h2 class="strata-sub" style="margin-top:0">Připravované výstavy</h2>') + '<ul class="strata">' + (future.length ? future.map(stratum).join("") : '<li class="empty-note">Další výstavy brzy oznámím.</li>') + "</ul>";
    if (!onlyFuture) {
      html += '<h2 class="strata-sub">Proběhlé výstavy</h2><ul class="strata">' +
        (past.length ? past.map(stratum).join("") : '<li class="empty-note">Zatím žádné. První výstavy jsou naplánovány na rok 2027.</li>') + "</ul>";
    }
    el.innerHTML = html;
  }

  /* ---------- gallery ---------- */
  function gallery() {
    var wall = $("#wall"), filtersEl = $("#filters");
    if (!wall) return;
    var groups = [
      { key: "stav", label: "Dostupnost", get: function (p) { return p.status; }, opts: Object.keys(RB.labels.status), lab: function (k) { return L("status", k); } },
      { key: "technika", label: "Technika", get: function (p) { return p.technique; }, opts: Object.keys(RB.labels.technique), lab: function (k) { return L("technique", k); } },
      { key: "velikost", label: "Velikost", get: sizeClass, opts: ["maly", "stredni", "velky"], lab: function (k) { return L("size", k); } },
      { key: "namet", label: "Námět", get: function (p) { return p.subject; }, opts: Object.keys(RB.labels.subject), lab: function (k) { return L("subject", k); } }
    ];
    if (RB.paintings.some(function (p) { return p.category; })) {
      groups.push({ key: "kategorie", label: "Cenová kategorie", get: function (p) { return p.category || ""; }, opts: RB.categories.map(function (c) { return c.id; }), lab: function (k) { return "Kategorie " + k; } });
    }
    var state = {};
    groups.forEach(function (g) { state[g.key] = (params.get(g.key) || "").split(",").filter(Boolean); });
    /* filters are always open on wider screens; on phones they fold away unless a filter is active */
    var panel = $("#filter-panel");
    if (panel && (window.matchMedia("(min-width: 601px)").matches || location.search.length > 1)) panel.open = true;

    filtersEl.innerHTML = groups.map(function (g) {
      return '<fieldset class="filter-group"><legend>' + esc(g.label) + '</legend><div class="chips">' +
        g.opts.map(function (o) {
          var n = RB.paintings.filter(function (p) { return g.get(p) === o; }).length;
          return '<button type="button" class="chip" data-g="' + g.key + '" data-o="' + esc(o) + '" aria-pressed="false"' + (n ? "" : " disabled") + ">" +
            esc(g.lab(o)) + ' <span class="c num">' + n + "</span></button>";
        }).join("") + "</div></fieldset>";
    }).join("");

    wall.innerHTML = RB.paintings.map(function (p) {
      return '<li class="work" data-id="' + esc(p.id) + '" style="--w:' + p.w + ";--h:" + p.h + '"><a href="obraz?id=' + encodeURIComponent(p.id) + '">' +
        '<div class="frame"><img src="' + esc(p.thumb) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy" width="' + p.w * 10 + '" height="' + p.h * 10 + '"></div>' +
        '<div class="cap"><span class="t">' + esc(p.title) + '</span><span class="m">' + esc(p.size) + " · " + esc(L("technique", p.technique)) + "</span>" +
        statusHTML(p) + "</div></a></li>";
    }).join("");

    var countEl = $("#result-count"), emptyEl = $("#empty"), resetBtns = $$("[data-reset]");
    var apply = function () {
      var shown = 0;
      RB.paintings.forEach(function (p) {
        var ok = groups.every(function (g) { var s = state[g.key]; return !s.length || s.indexOf(g.get(p)) > -1; });
        $('.work[data-id="' + p.id + '"]', wall).hidden = !ok;
        if (ok) shown++;
      });
      $$(".chip", filtersEl).forEach(function (c) {
        c.setAttribute("aria-pressed", state[c.getAttribute("data-g")].indexOf(c.getAttribute("data-o")) > -1 ? "true" : "false");
      });
      var any = groups.some(function (g) { return state[g.key].length; });
      countEl.textContent = shown === 1 ? "1 obraz" : shown >= 2 && shown <= 4 ? shown + " obrazy" : shown + " obrazů";
      emptyEl.hidden = shown > 0;
      resetBtns.forEach(function (b) { b.hidden = !any; });
      var nActive = groups.reduce(function (n, g) { return n + state[g.key].length; }, 0), fpc = $("#fp-count");
      if (fpc) fpc.textContent = nActive ? "(" + nActive + ")" : "";
      var q = new URLSearchParams();
      groups.forEach(function (g) { if (state[g.key].length) q.set(g.key, state[g.key].join(",")); });
      var qs = q.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    };
    filtersEl.addEventListener("click", function (e) {
      var c = e.target.closest(".chip"); if (!c || c.disabled) return;
      var g = c.getAttribute("data-g"), o = c.getAttribute("data-o"), arr = state[g], at = arr.indexOf(o);
      if (at > -1) arr.splice(at, 1); else arr.push(o);
      apply();
    });
    resetBtns.forEach(function (b) { b.addEventListener("click", function () { groups.forEach(function (g) { state[g.key] = []; }); apply(); }); });
    apply();
  }

  /* ---------- detail ---------- */
  function detail() {
    var root = $("#detail"); if (!root) return;
    var i = byId(params.get("id") || "");
    if (i < 0) {
      root.innerHTML = '<div class="empty"><h1 class="page-title">Obraz jsme nenašli</h1><p>Odkaz je možná neúplný, nebo byl obraz z nabídky odebrán.</p><a class="btn" href="obrazy">Zpět na všechny obrazy</a></div>';
      return;
    }
    var p = RB.paintings[i], n = RB.paintings.length;
    document.title = p.title + " · Radka Biela Art";
    var cat = p.category ? '<a href="cenik#kategorie-' + esc(p.category) + '">Kategorie ' + esc(p.category) + "</a>" : 'Bude upřesněna · <a href="cenik">Ceník</a>';
    var action;
    if (p.status === "prodano") action = '<p class="detail-note">Tento obraz už má nového majitele. Rádi byste podobný? Napište mi, domluvíme obraz na zakázku.</p><div class="hero-actions"><a class="btn" href="kontakt?typ=zakazka&obraz=' + encodeURIComponent(p.id) + '#formular">Poptat podobný obraz</a></div>';
    else if (p.status === "rezervovano") action = '<p class="detail-note">Obraz je momentálně rezervován. Můžete se zapsat jako náhradník.</p><div class="hero-actions"><a class="btn" href="kontakt?typ=dotaz&obraz=' + encodeURIComponent(p.id) + '#formular">Napsat dotaz</a></div>';
    else if (p.status === "rozpracovano") action = '<p class="detail-note">Na tomto obraze právě pracuji. Zájem si můžete zarezervovat předem.</p><div class="hero-actions"><a class="btn" href="kontakt?typ=rezervace&obraz=' + encodeURIComponent(p.id) + '#formular">Rezervovat předem</a></div>';
    else action = '<p class="detail-note">Prodej obrazů zahájím pravděpodobně v roce 2027. Už teď si ale tento obraz můžete nezávazně rezervovat.</p><div class="hero-actions"><a class="btn" href="kontakt?typ=rezervace&obraz=' + encodeURIComponent(p.id) + '#formular">Rezervovat obraz ' + ICON.right + '</a><a class="more" href="spoluprace">Jak to probíhá</a></div>';

    var prevP = RB.paintings[(i - 1 + n) % n], nextP = RB.paintings[(i + 1) % n];
    root.innerHTML =
      '<div class="detail"><div class="stage" id="detail-stage"><div class="stage-box"><div class="plate"><img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '">' +
      '<button type="button" class="unzoom">' + ICON.out + ' Celý obraz</button></div></div>' +
      '<p class="stage-meta"><span class="count num"><b>' + pad(i + 1) + "</b> / " + pad(n) + '</span><a href="obrazy">Všechny obrazy</a></p></div>' +
      '<div class="detail-copy"><h1>' + esc(p.title) + "</h1>" +
      '<div class="dabs" aria-label="Detaily malby"></div><p class="dab-label" aria-live="polite"></p>' +
      '<dl class="facts">' +
      "<div><dt>Technika</dt><dd>" + esc(technique(p)) + "</dd></div>" +
      '<div><dt>Rozměr</dt><dd class="num">' + esc(p.size) + "</dd></div>" +
      '<div><dt>Rok</dt><dd class="num">' + esc(p.year) + "</dd></div>" +
      "<div><dt>Námět</dt><dd>" + esc(L("subject", p.subject)) + "</dd></div>" +
      "<div><dt>Dostupnost</dt><dd>" + statusHTML(p) + "</dd></div>" +
      "<div><dt>Cenová kategorie</dt><dd>" + cat + "</dd></div></dl>" + action + '<p class="page-note">Barvy na fotografii se mohou od skutečnosti mírně lišit.</p>' + "</div></div>" +
      '<nav class="pager" aria-label="Další obrazy"><a href="obraz?id=' + encodeURIComponent(prevP.id) + '"><span>Předchozí</span><b>' + esc(prevP.title) + "</b></a>" +
      '<a href="obraz?id=' + encodeURIComponent(nextP.id) + '"><span>Další</span><b>' + esc(nextP.title) + "</b></a></nav>";
    var st = new Stage($("#detail-stage").parentNode, { hint: "Klepněte na barvu a podívejte se zblízka na tah štětce." });
    st.render(p, false);
    viewer(p, st);
  }

  /* ---------- full view: the whole painting as large as the screen allows ---------- */
  function viewer(p, st) {
    if (typeof HTMLDialogElement !== "function") return; /* very old browsers keep the normal page */
    /* the button lives in the line under the painting, so nothing covers the canvas or the signature */
    $(".stage-meta .count", st.root).insertAdjacentHTML("afterend", '<button type="button" class="zoom-btn">' + ICON.expand + " Zvětšit</button>");
    var dlg = document.createElement("dialog");
    dlg.className = "lb";
    dlg.setAttribute("aria-label", p.title + ", celý obraz");
    dlg.innerHTML = '<button type="button" class="lb-close">' + ICON.close + ' Zavřít</button>' +
      '<figure><img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '"></figure>' +
      '<p class="lb-cap"><b>' + esc(p.title) + "</b><span>" + esc(technique(p)) + ", " + esc(p.size) + "</span></p>";
    document.body.appendChild(dlg);
    var open = function () { document.documentElement.classList.add("lb-open"); dlg.showModal(); };
    $(".zoom-btn", st.root).addEventListener("click", open);
    /* clicking the painting opens the full view too, unless a brushstroke detail is zoomed in */
    st.img.addEventListener("click", function () { if (!st.plate.classList.contains("zoomed")) open(); });
    $(".lb-close", dlg).addEventListener("click", function () { dlg.close(); });
    /* a click anywhere except on the painting itself closes it */
    dlg.addEventListener("click", function (e) { if (e.target.tagName !== "IMG") dlg.close(); });
    dlg.addEventListener("close", function () { document.documentElement.classList.remove("lb-open"); });
  }

  /* ---------- price list ---------- */
  function pricing() {
    var el = $("#cats"); if (!el) return;
    el.innerHTML = RB.categories.map(function (c) {
      var works = RB.paintings.filter(function (p) { return p.category === c.id; });
      return '<li class="cat" id="kategorie-' + esc(c.id) + '"><span class="letter">' + esc(c.id) + "</span>" +
        (c.price ? '<span class="price num">' + esc(c.price) + "</span>" : '<span class="price tbd">Cena bude doplněna</span>') +
        '<div class="works">' + (works.length
          ? works.map(function (p) { return '<a href="obraz?id=' + encodeURIComponent(p.id) + '" title="' + esc(p.title) + '"><img src="' + esc(p.thumb) + '" alt="' + esc(p.title) + '" loading="lazy"></a>'; }).join("") +
            '<a class="more" href="obrazy?kategorie=' + esc(c.id) + '">Zobrazit v galerii</a>'
          : "") + "</div></li>";
    }).join("");
    /* until paintings are sorted into categories, say so once instead of under every row */
    if (!RB.paintings.some(function (p) { return p.category; })) el.insertAdjacentHTML("afterend", '<p class="cats-note">Obrazy do kategorií právě zařazuji.</p>');
  }

  /* ---------- form ---------- */
  function form() {
    var f = $("#inquiry"); if (!f) return;
    var sel = $("#f-obraz", f), typ = $("#f-typ", f);
    RB.paintings.forEach(function (p) {
      var o = document.createElement("option"); o.value = p.id;
      o.textContent = p.title + " (" + p.size + ")" + (p.status !== "k-rezervaci" ? " · " + L("status", p.status) : "");
      sel.appendChild(o);
    });
    if (params.get("obraz") && byId(params.get("obraz")) > -1) sel.value = params.get("obraz");
    if (params.get("typ") && $('option[value="' + params.get("typ") + '"]', typ)) typ.value = params.get("typ");
    if (sel.value) { var pp = RB.paintings[byId(sel.value)]; if (pp) setAccent(pp.accent); }

    var status = $("#form-status"), btn = $("button[type=submit]", f);
    var msgs = {
      jmeno: "Napište prosím své jméno.",
      email: "Napište prosím e-mail, na který Vám mohu odpovědět (např. jana@seznam.cz).",
      zprava: "Napište prosím pár slov o tom, co Vás zajímá.",
      souhlas: "Bez souhlasu se zpracováním údajů Vám nemohu odpovědět."
    };
    var check = function (input) {
      var field = input.closest(".field") || input.closest(".check");
      var ok = input.checkValidity();
      if (field) field.classList.toggle("invalid", !ok);
      var errEl = $("#err-" + input.name);
      if (errEl) errEl.textContent = ok ? "" : (msgs[input.name] || "Zkontrolujte prosím toto pole.");
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      return ok;
    };
    $$("input[required], textarea[required]", f).forEach(function (i) {
      i.addEventListener("blur", function () { if (i.value || i.type === "checkbox") check(i); });
      i.addEventListener("input", function () { if (i.getAttribute("aria-invalid") === "true") check(i); });
      i.addEventListener("change", function () { if (i.type === "checkbox") check(i); });
    });

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = ""; status.classList.remove("is-error");
      var bad = $$("input[required], textarea[required]", f).filter(function (i) { return !check(i); });
      if (bad.length) { bad[0].focus(); return; }
      if ($("#f-web", f).value) return; // bot
      var data = new FormData(f);
      var pName = sel.value ? sel.options[sel.selectedIndex].textContent : "bez konkrétního obrazu";
      data.set("obraz", pName);
      data.set("_subject", typ.options[typ.selectedIndex].textContent + ": " + pName);

      if (!RB.formspreeId) {
        var body = "Typ: " + typ.options[typ.selectedIndex].textContent + "\nObraz: " + pName +
          "\nJméno: " + data.get("jmeno") + "\nE-mail: " + data.get("email") + (data.get("telefon") ? "\nTelefon: " + data.get("telefon") : "") +
          "\n\n" + data.get("zprava");
        location.href = "mailto:" + RB.contact.email + "?subject=" + encodeURIComponent(data.get("_subject")) + "&body=" + encodeURIComponent(body);
        status.textContent = "Otevírám Váš e-mailový program s připravenou zprávou. Pokud se neotevřel, napište mi prosím přímo na " + RB.contact.email + ".";
        return;
      }
      btn.disabled = true; var label = btn.innerHTML; btn.textContent = "Odesílám…";
      fetch("https://formspree.io/f/" + RB.formspreeId, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          f.hidden = true;
          var done = $("#form-done"); done.hidden = false; done.focus();
        })
        .catch(function () {
          status.classList.add("is-error");
          status.innerHTML = "Zprávu se nepodařilo odeslat, nejspíš kvůli připojení. Zkuste to prosím znovu, nebo mi napište přímo na <a href=\"mailto:" + esc(RB.contact.email) + "\">" + esc(RB.contact.email) + "</a>.";
          btn.disabled = false; btn.innerHTML = label;
        });
    });
  }

  var page = document.body.getAttribute("data-page");
  if (page === "home") home();
  if (page === "gallery") gallery();
  if (page === "detail") detail();
  if (page === "pricing") pricing();
  if (page === "exhibitions") exhibitionsInto($("#strata"), false);
  if (page === "contact") form();
})();
