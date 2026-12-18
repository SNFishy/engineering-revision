"""Second wave of free textbooks (December 2026): more branches of engineering.
Called from make_chapters.py after the first five books. Adds books and chapters, and the extraction
settings for each book to tools/books.json. Every book here allows copying with attribution
(CC BY, CC BY-NC-SA, or U.S. Government public domain), so source notes are the book's own text."""
import json, os, re
import pymupdf as fitz

B2 = "/tmp/books2/"
NEW_BOOKS = {
 "stat": dict(pdf=B2 + "statics_open_interactive.pdf", field="statics", verbatim=True,
   cite="D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0."),
 "up2": dict(pdf=B2 + "university_physics_v2_openstax.pdf", field="thermo", verbatim=True,
   cite="OpenStax, *University Physics Volume 2* (Ling, Sanny and Moebs). CC BY 4.0. Access for free at openstax.org."),
 "up1": dict(pdf=B2 + "university_physics_v1_openstax.pdf", field="thermo", verbatim=True,
   cite="OpenStax, *University Physics Volume 1* (Ling, Sanny and Moebs). CC BY 4.0. Access for free at openstax.org."),
 "aap": dict(pdf=B2 + "aero_performance_marchman.pdf", field="aero", verbatim=True,
   cite="J. F. Marchman III, *Aerodynamics and Aircraft Performance*, 3rd ed. (Virginia Tech Publishing). CC BY 4.0."),
 "amt": dict(pdf=B2 + "faa_amt_handbook_8083-31B.pdf", field="airframe", verbatim=True,
   cite="FAA, *Aviation Maintenance Technician Handbook: Airframe* (FAA-H-8083-31B). U.S. Government work, public domain."),
 "lac": dict(pdf=B2 + "kuphaldt_ac.pdf", field="ac", verbatim=True,
   cite="T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume II (AC). CC BY 1.0."),
 "lsemi": dict(pdf=B2 + "kuphaldt_semi.pdf", field="semi", verbatim=True,
   cite="T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume III (Semiconductors). CC BY 1.0."),
 "ldig": dict(pdf=B2 + "kuphaldt_digital.pdf", field="digital", verbatim=True,
   cite="T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume IV (Digital). CC BY 1.0."),
 "inst": dict(pdf=B2 + "kuphaldt_instrumentation.pdf", field="inst", verbatim=True,
   cite="T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0."),
 "am": dict(pdf=B2 + "additive_manufacturing_openstax.pdf", field="mfg", verbatim=True,
   cite="OpenStax, *Additive Manufacturing Essentials*. CC BY 4.0. Access for free at openstax.org."),
 "stats": dict(pdf=B2 + "statistics_openstax.pdf", field="stats", verbatim=True,
   cite="OpenStax, *Introductory Statistics 2e* (Illowsky and Dean). CC BY 4.0. Access for free at openstax.org."),
}

