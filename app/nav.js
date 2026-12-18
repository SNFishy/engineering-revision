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
    { k: "test", label: "Test", icon: "📝", pages: [["Exam Paper", "Exam Paper"], ["Mark Scheme", "Mark Scheme"]] },
  ];
  const TABLAB = { Source: ["Source Notes", "Textbook"], Simple: ["Simple Notes", "Simple Notes"], Trainers: ["Trainers", "Trainers"], Derivs: ["Derivations", "Derivations"],
    Flashcards: ["Flashcards", "Flashcards"], Questions: ["Practice Questions", "Questions"], Paper: ["Exam Paper", "Exam Paper"], Defs: ["Definitions", "Definitions"], Eqns: ["Equations", "Equations"] };
  const groupOf = page => (GROUPS.find(g => g.pages.some(p => p[0] === page)) || GROUPS[0]);

  const load = () => loading || (loading = (async () => {
    try { CH = JSON.parse(await V.read("_Data/chapters.json")); } catch (e) { CH = {}; }
    try { FIELDS = JSON.parse(await V.read("_Data/fields.json")); } catch (e) { FIELDS = []; }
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
        if (e.target.closest("[data-hide]")) { e.preventDefault(); if (!wide()) { close(); return; } st.hidden = true; keep(); apply(); return; }
        if (e.target.closest("a[href^='#/']") && !wide()) close();
      });
      side.addEventListener("input", e => { if (e.target.id === "oc-side-q") filter(e.target.value); });
    }
    const cur = curInfo(), curF = cur.n && CH[cur.n] ? CH[cur.n].field : null;
    const here = decodeURI((location.hash || "").slice(2));
    let h = `<div class="oc-side-top"><a class="oc-side-logo" href="#/00 Home">⚙ EngRev</a><button class="oc-side-x" data-hide title="Hide the sidebar" aria-label="Hide the sidebar">«</button></div>`;
    h += `<input id="oc-side-q" type="search" placeholder="Filter topics…" autocomplete="off">`;
    h += `<nav class="oc-side-sec">` + SECTIONS.map(([p, l, i]) => `<a href="#/${encodeURI(p)}" class="${here === p ? "is-on" : ""}"><i>${i}</i>${esc(l)}</a>`).join("") + `</nav>`;
    h += `<div class="oc-side-h">Branches</div>`;
    for (const f of FIELDS) {
      const ns = Object.keys(CH).map(Number).filter(n => CH[n].field === f.k).sort((a, b) => a - b);
      if (!ns.length) continue;
      const open = st.open[f.k] != null ? st.open[f.k] : f.k === curF;
      h += `<div class="oc-side-f${open ? " is-open" : ""}${f.k === curF ? " is-cur" : ""}" data-fk="${esc(f.k)}"><a href="#" data-f="${esc(f.k)}" class="oc-side-fh"><i>${f.icon || "•"}</i><span>${esc(f.name)}</span><small>${ns.length}</small><b>›</b></a><div class="oc-side-chs">`;
      for (const n of ns) {
        const on = n === cur.n;
        h += `<a class="oc-side-ch${on ? " is-on" : ""}" href="${chLink(n, has(n, "Simple Notes") ? "Simple Notes" : "Source Notes")}" data-t="${esc((CH[n].title || "").toLowerCase())}"><em>${n}</em>${esc(CH[n].title)}</a>`;
        if (on) {
          h += `<div class="oc-side-sub">`;
          const links = tabLinks();
          for (const g of GROUPS) {
            const items = g.pages.filter(([pg]) => links[pg]);
            if (!items.length) continue;
            h += `<div class="oc-side-g">${g.icon} ${g.label}</div>` + items.map(([pg, lab]) => `<a href="${links[pg]}" class="${cur.page === pg ? "is-on" : ""}">${esc(lab)}</a>`).join("");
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
      return first ? `<a href="${links[first[0]]}" class="oc-tg-b${G === g ? " is-on" : ""}"><i>${G.icon}</i>${G.label}</a>` : "";
    }).join("") + `</span><span class="oc-ts">` + g.pages.filter(([pg]) => links[pg]).map(([pg, lab]) =>
      pg === cur.page ? `<strong>${esc(lab)}</strong>` : `<a href="${links[pg]}">${esc(lab)}</a>`).join("") + `</span>`;
    h += `<span class="oc-tn">` + (prev ? `<a href="${prev.getAttribute("href")}" title="Previous topic">◀ ${cur.n - 1}</a>` : "") + (next ? `<a href="${next.getAttribute("href")}" title="Next topic">${cur.n + 1} ▶</a>` : "") + `</span>`;
    p.innerHTML = h;
    p.closest(".callout").classList.add("oc-tabs2");
  };

  const wide = () => matchMedia("(min-width: 1100px)").matches;
  const apply = () => {
    const b = document.body;
    b.classList.toggle("oc-side-on", wide() && !st.hidden);
    b.classList.toggle("oc-side-off", wide() && st.hidden);
  };
  const open = () => { if (wide()) { st.hidden = false; keep(); apply(); } else document.body.classList.add("oc-side-drawer"); };
  const close = () => document.body.classList.remove("oc-side-drawer");
  const toggle = () => { if (wide()) { st.hidden = !st.hidden; keep(); apply(); } else document.body.classList.toggle("oc-side-drawer"); };

  const menuBtn = () => {
    const site = document.querySelector('#oc-page .callout[data-callout="site"] .callout-content p');
    if (site && !site.querySelector(".oc-menubtn")) {
      const b = document.createElement("a"); b.className = "oc-iconbtn oc-menubtn"; b.href = "#"; b.title = "Topics"; b.setAttribute("aria-label", "Topics");
      b.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
      b.onclick = e => { e.preventDefault(); e.stopPropagation(); toggle(); };
      site.prepend(b);
    }
  };

  window.OCNav = {
    paint: async () => { await load(); apply(); tabLinks(); paintSide(); paintTabs(); menuBtn(); },
    open, close, toggle,
  };
  addEventListener("resize", () => { apply(); if (wide()) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();
