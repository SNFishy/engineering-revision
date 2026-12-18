#!/usr/bin/env python3
"""Build tools/chapters.json (global chapter list) and tools/books.json (extraction settings) from the PDFs' bookmarks."""
import json, re, pymupdf as fitz
B = "/tmp/books/"
books = {
 "faa": dict(pdf=B+"1 Mechanical & Aerospace - FAA AMT Handbook Powerplant.pdf", field="mech", verbatim=True,
   cite="FAA, *Aviation Maintenance Technician Handbook: Powerplant* (FAA-H-8083-32B). U.S. Government work, public domain."),
 "rajan": dict(pdf=B+"2 Civil & Structural - Rajan Intermediate Structural Analysis and Design.pdf", field="civil", verbatim=False,
   cite="S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied."),
 "lec": dict(pdf=B+"3 Electrical & Electronics - Lessons in Electric Circuits Vol 1 DC.pdf", field="elec", verbatim=True,
   cite="T. R. Kuphaldt, *Lessons in Electric Circuits*, Volume I (DC). CC BY 1.0."),
 "mr": dict(pdf=B+"4 Robotics - Modern Robotics Lynch and Park.pdf", field="robo", verbatim=False,
   cite="K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied."),
 "njit": dict(pdf=B+"5 CAD Handbook - Intro to CAD Using SOLIDWORKS (NJIT).pdf", field="cad", verbatim=True,
   cite="S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0."),
}
def lvl1(pdf):
    return [(t.strip(), p) for l, t, p in fitz.open(pdf).get_toc() if l == 1]
chapters, n = [], 0
def add(key, title, a, b, short=None):
    global n
    n += 1
    safe = re.sub(r'[\\/:*?"<>|#^\[\]]', "", title).replace("&", "and").strip()
    chapters.append(dict(n=n, book=key, field=books[key]["field"], title=title, short=short or title, start=a, end=b, folder=f"01 Chapters/{n:02d} {safe}"))
# FAA: "Chapter k" entries are paired with title entries
t = lvl1(books["faa"]["pdf"]); titles = [(x, p) for x, p in t if not x.startswith("Chapter")]
starts = [p for x, p in titles]
for i, (x, p) in enumerate(titles[:11]):
    add("faa", x.replace("&", "and"), p, starts[i + 1] - 1)
# Rajan chapters 1-9
t = lvl1(books["rajan"]["pdf"]); rj = [(x, p) for x, p in t]
rnames = {1: "Introduction to Structural Analysis and Design", 2: "Equilibrium, Determinacy and Statically Determinate Structures", 3: "Stresses, Materials and Design for Strength",
          4: "Deflections and Energy Methods", 5: "Statically Indeterminate Structures: Force and Slope-Deflection Methods", 6: "Matrix Structural Analysis and the Finite Element Method",
          7: "Modelling Structures for Computer Analysis", 8: "Structural Design and Optimisation", 9: "Code-Based Design of Steel and Concrete"}
for i, (x, p) in enumerate(rj):
    m = re.match(r"Chapter (\d)", x)
    if m and 1 <= int(m.group(1)) <= 9:
        k = int(m.group(1)); add("rajan", rnames[k], p, rj[i + 1][1] - 1)
# LEC 16 chapters
t = [(x, p) for x, p in lvl1(books["lec"]["pdf"]) if 11 <= p < 533]
def title_case(s):
    small = {"and", "of", "the", "in", "to"}
    w = s.strip().lower().replace("’", "'").split()
    out = [x if (i and x in small) else (x.upper() if x in ("rc", "l/r", "dc") else x.capitalize()) for i, x in enumerate(w)]
    return " ".join(out).replace("Ohm's", "Ohm's").replace("L/r", "L/R")
lec = sorted(t, key=lambda z: z[1])
for i, (x, p) in enumerate(lec):
    add("lec", title_case(x), p, (lec[i + 1][1] - 1) if i + 1 < len(lec) else 532)
# Modern Robotics: Preview .. Wheeled Mobile Robots
t = lvl1(books["mr"]["pdf"]); names = [x for x, p in t]
i0 = names.index("Preview"); i1 = names.index("Wheeled Mobile Robots")
for i in range(i0, i1 + 1):
    add("mr", t[i][0], t[i][1], t[i + 1][1] - 1)
# NJIT: numbered entries
t = [(x, p) for x, p in lvl1(books["njit"]["pdf"]) if re.match(r"^\d\d ", x)]
fix = {"Diagnal": "Diagonal", "Solidworks": "SOLIDWORKS", "SolidWorks": "SOLIDWORKS"}
for i, (x, p) in enumerate(t):
    nm = re.sub(r"^\d\d ", "", x)
    for a, b in fix.items(): nm = nm.replace(a, b)
    end = (t[i + 1][1] - 1) if i + 1 < len(t) else fitz.open(books["njit"]["pdf"]).page_count
    add("njit", nm.replace("&", "and"), p, end)
import sys; sys.path.insert(0, "tools"); import books2
books2.run(books, add)
books2.write_cfg(chapters)
json.dump({"books": books, "chapters": chapters}, open("tools/chapters.json", "w"), indent=1, ensure_ascii=False)
for c in chapters: print(c["n"], c["book"], c["start"], c["end"], c["title"])
