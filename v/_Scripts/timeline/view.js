// History of engineering timeline.  await dv.view("_Scripts/timeline")
// General history (not from the book); each event links to the chapter where the chemistry is taught.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), L = D.timeline;
  const ERAS = [[1760, 1870, "Steam and electricity", "#a99bff"], [1870, 1930, "Engines, flight and structures", "#fb923c"], [1930, 1970, "Jets, computers and the first robots", "#f472b6"], [1970, 2030, "CAD, FEM, robotics and 3D printing", "#a78bfa"]];
  const root = dv.container.createDiv({ cls: "ex tl" });
  const era = y => ERAS.find(e => y >= e[0] && y < e[1]);
  let html = `<div class="tl-bar">${ERAS.map(e => `<a class="tl-era" data-y="${e[0]}" style="--c:${e[3]};flex:${e[1] - e[0]}">${e[0]}–${e[1] > 2025 ? "now" : e[1]}<b>${e[2]}</b></a>`).join("")}</div><div class="tl-list">`;
  let last = null;
  for (const t of L) {
    const e = era(t.y);
    if (e !== last) { html += `<div class="tl-h" id="tl-${e[0]}" style="--c:${e[3]}">${e[2]}</div>`; last = e; }
    html += `<div class="tl-ev" style="--c:${e[3]}"><div class="tl-y">${t.y}</div><div class="tl-dot"></div><div class="tl-card"><b>${X.esc(t.t)}</b><p>${X.esc(t.d)}</p>${X.ch(t.ch, "Ch. " + t.ch + " →")}</div></div>`;
  }
  root.innerHTML = html + `</div><div class="ex-note">General history of engineering for interest. Dates are the usual published years; this is background, not exam content.</div>`;
  root.querySelectorAll(".tl-era").forEach(a => a.onclick = () => { const h = root.querySelector("#tl-" + a.dataset.y); if (h) h.scrollIntoView({ behavior: "smooth", block: "start" }); });
  X.wire(root);
}
