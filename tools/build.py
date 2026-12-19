#!/usr/bin/env python3
"""Build EngRev's vault (v/) from the chapter list, the extracted book text and the hand-written content.

  python3 tools/build.py            # writes v/*.md, v/_Data/*.json and v/_manifest.json

Inputs
  tools/chapters.json               global chapter list (made by make_chapters.py)
  tools/src/<book>.json             verbatim book text by chapter/section (made by extract.py), for licences that allow it
  tools/src/faa_glossary.json       FAA glossary (public domain)
  tools/content/...                 notes, cards, questions and papers written for EngRev
  tools/templates/...               OrgChem page templates (hub pages and study tools)
"""
import hashlib, json, os, re, glob, shutil, datetime, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, "v")
T = os.path.join(ROOT, "tools")
C = os.path.join(T, "content")
CH = json.load(open(os.path.join(T, "chapters.json")))
BOOKS, CHAPTERS = CH["books"], CH["chapters"]
BYN = {c["n"]: c for c in CHAPTERS}
NMAX = max(BYN)
BUILT = datetime.datetime.now().strftime("%Y-%m-%d %H%M")

FIELDS = [
    ("mech", "Mechanical & Aerospace", "FAA Powerplant Handbook", "⚙️"),
    ("civil", "Civil & Structural", "Rajan, Intermediate Structural Analysis and Design", "🏗️"),
    ("elec", "Electrical & Electronics", "Lessons in Electric Circuits, Vol. I", "⚡"),
    ("robo", "Robotics", "Lynch & Park, Modern Robotics", "🤖"),
    ("cad", "CAD", "Moon, Introduction to CAD Using SOLIDWORKS (NJIT)", "📐"),
    ("statics", "Statics & Mechanics", "Baker & Haynes, Engineering Statics: Open and Interactive", "🧱"),
    ("thermo", "Thermofluids", "OpenStax University Physics (thermodynamics, fluids)", "🔥"),
    ("aero", "Aerodynamics & Flight", "Marchman, Aerodynamics and Aircraft Performance", "✈️"),
    ("airframe", "Airframe & Aircraft Systems", "FAA Airframe Handbook", "🛩️"),
    ("ac", "AC Power & Machines", "Lessons in Electric Circuits, Vol. II (AC)", "🔌"),
    ("semi", "Electronics", "Lessons in Electric Circuits, Vol. III (Semiconductors)", "💡"),
    ("digital", "Digital & Logic", "Lessons in Electric Circuits, Vol. IV (Digital)", "🔢"),
    ("inst", "Instrumentation & Control", "Kuphaldt, Lessons in Industrial Instrumentation", "🎛️"),
    ("mfg", "Additive Manufacturing", "OpenStax, Additive Manufacturing Essentials", "🏭"),
    ("stats", "Engineering Statistics", "OpenStax, Introductory Statistics 2e", "📈"),
]
FIELD = {f[0]: f for f in FIELDS}
def field_range(f):
    ns = [c["n"] for c in CHAPTERS if c["field"] == f]
    return min(ns), max(ns)
PARTS = [[f"{FIELD[f][3]} {FIELD[f][1]} · {FIELD[f][2]}", *field_range(f)] for f, *_ in FIELDS]
FPARTS = [[f, FIELD[f][1], FIELD[f][2], *field_range(f)] for f, *_ in FIELDS]

written = {}
def _count(folder, name, pat):
    try:
        return len(re.findall(pat, open(os.path.join(V, folder, name), encoding="utf-8").read(), re.M))
    except OSError:
        return 0


MATRIX = re.compile(r"\[\[(?=[^\[\]\n]*\],\s*\[)")


def unlink_matrices(text):
    """Matrices written row by row, e.g. [[R, p], [0, 1]], would be read as wiki links: put a space
    after the first bracket outside code blocks so they show as text."""
    parts = re.split(r"(```.*?```)", text, flags=re.S)
    return "".join(x if x.startswith("```") else MATRIX.sub("[ [", x) for x in parts)


def write(rel, text):
    p = os.path.join(V, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if isinstance(text, (dict, list)):
        text = json.dumps(text, ensure_ascii=False, separators=(",", ":"))
    elif rel.endswith(".md"):
        text = unlink_matrices(text)
    with open(p, "w", encoding="utf-8") as f:
        f.write(text)
    written[rel] = True

def rd(path, default=None):
    try:
        return open(path, encoding="utf-8").read()
    except FileNotFoundError:
        return default

def nn(n):
    return f"{n:02d}"

# ---------------------------------------------------------------- page pieces
SECTIONS = ["Chapters", "Trainers", "Look Up", "3D Models", "Explore", "Exam Prep", "Progress"]
LABEL = {"3D Models": "3D", "Exam Prep": "Exams"}
def site(active=None):
    out = ["[[00 Home|⚙ EngRev]]", "[[Search|Search chapters, terms, formulas…]]"]
    for s in SECTIONS:
        link = f"[[{s}|{LABEL.get(s, s)}]]"
        out.append(f"**{link}**" if s == active else link)
    return "> [!site]\n> " + " ".join(out)

def dvjs(view, args=None):
    a = "" if args is None else ", " + json.dumps(args, ensure_ascii=False)
    return f'```dataviewjs\nif (!window.ocMathObs) {{ try {{ await dv.view("_Scripts/math"); }} catch (e) {{}} }}\nawait dv.view("_Scripts/{view}"{a})\n```'

def back(crumbs):
    return dvjs("back", {"crumbs": crumbs})

def fm(**kw):
    lines = ["---"]
    for k, v in kw.items():
        lines.append(f"{k}: {json.dumps(v, ensure_ascii=False)}")
    lines.append("---")
    return "\n".join(lines)

TABS = [("Source", "Source Notes"), ("Simple", "Simple Notes"), ("Trainers", "Trainers"), ("Derivs", "Derivations"), ("Flashcards", "Flashcards"),
        ("Questions", "Practice Questions"), ("Paper", "Exam Paper"), ("Defs", "Definitions"), ("Eqns", "Equations")]
def tabs(n, active):
    page = dict(TABS)[active] if active in dict(TABS) else active
    out = []
    for lab, pg in TABS:
        out.append(f"**{lab}**" if lab == active else f"[[{nn(n)} {pg}|{lab}]]")
    if n > 1:
        out.append(f"[[{nn(n - 1)} {page}|◀ {n - 1}]]")
    if n < NMAX:
        out.append(f"[[{nn(n + 1)} {page}|{n + 1} ▶]]")
    return "> [!tabs]\n> " + " ".join(out)

def ch_head(n, active, page_key, title_suffix, lede, extra_fm=None, tags_extra=None):
    c = BYN[n]
    f = dict(cssclasses=["oc-page", "oc-site", "oc-book"], chapter=n, page=page_key, field=c["field"])
    if extra_fm:
        f.update(extra_fm)
    f["tags"] = [f"oc/ch{nn(n)}", f"oc/{page_key}"] + (tags_extra or [])
    return "\n\n".join([
        fm(**f), site("Chapters"),
        back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, f"Chapter {n}"]]),
        tabs(n, active),
        f"# {n} · {c['title']}{title_suffix}",
        f"> [!lede]\n> {lede}",
    ])

def callout(kind, title, body, fold=""):
    lines = [f"> [!{kind}]{fold} {title}".rstrip()]
    for ln in body.split("\n"):
        lines.append("> " + ln if ln.strip() else ">")
    return "\n".join(lines)

def pagefoot(extra=None):
    items = (extra or []) + ["[[00 Home|⌂ Home]]"]
    return "> [!pagefoot]\n> " + " ".join(items)

# ---------------------------------------------------------------- content loaders
def load_src(book):
    p = os.path.join(T, "src", f"{book}.json")
    if not os.path.exists(p):
        return {}
    return {c["n"]: c for c in json.load(open(p, encoding="utf-8"))}
SRC = {}
for b, meta in BOOKS.items():
    if meta["verbatim"]:
        SRC.update(load_src(b))

def csec(n, kind):
    """Content for chapter n: tools/content/ch/NN.md split by '=== kind' lines, else tools/content/<kind>/NN.*"""
    p = os.path.join(C, "ch", f"{nn(n)}.md")
    if os.path.exists(p):
        txt = open(p, encoding="utf-8").read()
        parts = re.split(r"^=== *(\w+) *$", txt, flags=re.M)
        d = {parts[i].strip(): parts[i + 1].strip("\n") for i in range(1, len(parts) - 1, 2)}
        if kind in d:
            return d[kind]
    for ext in ("md", "txt"):
        q = os.path.join(C, kind, f"{nn(n)}.{ext}")
        if os.path.exists(q):
            return open(q, encoding="utf-8").read()
    return ""

def parse_cards(n):
    """cards/NN.txt: '## Group' lines and 'front::back' lines."""
    txt = csec(n, "cards")
    groups, cur = [], None
    for ln in txt.split("\n"):
        ln = ln.rstrip()
        if not ln or ln.startswith("//"):
            continue
        if ln.startswith("## "):
            cur = [ln[3:].strip(), []]
            groups.append(cur)
        elif "::" in ln:
            if cur is None:
                cur = ["Key facts", []]
                groups.append(cur)
            a, b = ln.split("::", 1)
            cur[1].append((a.strip(), b.strip()))
    return groups

def parse_defs(n):
    txt = csec(n, "defs")
    out = []
    for ln in txt.split("\n"):
        if "::" in ln and not ln.startswith("//"):
            a, b = ln.split("::", 1)
            out.append((a.strip(), b.strip()))
    return out

def parse_eqns(n):
    """eqns/NN.txt blocks separated by blank lines: first line name, then $$latex$$, then 'where …', then 'Use …'."""
    txt = csec(n, "eqns")
    out = []
    for blk in re.split(r"\n\s*\n", txt.strip()):
        lines = [l for l in blk.strip().split("\n") if l.strip()]
        if len(lines) >= 2:
            out.append((lines[0].strip(), "\n".join(lines[1:])))
    return out