# extraction settings (see extract.py)
CFG = {
 "stat": {"body_size": 12, "body_fonts": ["LMRoman12", "LMRomanSlant12", "LMRomanDemi10", "CMR12"], "heading_fonts": ["LMRoman12-Bold"], "heading_min_delta": 2,
          "columns": 1, "header": 45, "footer": 50, "caption_re": "^Figure\\s*\\d+\\.\\d+", "caption_any_font": True, "gap": 10, "fig_min": [40, 16], "chapter_level": 1, "zoom": 1.6, "q": 64},
 "openstax": {"body_size": 8.2, "body_fonts": ["NotoSans", "STIX", "Noto"], "heading_fonts": ["RobotoSlab-Bold", "Roboto"], "heading_min_delta": 1.5,
          "columns": 1, "header": 40, "footer": 45, "caption_re": "^(Figure|FIGURE)\\s*\\d+\\.\\d+", "caption_any_font": True, "gap": 10, "fig_min": [40, 16], "chapter_level": 1, "zoom": 1.6, "q": 64,
          "body_range": [7.4, 9.0], "min_body_width": 40},
 "upx": {"body_size": 9, "body_fonts": ["IBMPlexSans", "STIX"], "heading_fonts": ["Mulish-Black", "Mulish-SemiBold", "Mulish-Bold"], "heading_min_delta": 1.5,
          "columns": 1, "header": 40, "footer": 45, "caption_re": "^(Figure|FIGURE)\\s*\\d+\\.\\d+", "caption_any_font": True, "gap": 10, "fig_min": [40, 16], "chapter_level": 1, "zoom": 1.6, "q": 64,
          "body_range": [7.2, 9.6], "min_body_width": 40},
 "aap": {"body_size": 9, "body_fonts": ["Lora", "CourierNew", "TimesNewRoman"], "heading_fonts": ["CormorantGaramond-Bold", "Lora-Bold"], "heading_min_delta": 2,
          "columns": 1, "header": 40, "footer": 52, "caption_re": "^(Figure|Table)\\s*\\d+\\.\\d+", "caption_any_font": True, "gap": 10, "fig_min": [40, 16], "chapter_level": 2, "zoom": 1.6, "q": 64,
          "body_range": [7.9, 9.6]},
 "amt": {"body_size": 10, "body_fonts": ["TimesNewRoman", "Times"], "heading_fonts": ["Arial-Bold", "Helvetica-Bold", "TimesNewRomanPS-BoldItal"], "heading_min_delta": 0.8,
          "columns": 2, "header": 38, "footer": 44, "caption_re": "^Figure\\s*\\d+-\\d+", "gap": 9, "fig_min": [45, 30], "chapter_level": 0, "zoom": 1.6, "q": 62},
 "kup": {"body_size": 10, "body_fonts": ["CenturySchL-Roma", "CenturySchL-Ital", "CenturySchL-Bold", "CenturySchL"], "heading_fonts": ["CenturySchL-Bold"], "heading_min_delta": 1.5,
          "columns": 1, "header": 112, "footer": 40, "caption_re": "^Figure\\s*\\d", "caption_any_font": True, "gap": 12, "fig_min": [30, 14], "chapter_level": 1, "zoom": 1.6, "q": 64,
          "body_range": [9.5, 10.6], "min_body_width": 15},
 "inst": {"body_size": 10, "body_fonts": ["CMR10", "CMSL10", "CMTI10", "CMBX10", "CMTT10"], "heading_fonts": ["CMBX12", "CMBX10"], "heading_min_delta": 1.5,
          "columns": 1, "header": 60, "footer": 40, "caption_re": "^Figure\\s*\\d", "caption_any_font": True, "gap": 10, "fig_min": [40, 16], "chapter_level": 1, "zoom": 1.5, "q": 60,
          "body_range": [9.5, 10.6], "min_body_width": 15},
}
for _c in CFG.values():
    _c["toc_prefix"] = True; _c["join_over_figs"] = True
BOOK_CFG = {"stat": "stat", "up2": "upx", "up1": "upx", "aap": "aap", "amt": "amt", "lac": "kup", "lsemi": "kup", "ldig": "kup", "inst": "inst", "am": "openstax", "stats": "openstax"}

def upper_title(s):
    small = {"and", "of", "the", "in", "to", "a", "an", "for", "or", "with", "by"}
    keep = {"AC": "AC", "DC": "DC", "PID": "PID", "PLC": "PLC", "FET": "FET", "IGFET": "IGFET", "BJT": "BJT", "D/A": "D/A", "A/D": "A/D", "R,": "R,", "L,": "L,", "C": "C", "RLC": "RLC"}
    out = []
    for i, w in enumerate(s.strip().split()):
        if w.upper() in keep: out.append(keep[w.upper()]); continue
        lw = w.lower()
        out.append(lw if (i and lw in small) else (lw[:2].upper() + lw[2:] if lw.startswith("(") else lw[:1].upper() + lw[1:]))
    return " ".join(out).replace("–", "-")

