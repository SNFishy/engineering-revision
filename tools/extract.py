#!/usr/bin/env python3
"""Extract a textbook's chapters as Markdown (verbatim text) plus figure crops.

Usage: python3 -I tools/extract.py <book-key> <pdf> <out-json> <fig-root>

Only run this on books whose licence allows copying (FAA handbook: public domain;
Lessons in Electric Circuits: CC BY; NJIT SOLIDWORKS: CC BY-NC-SA).
Figures are crops of the book pages (raster images, vector drawings and their labels, with the caption).
"""
import json, os, re, sys
import pymupdf as fitz

KEY, PDF, OUT, FIGROOT = sys.argv[1:5]
CFG = json.load(open(os.path.join(os.path.dirname(__file__), "books.json")))[KEY]
doc = fitz.open(PDF)
TOC = doc.get_toc()

def norm(s):
    s = re.sub(r"^\s*(chapter\s+)?\d+(\.\d+)*\.?\s+", "", s.strip(), flags=re.I)
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()

def clean(t):
    t = t.replace("­", "").replace("ﬁ", "fi").replace("ﬂ", "fl").replace("​", "").replace(" ", " ")
    t = re.sub(r"[ \t]+", " ", t)
    return t.strip()

def md_escape(t):
    # keep text verbatim but stop accidental Markdown: leading list/heading markers and stray pipes/underscores
    t = t.replace("*", "\\*").replace("_", "\\_") if CFG.get("escape", True) else t
    t = re.sub(r"^(#+)", r"\\\1", t)
    t = t.replace("[[", "[ [").replace("$", "\\$")
    return t

def spans_text(block):
    out = []
    for l in block["lines"]:
        line = "".join(s["text"] for s in l["spans"])
        out.append(line)
    return out

def join_lines(lines):
    s = ""
    for ln in lines:
        ln = clean(ln)
        if not ln:
            continue
        if s.endswith("-") and not s.endswith(" -") and ln[:1].islower():
            s = s[:-1] + ln
        elif s:
            s += " " + ln
        else:
            s = ln
    return re.sub(r"\s+", " ", s).strip()

def dominant(block):
    best, n = None, -1
    for l in block["lines"]:
        for sp in l["spans"]:
            k = len(sp["text"].strip())
            if k > n:
                n, best = k, sp
    return best

body_sizes = CFG["body_size"]
body_fonts = CFG["body_fonts"]
heading_fonts = CFG.get("heading_fonts", [])

def is_body_span(sp):
    lo, hi = CFG.get("body_range", [body_sizes - CFG.get("size_tol", 0.7), body_sizes + CFG.get("size_tol", 0.7)])
    return any(sp["font"].startswith(f) for f in body_fonts) and lo <= sp["size"] <= hi

def is_bold(sp):
    return bool(sp["flags"] & 16) or "Bold" in sp["font"] or "bold" in sp["font"]

cap_re = re.compile(CFG.get("caption_re", r"^(Figure|Fig\.)\s*\d"))

# TOC headings by page, for heading levels
toc_by_page = {}
for lvl, t, p in TOC:
    toc_by_page.setdefault(p, []).append((lvl, t.strip()))

def toc_level(text, page):
    n = norm(text)
    if not n:
        return None
    for pg in (page, page - 1, page + 1):
        for lvl, t in toc_by_page.get(pg, []):
            if norm(t) == n:
                return lvl
    if CFG.get("toc_prefix"):  # a heading block that runs on into a sub-heading ("1.2 Processes Learning Objectives")
        for lvl, t in toc_by_page.get(page, []):
            m = norm(t)
            if len(m) > 8 and n.startswith(m + " ") and len(n) - len(m) < 40:
                return lvl
    return None