QB_TYPES = {"mcq", "short", "explain", "calc", "data", "design"}
def parse_qbank(n):
    """qbank/NN.txt compact format:
    @mcq 1 topic words        (type, level, topic)
    question text (may span lines)
    - option          (* at the end marks the right one)
    > explanation (one or more lines)
    @calc 2 topic
    question … [3]
    + mark point ✓
    ! guidance
    """
    txt = csec(n, "qbank")
    items, cur = [], None
    def done():
        if cur:
            items.append(cur)
    for ln in txt.split("\n"):
        s = ln.rstrip()
        if s.startswith("@"):
            done()
            m = re.match(r"@(\w+)\s+(\d)\s*(.*)", s)
            t, lvl, topic = m.group(1), int(m.group(2)), m.group(3).strip()
            cur = {"type": t, "level": lvl, "topic": topic, "q": [], "options": [], "answer": None, "ms": [], "guidance": [], "ex": []}
        elif cur is None or not s.strip():
            continue
        elif s.startswith("- ") and cur["type"] == "mcq":
            opt = s[2:].strip()
            if opt.endswith("*"):
                opt = opt[:-1].strip()
                cur["answer"] = "ABCDEFGH"[len(cur["options"])]
            cur["options"].append(opt)
        elif s.startswith("+ "):
            cur["ms"].append(s[2:].strip())
        elif s.startswith("! "):
            cur["guidance"].append(s[2:].strip())
        elif s.startswith("> "):
            cur["ex"].append(s[2:].strip())
        else:
            cur["q"].append(s.strip())
    done()
    out = []
    for i, it in enumerate(items, 1):
        q = " ".join(it["q"]).strip()
        if it["type"] == "mcq":
            marks = 1
            ms = [" ".join(it["ex"])] if it["ex"] else []
        else:
            ms = it["ms"]
            marks = sum(max(1, m.count("✓")) for m in ms) or 1
            if not re.search(r"\[\d+\]\s*$", q):
                q += f" [{marks}]"
        if it["type"] == "mcq" and not re.search(r"\[\d+\]\s*$", q):
            q += " [1]"
        out.append({"id": f"q{nn(n)}-{i:03d}", "chapter": n, "topic": it["topic"], "type": it["type"], "level": it["level"], "marks": marks,
                    "q": q, "options": it["options"] or None, "answer": it["answer"], "ms": ms, "guidance": " ".join(it["guidance"]),
                    "mech": None, "tags": [it["topic"]] if it["topic"] else [], "title": BYN[n]["title"]})
    return out

GEN = json.load(open(os.path.join(T, "src", "generated.json"), encoding="utf-8")) if os.path.exists(os.path.join(T, "src", "generated.json")) else []
GLOSS_FAA = json.load(open(os.path.join(T, "src", "faa_glossary.json"), encoding="utf-8")) if os.path.exists(os.path.join(T, "src", "faa_glossary.json")) else []

# ---------------------------------------------------------------- FAA glossary: give each term a chapter
def faa_term_chapters():
    texts = {}
    for n, c in SRC.items():
        if BYN[n]["book"] == "faa":
            texts[n] = " ".join(" ".join(s["lines"]) for s in c["sections"]).lower()
    out = {}
    for e in GLOSS_FAA:
        t = re.sub(r"\(.*?\)", "", e["term"]).strip().lower()
        best, score = 1, 0
        for n, tx in texts.items():
            k = tx.count(t) if len(t) > 3 else len(re.findall(r"\b" + re.escape(t) + r"\b", tx))
            if k > score:
                best, score = n, k
        out[e["term"]] = best
    return out
FAA_CH = faa_term_chapters() if GLOSS_FAA and SRC else {}

# ---------------------------------------------------------------- chapter pages
def source_page(n):
    c = BYN[n]
    book = BOOKS[c["book"]]
    parts = []
    if book["verbatim"] and n in SRC:
        secs = SRC[n]["sections"]
        lede = "The book's own text for this chapter, section by section, with every figure."
        hero = f"Verbatim text of {book['cite']} Book pages {c['start']}–{c['end']} of the PDF. Figures are crops of the book pages."
    else:
        secs = parse_source_md(n)
        lede = "Detailed notes on this chapter of the book, in my own words, with page references."
        hero = f"Notes on {book['cite']} PDF pages {c['start']}–{c['end']}."
    parts.append(ch_head(n, "Source", "source", "", lede, extra_fm={"title": f"{n} {c['title']}", "pdf_pages": [c["start"], c["end"]]}, tags_extra=["oc/source"]))
    parts.append(dvjs("e3d", {"ch": n, "strip": True}))
    parts.append(callout("hero", f"Chapter {n} · Source Notes", hero))
    parts.append(dvjs("readtrack", {"ch": n, "page": "Source"}))
    parts.append(dvjs("recall", {"chapter": n}))
    if secs:
        parts.append(callout("toc", f"Contents · {len(secs)} sections", " ".join(f"[[#{s['title']}|{short_title(s['title'])}]]" for s in secs), fold="-"))
    for s in secs:
        parts.append(f"## {s['title']}")
        body = "\n\n".join(s["lines"])
        parts.append(callout("sec", f"Read {short_title(s['title'])}", body, fold="-"))
    parts.append(pagefoot([f"[[{nn(n)} Simple Notes|Simple notes →]]"]))
    write(f"{c['folder']}/{nn(n)} Source Notes.md", "\n\n".join(parts) + "\n")

def short_title(t):
    m = re.match(r"^(\d+(\.\d+)*)\s", t)
    return m.group(1) if m else (t if len(t) < 40 else t[:38] + "…")

def parse_source_md(n):
    txt = csec(n, "source")
    secs = []
    for ln in txt.split("\n"):
        if ln.startswith("## "):
            secs.append({"title": ln[3:].strip(), "lines": []})
        elif secs:
            secs[-1]["lines"].append(ln)
        elif ln.strip():
            secs.append({"title": "Introduction", "lines": [ln]})
    for s in secs:
        s["lines"] = ["\n".join(s["lines"]).strip()]
    return secs

def book_points(n):
    """The book's own summary bullets for chapter n (Kuphaldt's REVIEW lists, OpenStax summaries), when the licence allows."""
    if n not in SRC or not BOOKS[BYN[n]["book"]]["verbatim"]:
        return []
    out, seen = [], set()
    for sec in SRC[n]["sections"]:
        lines, take = sec["lines"], False
        summ = re.search(r"summary|review", sec["title"], re.I) and not re.search(r"questions|exercises|problems", sec["title"], re.I)
        for ln in lines:
            t = ln.strip()
            if re.match(r"^-?\s*REVIEW:?\s*$", t):
                take = True; continue
            if take and not t.startswith("- "):
                take = False
            if t.startswith("#### "):
                hd = t[5:].lower()
                summ = ("summary" in hd or "review" in hd) and not re.search(r"question|exercise|problem|key terms|key equations", hd)
                continue
            if (take or summ) and t.startswith("- ") and 25 < len(t) < 420 and "![[" not in t:
                k = t[:60]
                if k not in seen:
                    seen.add(k); out.append(t)
    return out[:40]

def simple_page(n):
    c = BYN[n]
    body = csec(n, "simple")
    parts = [ch_head(n, "Simple", "simple", " (simple)", f"Notes for chapter {n} in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.", tags_extra=["oc/simple"])]
    parts.append(dvjs("e3d", {"ch": n, "strip": True}))
    parts.append(dvjs("readtrack", {"ch": n, "page": "Simple"}))
    parts.append(dvjs("recall", {"chapter": n}))
    pts = book_points(n)
    more = csec(n, "explain")
    if body and more:
        more = re.sub(r"^### ", "## ", more.strip(), flags=re.M)
        i = body.find("> [!mistake]")
        body = (body[:i].rstrip() + "\n\n" + more + "\n\n" + body[i:]) if i >= 0 else (body.rstrip() + "\n\n" + more)
    if body:
        parts.append(body.strip())
        if pts:
            parts.append(callout("summary", "Key points from the book", "\n".join(pts), fold="-"))
    elif pts:
        parts.append(callout("summary", "Key points from the book", "\n".join(pts)))
    else:
        parts.append(callout("info", "Coming soon", f"Simple notes for this chapter are being written. Read the [[{nn(n)} Source Notes|source notes]] for now."))
    parts.append(pagefoot([f"[[{nn(n)} Source Notes|← Source notes]]", f"[[{nn(n)} Flashcards|Flashcards →]]"]))
    write(f"{c['folder']}/{nn(n)} Simple Notes.md", "\n\n".join(parts) + "\n")

def cards_for(n):
    groups = parse_cards(n)
    if BYN[n]["book"] == "faa":
        g = [(e["term"], e["def"]) for e in GLOSS_FAA if FAA_CH.get(e["term"]) == n]
        if g:
            groups.append(["Glossary (FAA handbook)", [(f"What is meant by “{t}” (FAA glossary)?", d) for t, d in g]])
    dfs = parse_defs(n)
    if dfs:
        groups.append(["Definitions", [(f"Define: {t}", d) for t, d in dfs]])
    eqs = parse_eqns(n)
    if eqs:
        groups.append(["Equations", [(f"Write the equation: {nm}", re.sub(r"\s*\n\s*", " ", body.split("where")[0].split("Use")[0]).strip()) for nm, body in eqs]])
    return groups