def run(books, add):
    for k, v in NEW_BOOKS.items():
        books[k] = v
    def lvl(pdf, L):
        return [(t.strip(), p) for l, t, p in fitz.open(pdf).get_toc() if l == L]
    # Statics: chapters 1-10 ("Introduction to Statics" .. "Moments of Inertia")
    t = lvl(books["stat"]["pdf"], 1)
    names = [x for x, p in t]; i0 = names.index("Introduction to Statics"); i1 = names.index("Moments of Inertia")
    for i in range(i0, i1 + 1):
        add("stat", t[i][0], t[i][1], t[i + 1][1] - 1)
    # Thermofluids: University Physics 2 ch 1-4, University Physics 1 ch 14
    t = lvl(books["up2"]["pdf"], 1)
    for i, (x, p) in enumerate(t):
        m = re.match(r"Chapter ([1-4]) (.+)", x)
        if m: add("up2", m.group(2), p, t[i + 1][1] - 1)
    t = lvl(books["up1"]["pdf"], 1)
    for i, (x, p) in enumerate(t):
        if x.startswith("Chapter 14 "): add("up1", x[11:], p, t[i + 1][1] - 1)
    # Aerodynamics and Aircraft Performance: chapters 1-9 (TOC level 2)
    t = lvl(books["aap"]["pdf"], 2)
    for i, (x, p) in enumerate(t):
        m = re.match(r"Chapter (\d+)\. (.+)", x)
        if m:
            end = t[i + 1][1] - 1 if i + 1 < len(t) else 240
            add("aap", m.group(2).replace("Glide", "Glide").replace("Guide", "Glide"), p, end)
    # FAA AMT Airframe: 17 chapters (flat TOC: "Chapter N" then the title)
    t = lvl(books["amt"]["pdf"], 1)
    chs = [(t[i + 1][0], p) for i, (x, p) in enumerate(t) if re.fullmatch(r"Chapter \d+", x)]
    last = fitz.open(books["amt"]["pdf"]).page_count
    for i, (x, p) in enumerate(chs):
        add("amt", {"Aircraft Systems": "Aircraft Instrument Systems"}.get(x.strip(), x).replace("&", "and").replace("  ", " "), p, (chs[i + 1][1] - 1) if i + 1 < len(chs) else last)
    # Kuphaldt AC, Semiconductors, Digital
    for key, stop in (("lac", "ABOUT THIS BOOK"), ("lsemi", "ELECTRON TUBES"), ("ldig", "ABOUT THIS BOOK")):
        t = [(x, p) for x, p in lvl(books[key]["pdf"], 1) if p > 6]
        t.sort(key=lambda z: z[1])
        for i, (x, p) in enumerate(t):
            if x.strip().upper() == stop: break
            if x.strip().upper() in ("ACTIVE FILTERS", "DC MOTOR DRIVES", "INVERTERS AND AC MOTOR DRIVES"): continue  # placeholder chapters
            add(key, upper_title(x), p, t[i + 1][1] - 1)
    # Industrial instrumentation: the core chapters
    want = ["Introduction to industrial instrumentation", "Instrumentation documents", "Discrete process measurement", "Relay control systems", "Programmable Logic Controllers",
            "Analog electronic instrumentation", "Pneumatic instrumentation", "Instrument calibration", "Continuous pressure measurement", "Continuous level measurement",
            "Continuous temperature measurement", "Continuous fluid flow measurement", "Control valves", "Closed-loop control", "Process dynamics and PID controller tuning",
            "Basic process control strategies", "Process safety and instrumentation"]
    t = lvl(books["inst"]["pdf"], 1)
    names = [x for x, p in t]
    for w in want:
        i = names.index(w)
        nm = upper_title(w).replace("Programmable Logic Controllers", "Programmable Logic Controllers (PLCs)")
        add("inst", nm, t[i][1], t[i + 1][1] - 1)
    # Additive Manufacturing Essentials: chapters 1-8
    t = lvl(books["am"]["pdf"], 1)
    for i, (x, p) in enumerate(t):
        m = re.match(r"Chapter (\d+) (.+)", x)
        if m: add("am", m.group(2), p, t[i + 1][1] - 1)
    # Introductory Statistics: chapters 1-13
    t = lvl(books["stats"]["pdf"], 1)
    for i, (x, p) in enumerate(t):
        m = re.match(r"Chapter (\d+) (.+)", x)
        if m: add("stats", m.group(2), p, t[i + 1][1] - 1)

def write_cfg(chapters):
    p = "tools/books.json"
    cfg = json.load(open(p)) if os.path.exists(p) else {}
    for k in NEW_BOOKS:
        c = dict(CFG[BOOK_CFG[k]])
        c["chapters"] = [x for x in chapters if x["book"] == k]
        cfg[k] = c
    json.dump(cfg, open(p, "w"), indent=1, ensure_ascii=False)