def page_items(pno):
    page = doc[pno]
    W, H = page.rect.width, page.rect.height
    top, bot = CFG.get("header", 50), H - CFG.get("footer", 50)
    d = page.get_text("dict")
    texts, graphics, captions = [], [], []
    for b in d["blocks"]:
        x0, y0, x1, y1 = b["bbox"]
        if b["type"] == 1:
            if (x1 - x0) >= 6 and (y1 - y0) >= 6:
                graphics.append(fitz.Rect(b["bbox"]))
            continue
        lines = spans_text(b)
        txt = join_lines(lines)
        if not txt:
            continue
        if y1 <= top or y0 >= bot:
            continue  # running header / page number
        sp = dominant(b)
        if cap_re.match(txt) and (is_bold(sp) or CFG.get("caption_any_font")):
            captions.append((fitz.Rect(b["bbox"]), txt))
            continue
        bodyish = sum(len(s["text"].strip()) for l in b["lines"] for s in l["spans"] if is_body_span(s) or (is_bold(s) and abs(s["size"] - body_sizes) <= 1.2))
        total = sum(len(s["text"].strip()) for l in b["lines"] for s in l["spans"]) or 1
        heading = sp and any(sp["font"].startswith(f) for f in heading_fonts) and sp["size"] >= body_sizes + CFG.get("heading_min_delta", 0.8)
        if heading:
            texts.append({"kind": "h", "rect": fitz.Rect(b["bbox"]), "text": txt})
        elif bodyish / total > 0.6 and (x1 - x0) > CFG.get("min_body_width", 90):
            texts.append({"kind": "p", "rect": fitz.Rect(b["bbox"]), "block": b, "text": txt})
        else:
            graphics.append(fitz.Rect(b["bbox"]))  # labels, equations, small print go with the picture
    for dr in page.get_drawings():
        r = dr["rect"]
        if r.width > 0.85 * W and r.height > 0.85 * H:
            continue
        if r.height < 1.5 and r.width > 0.5 * W:
            continue  # rules
        if r.y1 <= top or r.y0 >= bot:
            continue
        if r.width < 0.5 and r.height < 0.5:
            continue
        graphics.append(fitz.Rect(r))
    # cluster graphics
    gap = CFG.get("gap", 10)
    regions = []
    if len(graphics) > 300:  # pages with thousands of vector strokes: pre-merge on a coarse grid
        cells = {}
        for g in graphics:
            k = (int((g.x0 + g.x1) / 2 // 30), int((g.y0 + g.y1) / 2 // 30))
            cells[k] = cells[k] | g if k in cells else fitz.Rect(g)
        graphics = list(cells.values())
    for g in graphics:
        regions.append(fitz.Rect(g))
    changed = True
    while changed:
        changed = False
        out = []
        while regions:
            r = regions.pop()
            grown = fitz.Rect(r.x0 - gap, r.y0 - gap, r.x1 + gap, r.y1 + gap)
            i = 0
            while i < len(regions):
                if grown.intersects(regions[i]):
                    r |= regions.pop(i)
                    grown = fitz.Rect(r.x0 - gap, r.y0 - gap, r.x1 + gap, r.y1 + gap)
                    changed = True
                else:
                    i += 1
            out.append(r)
        regions = out
    minw, minh = CFG.get("fig_min", [40, 25])
    regions = [r for r in regions if r.width >= minw and r.height >= minh]
    # body paragraphs that sit fully inside a figure are labels, not text
    keep = []
    for t in texts:
        inside = any(r.contains(t["rect"]) or (r & t["rect"]).get_area() > 0.8 * t["rect"].get_area() for r in regions)
        if inside and t["kind"] == "p" and len(t["text"]) < 160:
            continue
        keep.append(t)
    texts = keep
    figs = []
    used = set()
    for r in regions:
        cap = None
        for i, (cr, ct) in enumerate(captions):
            if i in used:
                continue
            horiz = min(r.x1, cr.x1) - max(r.x0, cr.x0) > -20
            if horiz and (0 <= cr.y0 - r.y1 <= 45 or 0 <= r.y0 - cr.y1 <= 30):
                cap = (cr, ct); used.add(i); break
        figs.append({"kind": "f", "rect": r, "caption": cap[1] if cap else None, "clip": (r | cap[0]) if cap else r})
    for i, (cr, ct) in enumerate(captions):
        if i not in used:
            texts.append({"kind": "c", "rect": cr, "text": ct})
    items = texts + figs
    # reading order
    mid = W / 2
    two = CFG.get("columns", 1) == 2
    def col(it):
        r = it["rect"]
        if not two:
            return 0
        if r.x1 <= mid + 15:
            return 0
        if r.x0 >= mid - 15:
            return 1
        return -1
    if two:
        full = sorted([it for it in items if col(it) == -1], key=lambda it: it["rect"].y0)
        bounds = [it["rect"].y0 for it in full] + [1e9]
        ordered, prev = [], -1e9
        for k, b in enumerate(bounds):
            band = [it for it in items if col(it) != -1 and prev <= it["rect"].y0 < b]
            ordered += sorted(band, key=lambda it: (col(it), it["rect"].y0))
            if k < len(full):
                ordered.append(full[k])
            prev = b
        items = ordered
    else:
        items.sort(key=lambda it: (it["rect"].y0, it["rect"].x0))
    return page, items

def para_md(it, pno):
    b = it["block"]
    # leading bold run-in head?
    lead, rest, seen_plain = [], [], False
    for l in b["lines"]:
        for sp in l["spans"]:
            if not seen_plain and is_bold(sp) and sp["text"].strip():
                lead.append(sp["text"])
            elif not seen_plain and not sp["text"].strip():
                (lead if lead else rest).append(sp["text"])
            else:
                seen_plain = True
                rest.append(sp["text"])
        (rest if seen_plain else lead).append("\n")
    head = join_lines("".join(lead).split("\n"))
    body = join_lines("".join(rest).split("\n"))
    out = []
    if head and len(head) < 90 and body:
        lvl = toc_level(head, pno + 1)
        if lvl:
            out.append(("H", lvl, head))
            out.append(("P", md_escape(body)))
            return out
        return [("P", "**" + md_escape(head) + "** " + md_escape(body))]
    t = it["text"]
    return [("P", md_escape(t))]

def run(start, end, fig_dir, prefix, chap_title_norms):
    os.makedirs(fig_dir, exist_ok=True)
    seq = []
    nfig = 0
    for pno in range(start - 1, end):
        page, items = page_items(pno)
        for it in items:
            if it["kind"] == "h":
                lvl = toc_level(it["text"], pno + 1) or CFG.get("default_h", 3)
                seq.append(("H", lvl, it["text"]))
            elif it["kind"] == "p":
                seq += para_md(it, pno)
            elif it["kind"] == "c":
                seq.append(("P", "*" + md_escape(it["text"]) + "*"))
            elif it["kind"] == "f":
                nfig += 1
                name = f"{prefix}-{nfig:03d}.webp"
                clip = it["clip"] & page.rect
                zoom = CFG.get("zoom", 2.0)
                pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), clip=clip, alpha=False)
                pix.pil_save(os.path.join(fig_dir, name), format="WEBP", quality=CFG.get("q", 72), method=4)
                width = int(min(720, clip.width * 1.25))
                seq.append(("F", name, width, it["caption"], pno + 1))
    # merge paragraphs broken across columns/pages
    merged = []
    for s in seq:
        # a figure that interrupts a sentence: join the two halves and put the figure after
        if CFG.get("join_over_figs") and s[0] == "P" and len(merged) >= 2 and merged[-1][0] == "F" and merged[-2][0] == "P":
            prev = merged[-2][1]
            if prev and prev[-1] not in ".:!?)”\"*" and s[1][:1].islower():
                fig = merged.pop()
                merged[-1] = ("P", prev + " " + s[1])
                merged.append(fig)
                continue
        if s[0] == "P" and merged and merged[-1][0] == "P":
            prev = merged[-1][1]
            if prev and prev[-1] not in ".:!?)”\"*" and s[1][:1].islower():
                merged[-1] = ("P", prev + " " + s[1])
                continue
        merged.append(s)
    # drop repeated chapter title headings
    return merged