def flashcards_page(n):
    c = BYN[n]
    groups = cards_for(n)
    total = sum(len(g[1]) for g in groups)
    parts = [ch_head(n, "Flashcards", "cards", " · Flashcards", f"{total} flashcards for chapter {n}. Rate each card and it comes back when it is due.", tags_extra=["oc/cards"])]
    parts.append(dvjs("fcards"))
    parts.append("> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)")
    for gname, cards in groups:
        tag = re.sub(r"[^a-z0-9]+", "-", gname.lower()).strip("-")[:30] or "cards"
        parts.append(f"## {gname}\n#flashcards/oc/ch{nn(n)}/{tag}\n" + "\n".join(f"{a}::{b}" for a, b in cards))
    parts.append(pagefoot([f"[[{nn(n)} Practice Questions|Practice questions →]]"]))
    write(f"{c['folder']}/{nn(n)} Flashcards.md", "\n\n".join(parts) + "\n")
    return total

def practice_items(n):
    """Worked problems for the Practice Questions tab: hand-written (practice/NN.txt) + generated from the trainers."""
    items = []
    txt = csec(n, "practice")
    for k, blk in enumerate([b for b in re.split(r"\n===+\n", txt) if b.strip()], 1):
        q, _, a = blk.partition("\n---\n")
        g = ""
        m = re.match(r"^\[(.*?)\]\s*\n", q)
        if m:
            g, q = m.group(1), q[m.end():]
        md = q.strip() + "\n\n" + callout("mine", "My solution", a.strip(), fold="-") + "\n"
        items.append({"id": f"{n}-{k}", "k": "in", "g": g, "md": md})
    for j, gq in enumerate([g for g in GEN if g.get("chapter") == n and not g.get("choices")], 1):
        md = gq["q"] + ("\n\n" + gq["fig"] if gq.get("fig") else "") + "\n\n" + callout("mine", "My solution", f"**Answer: {gq['ans']}**\n\n{gq['ex']}", fold="-") + "\n"
        items.append({"id": f"{n}-{len(items) + 1}", "k": "end", "g": gq["name"], "md": md})
    return items

def practice_page(n, items):
    c = BYN[n]
    k_in = sum(1 for i in items if i["k"] == "in")
    parts = [ch_head(n, "Questions", "questions", " · Practice Questions", f"{len(items)} questions with worked solutions", tags_extra=["oc/questions"])]
    parts.append(callout("about", "How this page works", f"{k_in} written problems and {len(items) - k_in} calculation problems built from the chapter's formulae. Type your answer and press **Mark my answer**: it is auto-marked against the worked solution, and you can change the mark or mark it yourself. The filter calls written problems *In-text* and calculations *End of chapter*.", fold="-"))
    parts.append(dvjs("qflip", {"chapter": n}))
    write(f"{c['folder']}/{nn(n)} Practice Questions.md", "\n\n".join(parts) + "\n")
    write(f"_Data/q/{nn(n)}.json", items)

def defs_page(n):
    c = BYN[n]
    defs = parse_defs(n)
    if c["book"] == "faa":
        have = {d[0].lower() for d in defs}
        defs += [(e["term"], e["def"]) for e in GLOSS_FAA if FAA_CH.get(e["term"]) == n and e["term"].lower() not in have]
    parts = [ch_head(n, "Defs", "defs", " · Definitions", f"Chapter {n}: {c['title']}")]
    parts[0] = parts[0].replace('"oc-page", "oc-site", "oc-book"', '"oc-page", "oc-refcards", "oc-site", "oc-book"')
    parts.append(callout("about", "How this page works", "All chapters together: [[All Definitions]].", fold="-"))
    parts.append("## Definitions this chapter")
    parts.append(dvjs("reference", {"kind": "Definitions", "chapter": True}))
    for t, d in defs:
        parts.append(f"### {t}\n{d}")
    write(f"02 Definitions/{nn(n)} Definitions.md", "\n\n".join(parts) + "\n")
    return defs

def eqns_page(n):
    c = BYN[n]
    eqs = parse_eqns(n)
    parts = [ch_head(n, "Eqns", "eqns", " · Equations", f"Chapter {n}: {c['title']}")]
    parts[0] = parts[0].replace('"oc-page", "oc-site", "oc-book"', '"oc-page", "oc-refcards", "oc-site", "oc-book"')
    parts.append(callout("about", "How this page works", "All chapters together: [[All Equations]].", fold="-"))
    parts.append("## Equations this chapter")
    parts.append(dvjs("reference", {"kind": "Equations", "chapter": True}))
    if not eqs:
        parts.append("*No formulae in this chapter yet.*")
    for name, body in eqs:
        parts.append(f"### {name}\n{body}")
    write(f"03 Equations/{nn(n)} Equations.md", "\n\n".join(parts) + "\n")
    return eqs

def trainers_page(n, tids):
    c = BYN[n]
    parts = [ch_head(n, "Trainers", "trainers", " · Trainers", f"40 trainers for chapter {n}, in four sets of ten: recall, exam practice, calculate and apply, understand. Each round is auto-marked and you can always mark it yourself.", tags_extra=["oc/trainers"])]
    parts.append(dvjs("ctrain", {"chapter": n, "ids": tids}))
    write(f"{c['folder']}/{nn(n)} Trainers.md", "\n\n".join(parts) + "\n")

def stats_page(n):
    c = BYN[n]
    parts = [ch_head(n, "Stats", "stats", " · Stats", f"Everything you have done on chapter {n}: time, streak, accuracy and every one of its 40 trainers.", tags_extra=["oc/stats"])]
    parts.append(dvjs("zenprog", {"ch": n}))
    write(f"{c['folder']}/{nn(n)} Stats.md", "\n\n".join(parts) + "\n")

