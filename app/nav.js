// EngRev site navigation: a sidebar of branches → topics (chapters) → sub-pages, and grouped chapter tabs.
// Desktop (≥1100px): the sidebar sits on the left and can be hidden. Phones and small windows: it opens as a drawer.
(function () {
  const $ = s => document.querySelector(s), V = window.OCVault;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "oc-nav";
  const st = Object.assign({ hidden: false, open: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } })());
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  let CH = null, FIELDS = null, loading = null;

  // the chapter sub-pages, grouped the way you study: learn it, practise it, test it
  const GROUPS = [
    { k: "learn", label: "Learn", icon: "📖", pages: [["Simple Notes", "Simple Notes"], ["Source Notes", "Textbook"], ["Definitions", "Definitions"], ["Equations", "Equations"], ["Derivations", "Derivations"]] },
    { k: "practise", label: "Practise", icon: "🎯", pages: [["Flashcards", "Flashcards"], ["Practice Questions", "Questions"], ["Trainers", "Trainers"]] },
    { k: "test", label: "Test", icon: "📝", pages: [["Exam Paper", "Exam Paper"], ["Mark Scheme", "Mark Scheme"], ["Stats", "Stats"]] },
  ];
  const TABLAB = { Source: ["Source Notes", "Textbook"], Simple: ["Simple Notes", "Simple Notes"], Trainers: ["Trainers", "Trainers"], Derivs: ["Derivations", "Derivations"],
    Flashcards: ["Flashcards", "Flashcards"], Questions: ["Practice Questions", "Questions"], Paper: ["Exam Paper", "Exam Paper"], Defs: ["Definitions", "Definitions"], Eqns: ["Equations", "Equations"] };
  const TI = (k, w) => window.OCG && OCG.TAB[k] ? `<svg class="oc-ti" width="${w || 16}" height="${w || 16}" aria-hidden="true"><use href="#${OCG.TAB[k]}"/></svg>` : "";
  const groupOf = page => (GROUPS.find(g => g.pages.some(p => p[0] === page)) || GROUPS[0]);

  const load = () => loading || (loading = (async () => {
    try { CH = JSON.parse(await V.read("_Data/chapters.json")); } catch (e) { CH = {}; }
    try { FIELDS = JSON.parse(await V.read("_Data/fields.json")); } catch (e) { FIELDS = []; }
    if (!Object.keys(CH || {}).length) loading = null; // vault not ready yet: try again on the next paint
    if (!FIELDS.length) { const seen = {}; for (const n in CH) { const f = CH[n].field; if (!seen[f]) { seen[f] = 1; FIELDS.push({ k: f, name: f, icon: "•" }); } } }
  })());

  const curInfo = () => {
    const p = window.OC && OC.current || "";
    const m = p.match(/^01 Chapters\/(\d+) [^/]+\/\d+ (.+)\.md$/);
    if (!m) return { n: null, page: null, path: p };
    return { n: Number(m[1]), page: m[2], path: p };
  };
  const chLink = (n, page) => { const c = CH[n]; if (!c) return "#/Chapters"; return "#/" + encodeURI(`${c.folder}/${String(n).padStart(2, "0")} ${page}`); };
  const has = (n, page) => V.set.has(`${CH[n].folder}/${String(n).padStart(2, "0")} ${page}.md`);

  const SECTIONS = [["00 Home", "Home", "⌂"], ["Chapters", "All topics", "📚"], ["Trainers", "Trainers", "🎯"], ["Look Up", "Look Up", "🔎"], ["Exam Prep", "Exams", "📝"], ["Explore", "Labs and 3D", "🧪"], ["Progress", "Progress", "🏆"]];

  const paintSide = () => {
    let side = $("#oc-side");
    if (!side) {
      side = document.createElement("aside"); side.id = "oc-side"; side.setAttribute("aria-label", "Topics");
      document.body.prepend(side);
      const scrim = document.createElement("div"); scrim.id = "oc-side-scrim"; scrim.onclick = () => close(); document.body.prepend(scrim);
      side.addEventListener("click", e => {
        const t = e.target.closest("[data-f]");
        if (t) { e.preventDefault(); const f = t.dataset.f; st.open[f] = !st.open[f]; keep(); paintSide(); return; }
        if (e.target.closest("[data-hide]")) { e.preventDefault(); if (!docked()) { close(); return; } st.hidden = true; keep(); apply(); return; }
        if (e.target.closest("a[href^='#/']") && !docked()) close();
      });
      side.addEventListener("input", e => { if (e.target.id === "oc-side-q") filter(e.target.value); });
    }
    const cur = curInfo(), curF = cur.n && CH[cur.n] ? CH[cur.n].field : null;
    const here = decodeURI((location.hash || "").slice(2));
    let h = `<div class="oc-side-top"><b class="oc-side-logo">Topics</b><button class="oc-side-x" data-hide title="Hide the sidebar" aria-label="Hide the sidebar">«</button></div>`;
    h += `<input id="oc-side-q" type="search" placeholder="Filter topics…" autocomplete="off">`;
    h += `<div class="oc-side-h">Branches</div>`;
    for (const f of FIELDS) {
      const ns = Object.keys(CH).map(Number).filter(n => CH[n].field === f.k).sort((a, b) => a - b);
      if (!ns.length) continue;
      const open = st.open[f.k] != null ? st.open[f.k] : f.k === curF;
      h += `<div class="oc-side-f${open ? " is-open" : ""}${f.k === curF ? " is-cur" : ""}" data-fk="${esc(f.k)}"><a href="#" data-f="${esc(f.k)}" class="oc-side-fh">${window.OCG ? OCG.br(f.k, 15, "oc-gi-s") : `<i>${f.icon || "•"}</i>`}<span>${esc(f.name)}</span><small>${ns.length}</small><b>›</b></a><div class="oc-side-chs">`;
      for (const n of ns) {
        const on = n === cur.n;
        h += `<a class="oc-side-ch${on ? " is-on" : ""}" href="${chLink(n, has(n, "Simple Notes") ? "Simple Notes" : "Source Notes")}" data-t="${esc((CH[n].title || "").toLowerCase())}"><em>${n}</em>${esc(CH[n].title)}</a>`;
        if (on) {
          h += `<div class="oc-side-sub">`;
          const links = tabLinks();
          for (const g of GROUPS) {
            const items = g.pages.filter(([pg]) => links[pg]);
            if (!items.length) continue;
            h += `<div class="oc-side-g">${TI(g.k, 13)} ${g.label}</div>` + items.map(([pg, lab]) => `<a href="${links[pg]}" class="${cur.page === pg ? "is-on" : ""}">${TI(pg, 15)}${esc(lab)}</a>`).join("");
          }
          h += `</div>`;
        }
      }
      h += `</div></div>`;
    }
    side.innerHTML = h;
    const on = side.querySelector(".oc-side-ch.is-on");
    if (on) { const r = on.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) on.scrollIntoView({ block: "center" }); }
  };
  const filter = q => {
    q = q.trim().toLowerCase();
    for (const f of document.querySelectorAll("#oc-side .oc-side-f")) {
      let any = false;
      for (const a of f.querySelectorAll(".oc-side-ch")) { const hit = !q || a.dataset.t.includes(q) || a.querySelector("em").textContent === q; a.style.display = hit ? "" : "none"; any = any || hit; }
      f.style.display = any ? "" : "none";
      f.classList.toggle("is-open", !!q && any || (!q && (st.open[f.dataset.fk] != null ? st.open[f.dataset.fk] : f.classList.contains("is-cur"))));
    }
  };

  // page → link, from the chapter's own tabs (they know where each page lives), else the chapter folder
  let linkCache = { k: null, v: null };
  const tabLinks = () => {
    const cur = curInfo(); if (!cur.n || !CH[cur.n]) return {};
    if (linkCache.k === cur.path && linkCache.v) return linkCache.v;
    const out = {};
    for (const g of GROUPS) for (const [pg] of g.pages) if (has(cur.n, pg)) out[pg] = chLink(cur.n, pg);
    const p = document.querySelector('#oc-page .callout[data-callout="tabs"] .callout-content p');
    if (p) for (const a of p.querySelectorAll("a")) { const t = TABLAB[a.textContent.trim()]; if (t && a.getAttribute("href")) out[t[0]] = a.getAttribute("href"); }
    if (p && !p.dataset.grouped) linkCache = { k: cur.path, v: out };
    return out;
  };

  // the chapter tabs: Learn / Practise / Test, then that group's pages
  const paintTabs = () => {
    const p = document.querySelector('#oc-page .callout[data-callout="tabs"] .callout-content p');
    if (!p || p.dataset.grouped) return;
    const cur = curInfo(); if (!cur.n || !CH[cur.n]) return;
    const links = tabLinks();
    p.dataset.grouped = 1;
    const g = groupOf(cur.page);
    const prev = [...p.querySelectorAll("a")].find(a => /◀/.test(a.textContent)), next = [...p.querySelectorAll("a")].find(a => /▶/.test(a.textContent));
    let h = `<span class="oc-tg">` + GROUPS.map(G => {
      const first = G.pages.find(([pg]) => links[pg]);
      return first ? `<a href="${links[first[0]]}" class="oc-tg-b${G === g ? " is-on" : ""}">${TI(G.k, 17)}${G.label}</a>` : "";
    }).join("") + `</span><span class="oc-ts">` + g.pages.filter(([pg]) => links[pg]).map(([pg, lab]) =>
      pg === cur.page ? `<strong>${TI(pg)}${esc(lab)}</strong>` : `<a href="${links[pg]}">${TI(pg)}${esc(lab)}</a>`).join("") + `</span>`;
    h += `<span class="oc-tn">` + (prev ? `<a href="${prev.getAttribute("href")}" title="Previous topic">◀ ${cur.n - 1}</a>` : "") + (next ? `<a href="${next.getAttribute("href")}" title="Next topic">${cur.n + 1} ▶</a>` : "") + `</span>`;
    p.innerHTML = h;
    p.closest(".callout").classList.add("oc-tabs2");
  };

  const wide = () => matchMedia("(min-width: 1180px)").matches;
  const apply = () => {
    const b = document.body;
    const ch = !!curInfo().n;
    b.classList.toggle("oc-side-on", wide() && ch && !st.hidden);
    b.classList.toggle("oc-side-off", !(wide() && ch && !st.hidden));
    b.classList.add("oc-zen");
  };
  const docked = () => wide() && !!curInfo().n;
  const open = () => { if (docked()) { st.hidden = false; keep(); apply(); } else document.body.classList.add("oc-side-drawer"); };
  const close = () => document.body.classList.remove("oc-side-drawer");
  const toggle = () => { if (docked()) { st.hidden = !st.hidden; keep(); apply(); } else document.body.classList.toggle("oc-side-drawer"); };

  const menuBtn = () => {
    const site = document.querySelector('#oc-page .callout[data-callout="site"] .callout-content p');
    if (site && !site.querySelector(".oc-menubtn")) {
      const b = document.createElement("a"); b.className = "oc-iconbtn oc-menubtn"; b.href = "#"; b.title = "Topics"; b.setAttribute("aria-label", "Topics");
      b.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
      b.onclick = e => { e.preventDefault(); e.stopPropagation(); toggle(); };
      site.prepend(b);
    }
  };


  // ---------- StudyZen shell: icon rail, top bar, theme, phone tab bar
  const I = (id, w) => `<svg width="${w || 22}" height="${w || 22}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const RAIL = [["00 Home", "Home", "n-home"], ["Chapters", "Learn", "n-learn"], ["Trainers", "Practise", "n-prac"], ["Look Up", "Look Up", "n-look"], ["3D Models", "3D", "n-3d"], ["Explore", "Explore", "n-explore"], ["Exam Prep", "Exams", "n-exams"], ["Progress", "Progress", "n-prog"]];
  const SITE2RAIL = { "⚙ EngRev": "00 Home", "Chapters": "Chapters", "Trainers": "Trainers", "Look Up": "Look Up", "3D": "3D Models", "Explore": "Explore", "Exams": "Exam Prep", "Progress": "Progress" };
  const activeSec = () => {
    const site = document.querySelector('#oc-page .callout[data-callout="site"] .callout-content p strong a');
    if (site) return SITE2RAIL[site.textContent.trim()] || null;
    if (curInfo().n) return "Chapters";
    return null;
  };
  const isDark = () => document.body.classList.contains("theme-dark");
  const setTheme = d => {
    const b = document.body; b.classList.toggle("theme-dark", d); b.classList.toggle("theme-light", !d);
    try { localStorage.setItem("oc-theme", d ? "dark" : "light"); } catch (e) {}
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? "#0f0d1f" : "#ece9fb";
    for (const u of document.querySelectorAll(".oc-theme use")) u.setAttribute("href", d ? "#i-sun" : "#i-moon");
  };
  const paintRail = () => {
    let r = $("#oc-rail");
    if (!r) {
      r = document.createElement("aside"); r.id = "oc-rail"; r.setAttribute("aria-label", "Sections");
      r.innerHTML = `<a class="oc-rail-logo" href="#/00 Home" title="EngRev">${I("e-gear", 30)}</a>` +
        RAIL.map(([p, l, i]) => `<a class="oc-rail-a" data-p="${esc(p)}" href="#/${encodeURI(p)}">${I(i)}<span>${l}</span></a>`).join("") +
        `<a class="oc-rail-a oc-rail-ch" href="#" data-topics>${I("n-chap")}<span>Chapter</span></a><div class="oc-rail-sp"></div>` +
        `<a class="oc-rail-a" data-p="!settings" href="#!settings">${I("n-set")}<span>Settings</span></a>`;
      r.addEventListener("click", e => { if (e.target.closest("[data-topics]")) { e.preventDefault(); toggle(); } });
      document.body.prepend(r);
    }
    const sec = location.hash === "#!settings" ? "!settings" : activeSec();
    for (const a of r.querySelectorAll(".oc-rail-a[data-p]")) a.classList.toggle("is-on", a.dataset.p === sec);
    r.querySelector(".oc-rail-ch").classList.toggle("is-on", !!curInfo().n);
  };
  const name = () => { try { return (localStorage.getItem("oc-share-name") || "").trim(); } catch (e) { return ""; } };
  const dueCount = () => { try { return (window.OCDue && OCDue()) || 0; } catch (e) { return 0; } };
  // branch switcher: a dropdown of every branch of engineering (like OrgChem's field switcher)
  const curField = () => { const c = curInfo(); if (c.n && CH[c.n]) return CH[c.n].field; try { return localStorage.getItem("oc-field") || "all"; } catch (e) { return "all"; } };
  const setField = k => { try { localStorage.setItem("oc-field", k); } catch (e) {} window.dispatchEvent(new CustomEvent("oc-field", { detail: k })); paintFS(); };
  const fCount = k => Object.keys(CH || {}).filter(n => CH[n].field === k).length;
  const BRI = (k, w) => window.OCG ? (k === "all" ? `<span class="oc-gi oc-gi-s" style="background:${OCG.grad(0)}">${I("i-grid", w || 15)}</span>` : OCG.br(k, w || 15, "oc-gi-s")) : "";
  const paintFS = () => {
    for (const box of document.querySelectorAll(".oc-fs")) {
      const k = curField(), f = (FIELDS || []).find(x => x.k === k);
      box.querySelector(".oc-fs-b").innerHTML = `${BRI(k)}<span>${esc(f ? f.name : "All branches")}</span>${I("i-down", 14)}`;
      box.querySelector(".oc-fs-menu").innerHTML = `<small>Switch branch</small>` + [{ k: "all", name: "All branches" }].concat(FIELDS || []).map(x =>
        `<a href="#/Chapters" data-fk="${esc(x.k)}" class="${x.k === k ? "is-on" : ""}">${BRI(x.k, 17)}<span><b>${esc(x.name)}</b><small>${x.k === "all" ? Object.keys(CH || {}).length : fCount(x.k)} topics</small></span></a>`).join("");
    }
  };
  document.addEventListener("click", e => {
    const b = e.target.closest(".oc-fs-b"), a = e.target.closest(".oc-fs-menu a[data-fk]");
    if (a) { setField(a.dataset.fk); a.closest(".oc-fs").classList.remove("is-open"); return; }
    if (b) { e.preventDefault(); b.closest(".oc-fs").classList.toggle("is-open"); return; }
    for (const x of document.querySelectorAll(".oc-fs.is-open")) if (!x.contains(e.target)) x.classList.remove("is-open");
  });
  const paintTop = () => {
    const host = $("#oc-page .markdown-preview-sizer") || $("#oc-page");
    if (!host || host.querySelector(":scope > #oc-top")) return;
    const t = document.createElement("div"); t.id = "oc-top";
    const n = name();
    t.innerHTML = `<a class="oc-top-brand internal-link" data-href="00 Home" href="#/00 Home" aria-label="EngRev home"><i>⚙</i><b>EngRev</b></a>` +
      `<a class="oc-top-menu" href="#" data-topics aria-label="Topics">${I("n-more", 22)}</a>` +
      `<a class="oc-top-search internal-link" data-href="Search" href="#/Search">${I("i-search", 18)}<span>Search chapters, equations, terms…</span><kbd>Ctrl K</kbd></a>` +
      `<div class="oc-fs"><button class="oc-fs-b" aria-haspopup="true" title="Switch branch"></button><div class="oc-fs-menu" role="menu"></div></div><div class="oc-top-grow"></div>` +
      `<button class="oc-top-btn oc-theme" title="Light or dark" aria-label="Switch light or dark">${I(isDark() ? "i-sun" : "i-moon", 20)}</button>` +
      `<a class="oc-top-btn oc-bell internal-link" data-href="Spaced Review" href="#/Spaced Review" title="Due for review" aria-label="Due for review">${I("i-bell", 20)}<i class="oc-bell-dot"></i></a>` +
      `<a class="oc-top-av" href="#!settings" title="Settings, sync and your name" aria-label="Settings">${esc((n || "E")[0].toUpperCase())}<i class="oc-syncdot"></i></a>`;
    t.querySelector(".oc-theme").onclick = () => setTheme(!isDark());
    t.querySelector("[data-topics]").onclick = e => { e.preventDefault(); toggle(); };
    host.prepend(t); paintFS();
    window.OCSync && window.OCSync.paintDot && window.OCSync.paintDot();
  };

  const paintBar = () => {
    let b = $("#oc-zbar");
    if (!b) {
      b = document.createElement("nav"); b.id = "oc-zbar"; b.setAttribute("aria-label", "Sections");
      b.innerHTML = `<a data-p="00 Home" href="#/00 Home">${I("n-home")}Home</a><a data-p="Chapters" href="#/Chapters">${I("n-learn")}Learn</a>` +
        `<a class="oc-zbar-fab" href="#/Trainers" data-p="Trainers" aria-label="Practise">${I("n-prac", 26)}</a>` +
        `<a data-p="Progress" href="#/Progress">${I("n-prog")}Progress</a><a data-p="!more" href="#!more">${I("n-more")}More</a>`;
      document.body.append(b);
    }
    const sec = location.hash === "#!more" ? "!more" : activeSec();
    for (const a of b.querySelectorAll("a")) a.classList.toggle("is-on", a.dataset.p === sec);
  };
  // remember which pages of each topic you've opened (Home's "continue" card uses it)
  const seen = () => {
    const c = curInfo(); if (!c.n || !c.page) return;
    try { const m = JSON.parse(localStorage.getItem("oc-seen") || "{}"); const a = m[c.n] = m[c.n] || []; if (!a.includes(c.page)) a.push(c.page); m._last = c.n; m._lastPage = c.page; localStorage.setItem("oc-seen", JSON.stringify(m)); } catch (e) {}
  };

  window.OCNav = {
    paint: async () => { await load(); apply(); tabLinks(); paintSide(); paintTabs(); paintRail(); paintTop(); paintBar(); seen(); const d = Number(localStorage.getItem("oc-due") || 0); for (const x of document.querySelectorAll(".oc-bell")) x.classList.toggle("has-due", d > 0); },
    GROUPS, setField, curField, BRI,
    setTheme, isDark,
    open, close, toggle,
  };
  addEventListener("resize", () => { apply(); if (docked()) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();

/* Branch headings: swap the branch emoji in "## ⚙️ Mechanical …" style headings for the app's own branch icon,
   so they look the same on every system (Windows emoji fonts drew some as blanks or arrows). */
(function () {
  const M = { "⚙": "mech", "🏗": "civil", "⚡": "elec", "🤖": "robo", "📐": "cad", "🧱": "statics", "🔥": "thermo", "✈": "aero",
    "🛩": "airframe", "🔌": "ac", "💡": "semi", "🔢": "digital", "🎛": "inst", "🏭": "mfg", "📈": "stats" };
  function fix(root) {
    if (!window.OCG || !OCG.br) return;
    (root || document).querySelectorAll(".oc-site h2:not([data-brh]), .oc-site h3:not([data-brh])").forEach(h => {
      h.setAttribute("data-brh", "1");
      const tn = [...h.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()) ;
      if (!tn) return;
      const m = tn.textContent.match(/^\s*(\S+?)\uFE0F?\s+/u);
      if (!m) return;
      const k = M[m[1].replace(/\uFE0F/g, "")];
      if (!k) return;
      tn.textContent = tn.textContent.slice(m[0].length);
      const s = document.createElement("span");
      s.innerHTML = OCG.br(k, 15, "oc-gi-s oc-gi-h");
      h.insertBefore(s.firstChild, tn);
      h.classList.add("oc-brh");
    });
  }
  let t = 0;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(fix, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  fix();
})();