def to_sections(seq, chapter_level):
    """Split into sections at TOC level chapter_level+1; deeper headings become ####."""
    secs = [{"title": "Introduction", "lines": []}]
    for s in seq:
        if s[0] == "H":
            lvl, t = s[1], s[2]
            if lvl <= chapter_level or re.fullmatch(r"(Chapter \d+|Contents)", t.strip()):
                continue
            if lvl == chapter_level + 1:
                secs.append({"title": re.sub(r"\s+(Learning Objectives|LEARNING OBJECTIVES)\s*$", "", t.strip()), "lines": []})
            else:
                secs[-1]["lines"].append("#### " + t.strip())
        elif s[0] == "P":
            t = s[1]
            if re.fullmatch(r"\d{1,3}", t.strip()) or re.search(r"(\. ){6,}", t) or re.fullmatch(r"Chapter \d+|Contents", t.strip()):
                continue
            if "•" in t or re.search(r"(^|\s)o\s{2,}", t):
                parts = [x.strip() for x in re.split(r"\s*•\s+", t) if x.strip()]
                lead = [] if t.lstrip().startswith("•") else [parts.pop(0)] if parts else []
                for x in lead: secs[-1]["lines"].append(x)
                for x in parts:
                    subs = [y.strip() for y in re.split(r"\s+o\s{2,}", x) if y.strip()]
                    secs[-1]["lines"].append("- " + subs[0])
                    for y in subs[1:]: secs[-1]["lines"].append("    - " + y)
            else:
                secs[-1]["lines"].append(t)
        elif s[0] == "F":
            secs[-1]["lines"].append(f"![[{s[1]}|{s[2]}]]")
    return [x for x in secs if x["lines"] or x["title"] != "Introduction"]

result = []
ONLY = set(int(x) for x in sys.argv[5].split(",")) if len(sys.argv) > 5 else None
for ch in CFG["chapters"]:
    if ONLY and ch["n"] not in ONLY:
        continue
    n, title, a, b = ch["n"], ch["title"], ch["start"], ch["end"]
    folder = os.path.join(FIGROOT, ch["folder"], "_fig")
    seq = run(a, b, folder, f"c{n:02d}", None)
    secs = to_sections(seq, CFG.get("chapter_level", 1))
    result.append({"n": n, "title": title, "pages": [a, b], "sections": secs})
    print(n, title, "sections", len(secs), "figs", len(os.listdir(folder)), file=sys.stderr)
json.dump(result, open(OUT, "w"), ensure_ascii=False, indent=0)