def ct_data(n, defs, eqs):
    """_Data/ct/NN.json: everything the 40 chapter trainers (ctrain view) draw on."""
    cards = [[a, b, g] for g, cs in cards_for(n) for a, b in cs]
    body = csec(n, "simple")
    notes, mistakes, oneline = [], [], ""
    m = re.search(r"> \[!oneline\][^\n]*\n> (.+)", body)
    if m:
        oneline = strip_md(m.group(1))
    for m in re.finditer(r"^## (.+?)\n(.*?)(?=^## |^> \[!mistake|\Z)", body, re.S | re.M):
        bl = [re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", l[2:]).replace("**", "").strip() for l in m.group(2).splitlines() if l.startswith("- ")]
        bl = [re.sub(r"\[\[([^\]]*)\]\]", r"\1", b) for b in bl if b]
        if bl:
            notes.append({"h": re.sub(r"\s*\(.*?\)\s*$", "", m.group(1).strip()), "b": bl})
    m = re.search(r"> \[!mistake\][^\n]*\n((?:>.*\n?)+)", body)
    if m:
        mistakes = [strip_md(l[4:]) for l in m.group(1).splitlines() if l.startswith("> - ")]
    eq = []
    for name, b in eqs:
        tex = re.search(r"\$\$(.+?)\$\$", b, re.S)
        where = re.search(r"^where (.+)$", b, re.M)
        use = re.search(r"^Use (.+)$", b, re.M)
        syms = re.findall(r"\$([^$]+)\$\s+([^,.$;]{3,60})", where.group(1)) if where else []
        eq.append({"n": name, "tex": tex.group(1).strip() if tex else "", "use": ("Use " + use.group(1)) if use else "", "syms": [[a, b.strip()] for a, b in syms]})
    gen = [{"q": g["q"], "num": g.get("num"), "unit": g.get("unit", ""), "ans": g["ans"], "ex": g.get("ex", ""), "choices": g.get("choices"), "t": g["name"]} for g in GEN if g.get("chapter") == n]
    write(f"_Data/ct/{nn(n)}.json", {"n": n, "title": BYN[n]["title"], "field": BYN[n]["field"], "cards": cards, "defs": [[a, b if len(b) < 300 else b[:297] + "…"] for a, b in defs],
                                     "eqns": eq, "notes": notes, "mistakes": mistakes, "oneline": oneline, "gen": gen})

# ---------------------------------------------------------------- exam papers (per chapter, built from the question bank)
def chapter_paper(n, qb):
    c = BYN[n]
    code = f"ER{nn(n)}"
    mcq = [q for q in qb if q["type"] == "mcq"][:15]
    written = [q for q in qb if q["type"] != "mcq"]
    gen = [g for g in GEN if g.get("chapter") == n and not g.get("choices")]
    if len(mcq) + len(written) + len(gen) < 4:
        return None
    paper_rel = f"{c['folder']}/{nn(n)} Exam Paper.md"
    ms_rel = f"{c['folder']}/{nn(n)} Mark Scheme.md"
    qs, msA, msB, num = [], [], [], 0
    lines = ["## Section A", "You should spend a maximum of 20 minutes on this section."]
    for q in mcq:
        num += 1
        qtext = re.sub(r"\s*\[1\]\s*$", "", q["q"])
        lines.append(f'<span class="xq">{num}</span> {qtext}')
        lines.append("> [!mcq|c2]\n" + "\n".join(f"> - **{'ABCD'[i]}** {o}" for i, o in enumerate(q["options"][:4])))
        lines.append('<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>')
        qs.append([num, 1])
        msA.append(f"| {num} | {q['answer']} | 1 | AO1.1 | {(q['ms'][0] if q['ms'] else '').replace('|', '/')} |")
    lines.append("## Section B")
    target = 100 - len(mcq)
    total_b = 0
    pool = written[:]
    # group written questions three at a time into multi-part questions; then generated calculations
    groups = []
    while pool and total_b < target:
        grp = []
        while pool and len(grp) < 3 and total_b < target:
            q = pool.pop(0)
            grp.append(q); total_b += q["marks"]
        groups.append(grp)
    gi = 0
    while total_b < target and gi < len(gen):
        grp = []
        for g in gen[gi:gi + 3]:
            grp.append({"q": g["q"] + (("\n" + g["fig"]) if g.get("fig") else ""), "marks": 2, "ms": [f"correct method / substitution ✓", f"{g['ans']} ✓"], "guidance": "ALLOW answers within 1% and ecf from an earlier slip.", "calc": g})
            total_b += 2
        gi += 3
        groups.append(grp)
    for grp in groups:
        num += 1
        lines.append(f'<span class="xq">{num}</span> Answer all parts.')
        sub = 0
        msB.append(f"### Question {num}\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|")
        for k, q in enumerate(grp):
            letter = "abcdefgh"[k]
            qt = re.sub(r"\s*\[\d+\]\s*$", "", q["q"])
            lines.append(f'<span class="xp">({letter})</span> {qt} <span class="xm">[{q["marks"]}]</span>\n> [!answerlines|3]\n>')
            ans = " <br> ".join(m.replace("|", "/") for m in q["ms"])
            ao = "AO2.8" if q.get("calc") or q.get("type") == "calc" else "AO1.2"
            msB[-1] += f"\n| {num} ({letter}) | {ans} | {q['marks']} | {ao} | {q.get('guidance', '').replace('|', '/')} |"
            sub += q["marks"]
        qs.append([num, sub])
    total = sum(m for _, m in qs)
    mins = max(30, round(total * 1.35 / 5) * 5)
    head = "\n\n".join([
        fm(cssclasses=["oc-paper", "oc-site", "oc-exam", "oc-xpaper"], chapter=n, page="paper", paper=code, marks=total, type="paper", markscheme=f"{nn(n)} Mark Scheme", chapters=[n], tags=["oc/paper", f"oc/ch{nn(n)}"]),
        site("Chapters"), back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, f"Chapter {n}"]]), tabs(n, "Paper"),
        dvjs("openx", {"items": [[ms_rel, "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
        callout("paper", f"{code} · EngRev practice paper", f"**Chapter {n}: {c['title']}**\nTime allowed: **{mins // 60 and str(mins // 60) + ' h ' or ''}{mins % 60} min** · Total: **{total} marks**\n\n**Instructions**\n- Answer **all** the questions.\n- Section A: write the letter of the correct answer. Section B: answer in the spaces provided.\n- The number of marks for each question is shown in brackets [ ].\n- You may use a calculator and the [[Formula and Data Sheet]].\n\nWhen you finish, mark it with [[{nn(n)} Mark Scheme]] and log your score and mistakes in [[Exam Prep]]."),
        dvjs("timer", {"paper": paper_rel, "code": code, "mins": mins, "qs": qs}),
        dvjs("xmark", {"paper": paper_rel, "ms": ms_rel, "code": code, "marks": total}),
    ])
    write(paper_rel, head + "\n\n" + "\n\n".join(lines) + "\n")
    ms = "\n\n".join([
        fm(cssclasses=["oc-paper", "oc-site", "oc-exam", "oc-ms"], chapter=n, page="ms", paper=code, marks=total, type="ms", tags=["oc/ms", f"oc/ch{nn(n)}"]),
        site("Chapters"), back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, f"Chapter {n}"]]), tabs(n, "Paper"),
        dvjs("openx", {"items": [[paper_rel, "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
        callout("ms", f"{code} Mark Scheme · Chapter {n}: {c['title']}", f"Maximum mark **{total}**. AO1 = knowledge and understanding, AO2 = application, AO3 = analysis and evaluation.\n**ALLOW** = accept this alternative · **DO NOT ALLOW** = reject · **IGNORE** = neither credit nor penalise · **ecf** = error carried forward · **/** = alternative wording."),
        "## Section A\n\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|\n" + "\n".join(msA),
        "## Section B\n\n" + "\n\n".join(msB),
    ])
    write(ms_rel, ms + "\n")
    return {"code": code, "paper": paper_rel, "ms": ms_rel, "title": f"Chapter {n}: {c['title']}", "chapter": n, "marks": total, "chapters": [n]}

# ---------------------------------------------------------------- hubs and templates
def tmpl(rel):
    s = rd(os.path.join(T, "templates", rel))
    s = s.replace("[[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]]", "[[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]]")
    s = s.replace("OrgChem", "EngRev")
    return s

def set_subnav(s, new):
    return re.sub(r"> \[!subnav\]\n> .*", "> [!subnav]\n> " + new, s)

TRAINERS_SUB = lambda act: " ".join(f"**{l}**" if l == act else f"[[{p}|{l}]]" for p, l in [("Trainers", "Overview"), ("Spaced Review", "Spaced Review"), ("Mock Exams", "Mock Exams"), ("Build the Derivation", "Build the Derivation"), ("Redo Mistakes", "Redo Mistakes"), ("Daily 10", "Daily 10"), ("Question Bank", "Questions"), ("Chapter Questions", "Chapter Qs"), ("Numeric Drill", "Numeric Drill"), ("Flashcard Flip", "Flip")])
EXAMS_SUB = lambda act: " ".join(f"**{l}**" if l == act else f"[[{p}|{l}]]" for p, l in [("Exam Prep", "Overview"), ("Past Papers", "Past Papers"), ("University Papers", "Uni Papers"), ("Mini Papers", "Mini Papers"), ("Revision Planner", "Planner"), ("Spec Checklist", "Spec"), ("Mistake Log", "Mistake Log")])
LOOKUP_SUB = lambda act: " ".join(f"**{l}**" if l == act else f"[[{p}|{l}]]" for p, l in [("Look Up", "Overview"), ("Spec Checklist", "Spec"), ("Formula and Data Sheet", "Data Sheet"), ("Data Book", "Data Book"), ("Engineering Data Sheet", "Exam Sheet"), ("Compare Tables", "Compare"), ("Glossary", "Glossary"), ("Command Words", "Command Words"), ("Units and Conversions", "Units")])

EXPLORE_SUB = lambda act: " ".join(f"**{l}**" if l == act else f"[[{p}|{l}]]" for p, l in [("Explore", "Overview"), ("3D Models", "3D Models"), ("Chapter Mind Maps", "Mind Maps"), ("History Timeline", "History"), ("Study Ambience", "Ambience"), ("Look and Feel", "Settings")])

def cards(items):
    return dvjs("cards", {"items": items})

def hubs(stats):
    q, nc, ng = stats["qbank"], stats["cards"], stats["chq"]
    # Chapters
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-hub"], tags=["oc/hub"]), site("Chapters"), back([["00 Home", "⌂ Home"], [None, "Chapters"]]),
        "> [!subnav]\n> **Overview** [[All Definitions|Definitions]] [[All Equations|Equations]] [[Derivation Index|Derivations]] [[Glossary|Glossary]]",
        "# Chapters", f"> [!lede]\n> {len(CHAPTERS)} chapters from {len(BOOKS)} free textbooks. Pick a branch, then a chapter.",
        dvjs("chapters", {"parts": PARTS, "fields": FPARTS}),
        "## Across all chapters", cards([["All Definitions", "📖", "Every definition"], ["All Equations", "🧮", "Every formula"], ["Derivation Index", "✍️", f"{stats['derivations']} derivations and methods"], ["Glossary", "🔤", f"{stats['gloss']} terms A–Z"], ["Sources", "📚", f"The {len(BOOKS)} textbooks and their licences"]]),
        pagefoot()])
    write("Chapters.md", s + "\n")
    # Trainers (AstroPhys / OrgChem layout: 40 trainers, ten for each way of revising)
    from trdata import TRAINERS, GROUPS
    pools = dict(stats.get("tr_counts", {}), glossary=stats["gloss"], qbank=stats["qbank"], chq=stats["chq"], paper=stats["pastpapers"] + stats["papers"] + stats["unipapers"], mini=stats["minis"])
    TR_ROWS = [[k, page, icon, d, gg, pools.get(k, 0)] for k, page, icon, d, gg, sc in TRAINERS]
    parts = [fm(cssclasses=["oc-wide", "oc-site", "oc-hub"], tags=["oc/hub"]), site("Trainers"), back([["00 Home", "⌂ Home"], [None, "Trainers"]]),
        "> [!subnav]\n> " + TRAINERS_SUB("Overview"),
        dvjs("zenprac", {"trainers": TR_ROWS, "counts": {"cards": stats["cards"], "qbank": stats["qbank"], "papers": stats["pastpapers"] + stats["papers"] + stats["unipapers"], "minis": stats["minis"], "trainers": stats["trainers"]}}),
        "## Review", cards([["Spaced Review", "🔁", "Terms, formulas and misses, spaced"], ["Mock Exams", "⏱️", "Timed, auto-marked, grade estimate"], ["Build the Derivation", "✍️", "Put each derivation in order"], ["Redo Mistakes", "♻️", "Everything you got wrong, spaced out"]])]
    parts += ["## Chapter by chapter · 40 per chapter", "> [!lede]\n> Every chapter's Trainers tab has its own 40 quick rounds built from that chapter alone.", dvjs("ctrain", {"hub": True}),
              "## Endless generators", cards([["All Trainers", "🎯", f"{stats['trainers']} generators, endless questions"]] + [[f"{FIELD[f][1]} Trainers", FIELD[f][3], f"{stats['tr_by_field'].get(f, 0)} trainers"] for f, *_ in FIELDS]),
              pagefoot()]
    s = "\n\n".join(parts)
    write("Trainers.md", s + "\n")
    # Look Up
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-hub"], tags=["oc/hub"]), site("Look Up"), back([["00 Home", "⌂ Home"], [None, "Look Up"]]),
        "> [!subnav]\n> " + LOOKUP_SUB("Overview"), "# Look Up", "> [!lede]\n> Reference pages for when you need a fact, a formula or a comparison quickly.",
        cards([["Spec Checklist", "✅", "Every book section, red/yellow/green"], ["Formula and Data Sheet", "📋", "Every formula on one page"], ["Data Book", "📊", "Constants, materials, electrical data, atmosphere"], ["Engineering Data Sheet", "🧾", "The sheet allowed in every paper"], ["Compare Tables", "⚖️", "Side-by-side comparisons"],
               ["Glossary", "🔤", f"{stats['gloss']} terms A–Z"], ["Units and Conversions", "📏", "SI, imperial, prefixes"], ["Command Words", "📝", "What each one asks"], ["Engine Systems", "✈️", "Powerplant systems at a glance"],
               ["Circuit Laws", "⚡", "Ohm, Kirchhoff, Thévenin"], ["Structural Formulas", "🏗️", "Beams, trusses, columns"], ["Robot Kinematics", "🤖", "Frames, FK, IK, Jacobians"], ["SOLIDWORKS Commands", "📐", "Every tool the book uses"], ["Sources", "📚", f"The {len(BOOKS)} textbooks"]]),
        pagefoot()])
    write("Look Up.md", s + "\n")
    # Exam Prep
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site"], tags=["oc/exam-prep"]), site("Exam Prep"), back([["00 Home", "⌂ Home"], [None, "Exam Prep"]]),
        "> [!subnav]\n> " + EXAMS_SUB("Overview"), "# Exam Prep", f"> [!lede]\n> {stats['pastpapers']} past papers, {stats['papers']} chapter papers, {stats['unipapers']} university papers and {stats['minis']} mini papers",
        callout("about", "How this page works", "Type your answers straight into any paper: each part is auto-marked against the mark scheme, you can change any mark (or self-mark), and the total fills itself in. Press Save to log it here. Then log what you dropped in the [[Mistake Log]]: it rebuilds the [[Missed Topics Deck]] automatically.", fold="-"),
        cards([["Past Papers", "📝", f"{stats['pastpapers']} full papers with mark schemes"], ["University Papers", "🎓", f"{stats['unipapers']} university papers + model answers"], ["Mini Papers", "⏱️", f"{stats['minis']} papers · 30 min, 30 marks"], ["Mock Exams", "⏱️", "Pick chapters + length, grade estimate"], ["Revision Planner", "🗓️", "Daily plan to a goal date"], ["Spec Checklist", "✅", "Red / yellow / green"], ["Engineering Data Sheet", "📋", "Allowed in every paper"]]),
        dvjs("decks", {"silent": True}), dvjs("xmark", {"summary": True}), dvjs("exam-prep", {"papers": "all"}),
        "## Decks\n- [[Missed Topics Deck]] – from your mistakes\n- [[Weekly Interleaved Deck]] – a new mix of chapters every week",
        pagefoot()])
    write("06 Exam Prep/Exam Prep.md", s + "\n")
    # Progress, Explore, 3D from templates with tweaks
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-hub"], tags=["oc/hub"]), site("Progress"), back([["00 Home", "⌂ Home"], [None, "Progress"]]),
        "> [!subnav]\n> **Overview** [[All-Time Stats|All Time]] [[Progress Report|This Week]] [[Quests and Records|Quests]] [[Badges|Badges]]",
        dvjs("decks", {"silent": True}), dvjs("game", {"silent": True}),
        dvjs("zenprog", {"trainers": TR_ROWS, "totals": {"qbank": stats["qbank"], "chq": stats["chq"], "chapters": len(CHAPTERS), "papers": stats["pastpapers"] + stats["papers"] + stats["unipapers"], "minis": stats["minis"]}}),
        "## This week's quests", dvjs("game", {"panel": "overview"}),
        pagefoot()])
    write("Progress.md", s + "\n")
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-hub", "oc-explore"], tags=["oc/hub"]), site("Explore"), back([["00 Home", "⌂ Home"], [None, "Explore"]]),
        "# Explore", "> [!lede]\n> Things to play with, look at and wonder about. Every page links back to the chapter where it is taught.",
        "## Labs", cards([[t, i, d.split(":")[0]] for t, m, i, sh, d, ch in __import__("astroport").LABS]),
        "## See and play", cards([["3D Models", "🧊", "Engines, beams, circuits and robots in 3D"], ["Chapter Mind Maps", "🕸️", "Each chapter on one page"], ["History Timeline", "📜", "From Watt to SOLIDWORKS"]]),
        "## Your space", cards([["Study Ambience", "🌙", "Calm full-screen focus mode"], ["Look and Feel", "🎨", "Accent colour, text size, width"], ["Focus Timer", "⏱️", "Timed sessions"]]),
        pagefoot()])
    write("Explore.md", s + "\n")
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-tool"], tags=["oc/3d"]), site("3D Models"), back([["00 Home", "⌂ Home"], [None, "3D Models"]]),
        "# 3D Models", "> [!lede]\n> Turn engines, structures, circuits and robots in 3D. Drag to rotate, scroll to zoom, and use the controls to play, slow down or step through. Every model has notes on what to notice and questions to explain it back.",
        dvjs("e3d", {}), pagefoot()])
    write("3D Models.md", s + "\n")

