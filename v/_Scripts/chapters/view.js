// Chapter directory, one branch at a time.  await dv.view("_Scripts/chapters", {fields: [[key, name, book, from, to], ...]})
// "All branches" shows a tile per branch; picking one (here, or in the top bar's branch switcher) shows its chapters.
const CP_COLS = ["Source", "Simple", "Trainers", "Cards", "Questions", "Paper"];
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [chapters, ep] = await Promise.all([rj("_Data/chapters.json", {}), rj("_Data/exam-prep.json", {})]);
  const T = (ep.topics || {}).OC || {};
  const nn = n => String(n).padStart(2, "0");
  const ring = (v, S = 42, w = 3.5) => { const r = (S - w) / 2, C = 2 * Math.PI * r; return `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="${w}"/>${v > 0 ? `<circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="none" stroke="var(--z-accent, #8b7cf6)" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${S / 2} ${S / 2})"/>` : ""}</svg>`; };
  const F = (input && input.fields) || [];
  const BR = (k, w) => window.OCG ? OCG.br(k, w || 18) : "";
  const all = Object.keys(chapters).map(Number).sort((a, b) => a - b);
  const done = n => CP_COLS.filter(c => T[`${nn(n)}|${c}`]).length;
  const inF = k => all.filter(n => chapters[n].field === k);
  const pct = ns => { const m = ns.length * 6; return m ? Math.round(100 * ns.reduce((s, n) => s + done(n), 0) / m) : 0; };
  let filter = localStorage.getItem("oc-chf") || "All";
  const cur = () => { const k = localStorage.getItem("oc-field") || "all"; return k === "all" || F.some(f => f[0] === k) ? k : "all"; };
  const root = dv.container.createDiv({ cls: "cp cp2" });
  const draw = () => {
    const k = cur();
    let h = `<div class="cp-br" role="tablist">` + [["all", "All branches"]].concat(F.map(f => [f[0], f[1]])).map(([fk, nm]) =>
      `<button class="cp-brb ${fk === k ? "is-on" : ""}" data-fk="${fk}">${window.OCNav && OCNav.BRI ? OCNav.BRI(fk, 14) : ""}<span>${esc(nm)}</span></button>`).join("") + `</div>`;
    if (k === "all") {
      h += `<div class="cp-tiles">` + F.map(([fk, nm, book]) => { const ns = inF(fk), p = pct(ns); return `<a class="cp-tile" href="#" data-fk="${fk}">${BR(fk, 22)}<b>${esc(nm)}</b><em>${ns.length} chapters · ${esc(book)}</em><span class="cp-pb"><i style="width:${p}%"></i></span><small>${p}% done</small></a>`; }).join("") + `</div>`;
    } else {
      const f = F.find(x => x[0] === k), ns0 = inF(k);
      const ns = ns0.filter(n => { const d = done(n); return filter === "All" || (filter === "Not started" && d === 0) || (filter === "In progress" && d > 0 && d < 6) || (filter === "Done" && d === 6); });
      h += `<div class="cp-head">${BR(k, 26)}<div><b>${esc(f[1])}</b><em>${ns0.length} chapters · from ${esc(f[2])} · ${pct(ns0)}% done</em></div>
        <div class="cp-f">${["All", "Not started", "In progress", "Done"].map(x => `<button class="cp-chip ${filter === x ? "is-on" : ""}" data-f="${x}">${x}</button>`).join("")}</div></div>`;
      h += ns.length ? `<div class="cp-grid">` + ns.map(n => { const c = chapters[n], d = done(n);
        return `<a class="cp-card ${d === 6 ? "is-done" : ""}" href="#" data-l="${nn(n)} Simple Notes"><span class="cp-ring" title="${d} of 6 study steps ticked">${ring(d / 6)}<b>${n}</b></span><span class="cp-tt"><b>${esc(c.title)}</b><em>${c.cards} cards · ${c.questions} questions</em></span></a>`; }).join("") + `</div>`
        : `<p class="cp-none">No chapters here with that filter.</p>`;
    }
    root.innerHTML = h;
    root.querySelectorAll("[data-fk]").forEach(b => b.onclick = e => { e.preventDefault(); if (window.OCNav && OCNav.setField) OCNav.setField(b.dataset.fk); else { localStorage.setItem("oc-field", b.dataset.fk); draw(); } });
    root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; localStorage.setItem("oc-chf", filter); draw(); });
    root.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", e.ctrlKey || e.metaKey); });
    const on = root.querySelector(".cp-brb.is-on"); if (on && on.scrollIntoView && k !== "all") { const bx = root.querySelector(".cp-br"); bx.scrollLeft = on.offsetLeft - bx.clientWidth / 2 + on.clientWidth / 2; }
  };
  const onF = () => { if (!document.body.contains(root)) { window.removeEventListener("oc-field", onF); return; } draw(); };
  window.addEventListener("oc-field", onF);
  draw();
}