def study_tools():
    """Copy OrgChem's study tool pages, retargeting subnavs to EngRev's sections."""
    for rel in glob.glob(os.path.join(T, "templates", "**", "*.md"), recursive=True):
        r = os.path.relpath(rel, os.path.join(T, "templates"))
        if os.path.dirname(r) == "":
            continue  # hub pages are generated above
        if r.endswith("Exam Prep.md"):
            continue
        s = tmpl(r)
        name = os.path.basename(r)[:-3]
        if "> [!subnav]" in s:
            if re.search(r"\[\[Trainers\|Overview\]\]", s):
                s = set_subnav(s, TRAINERS_SUB(name if name != "Question Bank" else "Questions"))
            elif re.search(r"\[\[Explore\|Overview\]\]", s):
                s = set_subnav(s, EXPLORE_SUB({"Study Ambience": "Ambience", "Look and Feel": "Settings", "Chapter Mind Maps": "Mind Maps", "History Timeline": "History"}.get(name, "")))
            elif re.search(r"\[\[Look Up\|Overview\]\]", s):
                s = set_subnav(s, LOOKUP_SUB(name))
            elif re.search(r"\[\[Exam Prep\|Overview\]\]", s):
                lab = {"University Papers": "Uni Papers", "Mini Papers": "Mini Papers", "Revision Planner": "Planner", "Spec Checklist": "Spec", "Mistake Log": "Mistake Log"}.get(name, "")
                s = set_subnav(s, EXAMS_SUB(lab))
        s = s.replace("molecules", "formulas").replace("Molecules", "Formulas")
        write(r, s)


# ---------------------------------------------------------------- university-style papers
UNI_DIR = "06 Exam Prep/University Papers"
def uni_papers(qbank):
    """15 university-style papers: three per field (two halves of the field + one synoptic), 100 marks each, auto-markable."""
    import random
    out, k = [], 0
    for f, fname, book, icon in FIELDS:
        chs = [c["n"] for c in CHAPTERS if c["field"] == f]
        half = (len(chs) + 1) // 2
        groups = [("Part 1", chs[:half]), ("Part 2", chs[half:]), ("Synoptic", chs)]
        used = set()
        for gi, (label, gch) in enumerate(groups):
            k += 1
            rnd = random.Random(1000 + k)
            code = f"U{k:02d}"
            paper_rel, ms_rel = f"{UNI_DIR}/{code} University Paper.md", f"{UNI_DIR}/{code} Model Answers.md"
            pool = [q for q in qbank if q["chapter"] in gch and q["id"] not in used]
            hand = lambda q: not q["id"].startswith("g")
            # Section A: 15 MCQs, round-robin across chapters, hand-written first
            by = {n: [q for q in pool if q["chapter"] == n and q["type"] == "mcq"] for n in gch}
            for n in by:
                rnd.shuffle(by[n]); by[n].sort(key=lambda q: not hand(q))
            mcq, order = [], gch[:]
            rnd.shuffle(order)
            while len(mcq) < 15 and any(by[n] for n in order):
                for n in order:
                    if by[n] and len(mcq) < 15:
                        mcq.append(by[n].pop(0))
            # Section B: structured questions, one chapter per question, ~85 marks
            wr = {n: [q for q in pool if q["chapter"] == n and q["type"] != "mcq" and hand(q)] for n in gch}
            gen = {n: [q for q in pool if q["chapter"] == n and q["type"] == "calc" and not hand(q)] for n in gch}
            for n in gch:
                rnd.shuffle(wr[n]); rnd.shuffle(gen[n])
            groups_b, total_b, order = [], 0, gch[:]
            rnd.shuffle(order)
            while total_b < 85:
                progressed = False
                for n in order:
                    if total_b >= 85:
                        break
                    parts, sub = [], 0
                    while wr[n] and len(parts) < 3 and sub < 12:
                        q = wr[n].pop(0); parts.append(q); sub += q["marks"]
                    while gen[n] and len(parts) < 4 and sub < 8:
                        q = gen[n].pop(0); parts.append(q); sub += q["marks"]
                    if parts:
                        if total_b + sub > 85:  # trim the last question to land on 100
                            while parts and total_b + sub > 85:
                                sub -= parts.pop()["marks"]
                            if not parts:
                                continue
                        groups_b.append((n, parts)); total_b += sub; progressed = True
                if not progressed:
                    break
            if total_b < 85 and groups_b:  # top up to exactly 100 with a short item if one fits
                rem = 85 - total_b
                cands = [q for n in gch for q in wr[n] + gen[n] if q["marks"] <= rem]
                cands.sort(key=lambda q: -q["marks"])
                for q in cands:
                    if q["marks"] <= 85 - total_b:
                        groups_b.append((q["chapter"], [q])); total_b += q["marks"]
                        for n in gch:
                            if q in wr[n]: wr[n].remove(q)
                            if q in gen[n]: gen[n].remove(q)
                    if total_b >= 85:
                        break
            extra = [q for n in order for q in by[n]][:max(0, 85 - total_b)]
            mcq += extra  # still short of 100: a few more one-mark questions in Section A
            for q in mcq:
                used.add(q["id"])
            for _, parts in groups_b:
                for q in parts:
                    used.add(q["id"])
            # Section C: extension problems from the hand-written practice sets (not in the 100)
            ext = []
            for n in gch:
                ext += [(n, it) for it in practice_items(n) if it["k"] == "in"]
            rnd.shuffle(ext)
            ext = ext[:3]
            # ---- write the paper
            lines, qs, msA, msB, num = ["## Section A", f"You should spend a maximum of 20 minutes on this section. Each of the {len(mcq)} questions is worth 1 mark."], [], [], [], 0
            for q in mcq:
                num += 1
                qtext = re.sub(r"\s*\[1\]\s*$", "", q["q"])
                lines.append(f'<span class="xq">{num}</span> {qtext} <span class="xch">Ch {q["chapter"]}</span>')
                lines.append("> [!mcq|c2]\n" + "\n".join(f"> - **{'ABCD'[i]}** {o}" for i, o in enumerate(q["options"][:4])))
                lines.append('<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>')
                qs.append([num, 1])
                msA.append(f"| {num} | **{q['answer']}** | 1 | AO1.1 | {(q['ms'][0] if q['ms'] else '').replace('|', '/')} |")
            lines.append("## Section B\nAnswer **all** questions. Show your working: method marks are given even if the final answer is wrong (ecf).")
            for n, parts in groups_b:
                num += 1
                lines.append(f'<span class="xq">{num}</span> **{BYN[n]["short"] if BYN[n].get("short") else BYN[n]["title"]}** (Chapter {n})')
                msB.append(f"### Question {num} · Chapter {n}: {BYN[n]['title']}\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|")
                sub = 0
                for j, q in enumerate(parts):
                    letter = "abcdefgh"[j]
                    qt = re.sub(r"\s*\[\d+\]\s*$", "", q["q"])
                    lines.append(f'<span class="xp">({letter})</span> {qt} <span class="xm">[{q["marks"]}]</span>\n> [!answerlines|{min(8, 2 + q["marks"])}]\n>')
                    ans = " <br> ".join(m.replace("|", "/") for m in q["ms"])
                    ao = "AO2.8" if q["type"] == "calc" else ("AO3.1" if q["type"] in ("explain", "design") else "AO1.2")
                    msB[-1] += f"\n| {num} ({letter}) | {ans} | {q['marks']} | {ao} | {q.get('guidance', '').replace('|', '/')} |"
                    sub += q["marks"]
                qs.append([num, sub])
            total = sum(m for _, m in qs)
            msC = []
            if ext:
                lines.append("## Section C · University extension\nNot part of the marks or the timer. Answer in full sentences and full working, then compare with the model answers.")
                for j, (n, it) in enumerate(ext, 1):
                    body = it["md"].split("> [!mine]")[0].strip()
                    sol = it["md"][it["md"].find("> [!mine]"):].strip() if "> [!mine]" in it["md"] else ""
                    lines.append(f'<span class="xq">C{j}</span> *(Chapter {n}{": " + it["g"] if it["g"] else ""})* {body}\n> [!answerlines|6]\n>')
                    msC.append(f"### C{j} · Chapter {n}\n{body}\n\n" + sol.replace("> [!mine]- My solution", "> [!ms]- Model answer"))
            mins = 180 if total >= 95 else max(60, round(total * 1.8 / 5) * 5)
            title = f"{fname} · {label}"
            ch_txt = f"Chapters {gch[0]}–{gch[-1]}"
            head = "\n\n".join([
                fm(cssclasses=["oc-paper", "oc-site", "oc-exam", "oc-xpaper"], page="paper", paper=code, marks=total, type="unipaper", markscheme=f"{code} Model Answers", chapters=gch, tags=["oc/unipaper"]),
                site("Exam Prep"), back([["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [None, code]]),
                dvjs("openx", {"items": [[ms_rel, "Model answers", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
                callout("paper", f"{code} · University-style examination in {fname}", f"**{label}: {ch_txt}** · source: *{book}*\nDuration: **{mins // 60} h{(' ' + str(mins % 60) + ' min') if mins % 60 else ''}** · Sections A and B: **{total} marks** · Section C: extension (not in the total)\n\n**Instructions to candidates**\n- Answer **all** questions in Sections A and B.\n- **Section A** ({len(mcq)} marks): choose one answer for each question.\n- **Section B** ({total - len(mcq)} marks): structured questions. Show all working and state units.\n- **Section C**: longer university-level problems on the same material, for stretch.\n- The number of marks for each part is shown in brackets [ ]. Calculators and the [[Formula and Data Sheet]] are permitted.\n\nType your answers into the boxes: the paper marks itself against the [[{code} Model Answers|model answers]]. You can change any mark, or switch to self-marking."),
                dvjs("timer", {"paper": paper_rel, "code": code, "mins": mins, "qs": qs}),
                dvjs("xmark", {"paper": paper_rel, "ms": ms_rel, "code": code, "marks": total}),
            ])
            write(paper_rel, head + "\n\n" + "\n\n".join(lines) + "\n")
            ms = "\n\n".join([
                fm(cssclasses=["oc-paper", "oc-site", "oc-exam", "oc-ms"], page="ms", paper=code, marks=total, type="unimarkscheme", tags=["oc/unimarkscheme"]),
                site("Exam Prep"), back([["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [None, f"{code} Model Answers"]]),
                dvjs("openx", {"items": [[paper_rel, "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
                callout("ms", f"{code} Model Answers · {title}", f"Sections A and B: maximum **{total} marks**. Each ✓ is one mark.\n**ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.\nQuestions: [[{code} University Paper]]."),
                "## Section A\n\n| Question | Answer | Marks | AO | Reasoning |\n|---|---|---|---|---|\n" + "\n".join(msA),
                "## Section B\n\n" + "\n\n".join(msB),
            ] + (["## Section C · Extension model answers\n\n" + "\n\n".join(msC)] if msC else []))
            write(ms_rel, ms + "\n")
            out.append({"code": code, "paper": paper_rel, "ms": ms_rel, "title": title, "chapter": gch[0], "marks": total, "chapters": gch, "field": f})
    return out


# ---------------------------------------------------------------- Look Up pages, formula sheet and spec checklists
def strip_md(t):
    t = re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"\[\[([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"!\[\[[^\]]*\]\]", "", t)
    t = t.replace("**", "").replace("*", "")
    return t.strip()

def lookup_page(name, body, rel=None):
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-tool", "oc-site"], tags=["oc/lookup"]), site("Look Up"), back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, name]]),
        "> [!subnav]\n> " + LOOKUP_SUB({"Spec Checklist": "Spec", "Formula and Data Sheet": "Data Sheet", "Data Book Home": "Data Book", "Compare Tables": "Compare", "Units and Conversions": "Units"}.get(name, name)),
        body.strip(), pagefoot(["[[Look Up|← Back to Look Up]]"])])
    write(rel or f"08 Study Tools/{name}.md", s + "\n")

def lookup_pages():
    for p in sorted(glob.glob(os.path.join(T, "lookup", "*.md"))):
        lookup_page(os.path.basename(p)[:-3], rd(p))
    # Formula and Data Sheet: every chapter's equations, grouped by field, folded per chapter
    parts = ["# Formula and Data Sheet", "> [!lede]\n> Every formula from all 196 chapters, grouped by branch. Open a chapter to see its formulae; constants and material data are in the [[Data Book Home|Data Book]].",
             callout("about", "How this page works", "Each block is one chapter's formula list, taken from its Equations page. Use the search box on [[All Equations]] to find a formula by name. Values for g, E, ρ and so on are in the [[Data Book Home|Data Book]]; conversions are in [[Units and Conversions]].", fold="-")]
    for f, fname, book, icon in FIELDS:
        parts.append(f"## {icon} {fname}")
        for c in CHAPTERS:
            if c["field"] != f:
                continue
            eqs = parse_eqns(c["n"])
            if not eqs:
                continue
            body = "\n\n".join(f"**{name}**\n{b.strip()}" for name, b in eqs)
            parts.append(callout("sec", f"Ch {c['n']} · {c['title']} ({len(eqs)})", body, fold="-"))
    lookup_page("Formula and Data Sheet", "\n\n".join(parts))

def spec_data():
    """Course spec (learning outcomes from each chapter's Simple Notes) and Book spec (every section of each source)."""
    mods = []
    for c in CHAPTERS:
        n, body = c["n"], csec(n := c["n"], "simple")
        pts = []
        add = lambda t: pts.append({"id": f"{nn(n)}.{len(pts) + 1}", "text": t, "chapters": [n], "links": [{"ch": n, "t": c["title"]}]})
        for m in re.finditer(r"^## (.+?)\n(.*?)(?=^## |^> \[!mistake|\Z)", body, re.S | re.M):
            head = strip_md(m.group(1))
            if re.match(r"(?i)common mistakes|mistakes", head):
                continue
            bullets = [re.sub(r"^\d+\.\s*", "", strip_md(re.sub(r"^(- |\d+\. )", "", l))) for l in m.group(2).splitlines() if re.match(r"^(- |\d+\. )", l)]
            if len(bullets) >= 3 and re.match(r"(?i)(the )?(big|key|main) (ideas|points)|summary|key facts", head):
                for b in bullets:  # a list of key ideas: one spec point each
                    add(b)
            else:
                add(head + (": " + bullets[0] if bullets else ""))
        # the fuller explained sections added to Simple Notes: one outcome each, with its opening sentence
        for m in re.finditer(r"^### (.+?)\n(.*?)(?=^### |\Z)", csec(n, "explain"), re.S | re.M):
            para = next((strip_md(l) for l in m.group(2).splitlines() if l.strip() and not l.lstrip().startswith(("|", ">", "$", "-", "#"))), "") or next((strip_md(l.lstrip()[2:]) for l in m.group(2).splitlines() if l.lstrip().startswith("- ")), "")
            first = re.split(r"(?<=[.!?])\s", para, maxsplit=1)[0] if para else ""
            add(strip_md(m.group(1)) + (": " + (first if len(first) < 220 else first[:217] + "…") if first else ""))
        if pts:
            mods.append({"id": f"{FIELD[c['field']][3]} {nn(n)}", "title": c["title"], "verified": True, "points": pts})
    write("_Data/spec.json", {"source": "EngRev course specification (learning outcomes from each chapter's notes)", "verified": True, "modules": mods})
    chs = []
    srcs = {}
    for fp in sorted(glob.glob(os.path.join(T, "src", "*.json"))):
        try:
            data = json.load(open(fp))
        except ValueError:
            continue
        if isinstance(data, list) and data and isinstance(data[0], dict) and "sections" in data[0]:
            for x in data:
                if x.get("sections") and all(isinstance(sec, dict) and "lines" in sec for sec in x["sections"]):
                    srcs[x["n"]] = x
    for c in CHAPTERS:
        n, secs = c["n"], []
        if n in srcs:
            for k, sec in enumerate(srcs[n]["sections"], 1):
                lines = [strip_md(l) for l in sec["lines"] if not l.startswith("![[") and len(l) > 50]
                items = []
                for l in lines[:4]:
                    first = re.split(r"(?<=[.!?])\s", l, maxsplit=1)[0]
                    items.append({"t": first if len(first) < 90 else first[:87] + "…", "d": l if len(l) < 400 else l[:397] + "…", "id": f"{n}.{k}.{len(items) + 1}"})
                if items or sec["title"].strip():
                    secs.append({"id": f"{n}.{k}", "t": strip_md(sec["title"]), "items": items})
        else:
            for k, m in enumerate(re.finditer(r"^## (.+?)\n(.*?)(?=^## |\Z)", csec(n, "source"), re.S | re.M), 1):
                items = []
                for l in m.group(2).splitlines():
                    if l.startswith("- "):
                        d = strip_md(l[2:])
                        items.append({"t": d if len(d) < 90 else d[:87] + "…", "d": d, "id": f"{n}.{k}.{len(items) + 1}"})
                secs.append({"id": f"{n}.{k}", "t": strip_md(m.group(1)), "items": items})
        chs.append({"n": n, "t": c["title"], "secs": secs})
    write("_Data/book-spec.json", {"chapters": chs})

# ---------------------------------------------------------------- main
def tr_chapter(n, defs, eqs):
    """Everything the 40 trainers need from chapter n, including the AstroPhys-style kinds:
    why (Q :: A :: key; points), tf (S :: T/F :: reason), derivs (### name, start:, 1. step, goal:), order (### name, - step),
    oddone (a; b; c; d :: odd :: why), classify (### Title :: c1; c2, then item :: cat), cause (a :: b), mistakes (wrong :: right), teach."""
    def lines(k):
        return [l.strip() for l in csec(n, k).split("\n") if l.strip() and not l.strip().startswith("//")]
    def h3(k):
        return [(m.group(1).strip(), m.group(2)) for m in re.finditer(r"^### (.+?)\n(.*?)(?=^### |\Z)", csec(n, k), re.S | re.M)]
    C = {"title": BYN[n]["title"], "field": BYN[n]["field"], "defs": defs, "eqns": eqs, "cards": [(g, a, b) for g, cs in cards_for(n) for a, b in cs]}
    simple = csec(n, "simple")
    C["simple"] = simple
    C["source"] = csec(n, "source")
    m = re.search(r"> \[!oneline\][^\n]*\n> (.+)", simple)
    C["oneline"] = strip_md(m.group(1)) if m else ""
    C["notes"] = []
    for m in re.finditer(r"^## (.+?)\n(.*?)(?=^## |^> \[!mistake|\Z)", simple, re.S | re.M):
        bl = [strip_md(l[2:]) for l in m.group(2).splitlines() if l.startswith("- ")]
        if bl:
            C["notes"].append((re.sub(r"\s*\(.*?\)\s*$", "", m.group(1).strip()), bl))
    C["why"] = [(p + [""])[:3] for p in ([x.strip() for x in l.split("::")] for l in lines("why")) if len(p) >= 2]
    C["tf"] = []
    for l in lines("tf"):
        p = [x.strip() for x in l.split("::")]
        if len(p) >= 2 and p[1][:1].upper() in "TF":
            C["tf"].append((p[0], p[1][:1].upper() == "T", p[2] if len(p) > 2 else ""))
    C["derivs"] = []
    for name, body in h3("derivs"):
        st = re.search(r"^start:\s*(.+)$", body, re.M)
        gl = re.search(r"^goal:\s*(.+)$", body, re.M)
        steps = [re.sub(r"^\d+\.\s*", "", x).strip() for x in body.split("\n") if re.match(r"^\d+\.\s", x.strip())]
        if len(steps) >= 2:
            C["derivs"].append({"name": name, "start": st.group(1).strip() if st else "", "goal": gl.group(1).strip() if gl else "", "steps": steps})
    C["order"] = [(name, [x.strip()[2:].strip() for x in body.split("\n") if x.strip().startswith("- ")]) for name, body in h3("order")]
    C["order"] = [o for o in C["order"] if len(o[1]) >= 3]
    C["oddone"] = []
    for l in lines("oddone"):
        p = [x.strip() for x in l.split("::")]
        if len(p) >= 2:
            its = [x.strip() for x in p[0].split(";") if x.strip()]
            if p[1] in its and len(its) >= 3:
                C["oddone"].append((its, p[1], p[2] if len(p) > 2 else ""))
    C["classify"] = []
    for name, body in h3("classify"):
        if "::" not in name:
            continue
        t, cats = name.split("::", 1)
        cats = [x.strip() for x in cats.split(";") if x.strip()]
        its = [[x.strip() for x in l.split("::", 1)] for l in body.split("\n") if "::" in l]
        its = [i for i in its if i[1] in cats]
        if len(its) >= 4:
            C["classify"].append((t.strip(), cats, its))
    C["cause"] = [tuple(x.strip() for x in l.split("::", 1)) for l in lines("cause") if "::" in l]
    C["mistakes"] = [tuple(x.strip() for x in l.split("::", 1)) for l in lines("mistakes") if "::" in l]
    if not C["mistakes"]:
        m = re.search(r"> \[!mistake\][^\n]*\n((?:>.*\n?)+)", simple)
        C["mistakes"] = []
    C["teach"] = " ".join(lines("teach"))
    return C

def main():
    # clean generated markdown (keep figures and scripts)
    for p in glob.glob(os.path.join(V, "**", "*.md"), recursive=True):
        os.remove(p)
    for p in glob.glob(os.path.join(V, "_Data", "**", "*.json"), recursive=True):
        os.remove(p)
    chapters_json, glossary, qbank, papers = {}, [], [], []
    TRC = {}
    trainer_map = json.load(open(os.path.join(T, "trainer_map.json"))) if os.path.exists(os.path.join(T, "trainer_map.json")) else {}
    tot_cards = tot_chq = 0
    for c in CHAPTERS:
        n = c["n"]
        source_page(n)
        simple_page(n)
        ncards = flashcards_page(n)
        items = practice_items(n)
        practice_page(n, items)
        defs = defs_page(n)
        eqs = eqns_page(n)
        trainers_page(n, trainer_map.get(str(n), []))
        stats_page(n)
        ct_data(n, defs, eqs)
        TRC[n] = tr_chapter(n, defs, eqs)
        qb = parse_qbank(n)
        # generated multiple-choice and numeric items join the question bank as calc / mcq
        for j, g in enumerate([g for g in GEN if g.get("chapter") == n], 1):
            if g.get("choices"):
                qb.append({"id": f"g{nn(n)}-{j:03d}", "chapter": n, "topic": g["name"], "type": "mcq", "level": 1, "marks": 1, "q": g["q"] + " [1]", "options": g["choices"][:4], "answer": "ABCD"[g["choices"][:4].index(g["ans"])] if g["ans"] in g["choices"][:4] else "A", "ms": [g["ex"]], "guidance": "", "mech": None, "tags": [g["name"]], "title": c["title"]})
            else:
                qb.append({"id": f"g{nn(n)}-{j:03d}", "chapter": n, "topic": g["name"], "type": "calc", "level": 2, "marks": 2, "q": g["q"] + " [2]", "options": None, "answer": None, "ms": ["correct method / substitution ✓", f"{g['ans']} ✓"], "guidance": "ALLOW answers within 1%. " + re.sub(r"<[^>]+>", "", g["ex"])[:300], "mech": None, "tags": [g["name"]], "title": c["title"]})
        qbank += qb
        p = chapter_paper(n, [q for q in qb if not q["id"].startswith("g")] + [q for q in qb if q["id"].startswith("g") and q["type"] == "mcq"])
        if p:
            papers.append(p)
        for t, d in defs:
            glossary.append({"id": f"{nn(n)}-{re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')}", "chapter": n, "term": t, "def": d if len(d) < 400 else d[:397] + "…", "full": d, "link": f"{nn(n)} Definitions#{t}"})
        tot_cards += ncards
        tot_chq += len(items)
        chapters_json[str(n)] = {"title": c["title"], "folder": c["folder"], "field": c["field"], "book": c["book"], "mechanisms": 40, "trainers": 40, "generators": len(trainer_map.get(str(n), [])),
                                 "cards": ncards, "questions": len(items), "book_answers": 0, "my_solutions": len(items), "definitions": len(defs), "equations": len(eqs),
                                 "paper": bool(p), "simple": bool(csec(n, "simple").strip()), "built": BUILT,
                                 "srcsecs": _count(c["folder"], f"{nn(n)} Source Notes.md", r"^> \[!sec\]-? Read "), "simsecs": _count(c["folder"], f"{nn(n)} Simple Notes.md", r"^## ")}
    write("_Data/chapters.json", chapters_json)
    write("_Data/fields.json", [{"k": f, "name": nm, "book": bk, "icon": ic} for f, nm, bk, ic in FIELDS])
    write("_Data/qbank.json", qbank)
    write("_Data/glossary.json", glossary)
    write("_Data/papers.json", papers)
    uni = uni_papers(qbank)
    write("_Data/unipapers.json", uni)
    write("_Data/home.json", {"mechs": 0, "mols": 0, "tables": 0, "tablesOk": 0})
    for empty in ["mechanisms", "reagents", "reactions", "named", "molindex", "molcards", "spectro", "explore", "m3d-mols", "m3d-geo", "m3d-charges", "m3d-quiz", "mechanim", "mech-thumbs", "drills", "errors", "predict", "synth", "usynth", "uspec", "stereo", "tests", "mechwhy", "pericyclic", "databook"]:
        write(f"_Data/{empty}.json", [] if empty not in ("uspec", "databook", "explore") else {})
    mind = {}
    for c in CHAPTERS:
        n, body = c["n"], csec(c["n"], "simple")
        br = []
        for m in re.finditer(r"^## (.+?)\n(.*?)(?=^## |^> \[!mistake|\Z)", body, re.S | re.M):
            h = m.group(1).strip()
            pts = [strip_md(l[2:]) for l in m.group(2).splitlines() if l.startswith("- ")]
            leaves = re.findall(r"\[\[[^\]|]*\|([^\]]+)\]\]", m.group(2))
            leaves = list(dict.fromkeys(leaves))[:3] or [p[:40] for p in pts[:2]]
            br.append({"t": re.sub(r"\s*\(.*?\)\s*$", "", h), "h": h, "leaves": leaves, "pts": pts})
        fl = [x for x in CHAPTERS if x["field"] == c["field"]]
        i = [x["n"] for x in fl].index(n)
        links = [{"n": x["n"], "t": x["title"], "why": why} for x, why in ((fl[i - 1] if i else None, "the previous chapter in this field"), (fl[i + 1] if i + 1 < len(fl) else None, "the next chapter in this field")) if x]
        if br:
            mind[str(n)] = {"title": c["title"], "page": f"{nn(n)} Simple Notes", "branches": br, "links": links}
    motd = [{"name": g["term"], "blurb": g["def"], "ch": g["chapter"], "sdf": None} for g in glossary if len(g["def"]) > 40]
    write("_Data/explore.json", {"timeline": json.load(open(os.path.join(T, "timeline.json"))), "mind": mind, "motd": motd})
    trn = json.load(open(os.path.join(T, "src", "trainers_index.json"))) if os.path.exists(os.path.join(T, "src", "trainers_index.json")) else []
    stats = {"qbank": len(qbank), "cards": tot_cards, "chq": tot_chq, "gloss": len(glossary), "papers": len(papers), "unipapers": len(uni), "minis": 50,
             "trainers": len(trn), "tr_by_field": {f: sum(1 for t in trn if t["field"] == f) for f, *_ in FIELDS}}
    # the 40 trainers
    import trdata
    TR = trdata.build(TRC, qbank, GEN)
    for k, t in TR.items():
        write(f"_Data/tr/{k}.json", t)
    tr_counts = {k: len(t["items"]) for k, t in TR.items()}
    pool = {"qbank": len(qbank), "chq": tot_chq, "daily": None, "mini": 50, "mock": len(qbank), "paper": len(papers) + len(uni), "srs": len(glossary), "redo": None, "glossary": len(glossary)}
    write("_Data/trainers.json", [{"k": k, "i": i, "t": page, "p": page, "d": d, "g": g, "n": tr_counts.get(k, pool.get(k))} for k, page, i, d, g, sc in trdata.TRAINERS])
    for k, page, icon, d, g, sc in trdata.TRAINERS:
        if sc != "trainer":
            continue
        body = "\n\n".join([fm(cssclasses=["oc-wide", "oc-tool", "oc-site"], tags=["oc/study-tools"]), site("Trainers"), back([["00 Home", "⌂ Home"], ["Trainers", "Trainers"], [None, page]]),
            "> [!subnav]\n> " + TRAINERS_SUB(page if page in ("Build the Derivation", "Numeric Drill") else ("Flip" if page == "Flashcard Flip" else "")), f"# {page}",
            f"> [!lede]\n> {d} · {tr_counts.get(k, 0):,} in the pool · {g}", callout("about", "How this page works", TR[k]["about"], "-"),
            dvjs("trainer", {"id": k}), dvjs("keys"), pagefoot(["[[Trainers|← Back to Trainers]]"])])
        write(f"08 Study Tools/Trainers/{page}.md", body + "\n")
    stats["tr_counts"] = tr_counts
    print(json.dumps(tr_counts))
    import astroport
    stats["pp"] = astroport.run(sys.modules[__name__], TRC, qbank, stats)
    hubs(stats)
    study_tools()
    lookup_pages()
    spec_data()
    extra_pages(stats)
    manifest()
    print(json.dumps(stats))

def extra_pages(stats):
    # All Definitions / All Equations
    for kind, folder in (("Definitions", "02 Definitions"), ("Equations", "03 Equations")):
        s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site"], tags=[f"oc/{kind.lower()}"]), site("Chapters"), back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, f"All {kind}"]]),
            "> [!subnav]\n> [[Chapters|Overview]] " + ("**Definitions** [[All Equations|Equations]]" if kind == "Definitions" else "[[All Definitions|Definitions]] **Equations**") + " [[Glossary|Glossary]]",
            f"# All {kind}", f"> [!lede]\n> One chapter of {kind.lower()} at a time. Pick a chapter chip, or search every chapter at once.",
            dvjs("reference", {"kind": kind}), pagefoot(["[[Chapters|← Back to Chapters]]"])])
        write(f"{folder}/All {kind}.md", s + "\n")
    # Sources
    rows = "\n".join(f"| {FIELD[b['field']][1]} | {b['cite']} | {'word for word, with figures' if b['verbatim'] else 'notes in my own words'} |" for k, b in BOOKS.items())
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site"], tags=["oc/sources"]), site("Look Up"), back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, "Sources"]]),
        "# Sources", "> [!lede]\n> The free textbooks behind EngRev and how each one is used.",
        "| Field | Book | Source notes |\n|---|---|---|\n" + rows,
        callout("info", "Why two books are not copied", "Rajan and Modern Robotics are copyrighted and do not allow copying, so their chapters have detailed notes in my own words with page references instead of the book's text. The FAA handbook is public domain, Lessons in Electric Circuits is CC BY and the NJIT book is CC BY-NC-SA, so those are reproduced word for word with their figures (NJIT material may not be used commercially)."),
        pagefoot()])
    write("08 Study Tools/Sources.md", s + "\n")
    # Glossary page
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site"], tags=["oc/glossary"]), site("Look Up"), back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, "Glossary"]]),
        "> [!subnav]\n> " + LOOKUP_SUB("Glossary"), "# Glossary", f"> [!lede]\n> {stats['gloss']} terms from every chapter, A–Z. Search, or quiz yourself in the [[Glossary Quiz]].",
        dvjs("reference", {"kind": "Definitions"}), pagefoot()])
    write("08 Study Tools/Glossary.md", s + "\n")
    # Field trainer pages + all trainers
    for f, name, book, em in FIELDS:
        s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-tool"], tags=["oc/trainers"]), site("Trainers"), back([["00 Home", "⌂ Home"], ["Trainers", "Trainers"], [None, f"{name} Trainers"]]),
            "> [!subnav]\n> " + TRAINERS_SUB("Generators"), f"# {em} {name} Trainers", "> [!lede]\n> Pick a trainer: every round is ten freshly generated questions with worked answers.",
            dvjs("etrain", {"field": f}), pagefoot(["[[All Trainers|← All trainers]]"])])
        write(f"08 Study Tools/{name} Trainers.md", s + "\n")
    s = "\n\n".join([fm(cssclasses=["oc-wide", "oc-site", "oc-tool"], tags=["oc/trainers"]), site("Trainers"), back([["00 Home", "⌂ Home"], ["Trainers", "Trainers"], [None, "All Trainers"]]),
        "> [!subnav]\n> " + TRAINERS_SUB("Generators"), "# All Trainers", f"> [!lede]\n> Every generator across all {len(FIELDS)} branches. Each round is ten fresh questions with worked answers.",
        dvjs("etrain", {}), pagefoot()])
    write("08 Study Tools/All Trainers.md", s + "\n")
    # Home
    home = rd(os.path.join(C, "home.md")) or default_home(stats)
    write("00 Home.md", home)

def default_home(stats):
    return "\n\n".join([fm(cssclasses=["oc-dash", "oc-site", "oc-home"], tags=["oc/home"]), site(None),
        dvjs("decks", {"silent": True}), dvjs("game", {"silent": True}), dvjs("zenhome"),
        "## Exam countdown", dvjs("countdown"),
        pagefoot()]) + "\n"

def manifest():
    files, hs, ss, fmd = [], [], [], {}
    for p in sorted(glob.glob(os.path.join(V, "**", "*"), recursive=True)):
        if os.path.isdir(p) or p.endswith("_manifest.json"):
            continue
        rel = os.path.relpath(p, V)
        b = open(p, "rb").read()
        files.append(rel); hs.append(hashlib.sha1(b).hexdigest()[:10]); ss.append(len(b))
        if rel.endswith(".md") and b.startswith(b"---"):
            head = b.split(b"\n---", 1)[0].decode("utf-8", "replace")
            d = {}
            for ln in head.split("\n")[1:]:
                if ":" in ln:
                    k, v = ln.split(":", 1)
                    try:
                        d[k.strip()] = json.loads(v.strip())
                    except Exception:
                        d[k.strip()] = v.strip()
            fmd[rel] = d
    json.dump({"files": files, "h": hs, "s": ss, "fm": fmd, "built": BUILT}, open(os.path.join(V, "_manifest.json"), "w"), ensure_ascii=False, separators=(",", ":"))

if __name__ == "__main__":
    main()
