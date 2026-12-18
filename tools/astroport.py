"""Pages that bring EngRev in line with the AstroPhys vault: equations.json, per-chapter Derivations pages and the
Derivation Index, the 05 Data Sheets section with its Data Book, 40 full Past Papers with mark schemes, and the
Explore labs. Called from build.py main() with the build module so it can reuse its page helpers."""
import json, os, random, re

import engdata

PP_DIR = "06 Exam Prep/Past Papers"
DB_DIR = "05 Data Sheets/Data Book"
LABS = [("Engine Lab", "engine", "🔥", "Engines", "Otto and Brayton cycles: change compression ratio and heat input, watch efficiency and the p–V loop.", [1, 3, 6]),
        ("Flight Lab", "flight", "✈️", "Flight", "Lift, drag and propeller thrust: change speed, angle of attack and air density.", [8, 9]),
        ("Beam Lab", "beam", "🏗️", "Beams", "A loaded beam: move the load, change span and section, watch shear, moment and deflection.", [13, 14, 15]),
        ("Circuit Lab", "circuit", "⚡", "Circuits", "Series and parallel resistors, dividers and an RC charging curve, live.", [22, 25, 26, 36]),
        ("Robot Arm Lab", "arm", "🤖", "Robot arm", "A planar 2R arm: drag the target, see both IK solutions, the Jacobian and singularities.", [40, 41, 42]),
        ("Control Lab", "control", "🎛️", "Control", "PD control of a joint: tune Kp and Kd, watch overshoot, settling time and damping.", [47]),
        ("Gear and Spring Lab", "gear", "⚙️", "Gears", "Pulley and gear ratios, and spring stiffness from wire and coil sizes.", [56, 64])]


def run(B, TRC, qbank, stats):
    eqs = equations_json(B)
    n_der = derivations(B, TRC)
    data_sheets(B)
    pp = past_papers(B, qbank)
    labs(B)
    stats.update({"derivations": n_der, "pastpapers": len(pp), "equations": len(eqs), "minis": 50})
    return pp


# ---------------------------------------------------------------- equations.json (search, spaced review)
def equations_json(B):
    out = []
    for c in B.CHAPTERS:
        for name, body in B.parse_eqns(c["n"]):
            m = re.search(r"\$\$(.+?)\$\$", body, re.S)
            where = re.search(r"^(where .+)$", body, re.M | re.I)
            use = re.search(r"^(Use .+)$", body, re.M)
            out.append({"id": f"{c['n']}-" + re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"), "name": name, "chapter": c["n"], "latex": (m.group(1).strip() if m else body.split("\n")[0].strip("$ ")),
                        "where": where.group(1).strip() if where else "", "use": use.group(1).strip() if use else "", "page": f"{B.nn(c['n'])} Equations"})
    B.write("_Data/equations.json", out)
    return out


# ---------------------------------------------------------------- derivations
def derivations(B, TRC):
    idx = []
    total = 0
    for c in B.CHAPTERS:
        n = c["n"]
        ds = (TRC.get(n) or {}).get("derivs", [])
        parts = [B.ch_head(n, "Derivs", "derivations", " · Derivations", f"Every derivation and method in chapter {n}, step by step. Practise putting the steps in order in [[Build the Derivation]].")]
        if not ds:
            parts.append("*This chapter has no derivations: its methods are in the [[" + B.nn(n) + " Simple Notes|simple notes]] and the trainers.*")
        for d in ds:
            parts.append(f"## {d['name']}")
            if d["start"]:
                parts.append(B.callout("given", "Start", d["start"]))
            parts.append("\n".join(f"{i}. {s}" for i, s in enumerate(d["steps"], 1)))
            if d["goal"]:
                parts.append(B.callout("result", "Result", d["goal"]))
        parts.append(B.pagefoot([f"[[{B.nn(n)} Simple Notes|← Simple notes]]", "[[Derivation Index|All derivations]]"]))
        B.write(f"{c['folder']}/{B.nn(n)} Derivations.md", "\n\n".join(parts) + "\n")
        if ds:
            idx.append(f"## Chapter {n} · {c['title']}")
            idx.append("\n".join(f"- [[{B.nn(n)} Derivations#{d['name']}|{d['name']}]]" + (f" → {d['goal']}" if d["goal"] else "") for d in ds))
            total += len(ds)
    s = "\n\n".join([B.fm(cssclasses=["oc-wide", "oc-site"], tags=["oc/derivations"]), B.site("Chapters"),
                     B.back([["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [None, "Derivation Index"]]),
                     "> [!subnav]\n> [[Chapters|Overview]] [[All Definitions|Definitions]] [[All Equations|Equations]] **Derivations**",
                     "# Derivation Index", f"> [!lede]\n> All {total} derivations and modelling methods, chapter by chapter. Practise them in [[Build the Derivation]].",
                     *idx, B.pagefoot(["[[Chapters|← Back to Chapters]]"])])
    B.write("04 Derivations/Derivation Index.md", s + "\n")
    return total


# ---------------------------------------------------------------- 05 Data Sheets
DB_PAGES = [("Constants and Units", "Constants"), ("Materials", "Materials"), ("Electrical Data", "Electrical"), ("Components and Commands", "Components"), ("Standard Atmosphere", "Atmosphere")]


def _db_sub(act):
    return "> [!subnav]\n> " + " ".join(f"**{l}**" if l == act else f"[[{p}|{l}]]" for p, l in [("Data Book", "Overview")] + DB_PAGES)


def _sheet(B, rel, title, crumbs, sub, lede, body, about=None):
    parts = [B.fm(cssclasses=["oc-wide", "oc-site", "oc-datasheet"], tags=["oc/databook"]), B.site("Look Up"), B.back(crumbs), sub, f"# {title}", f"> [!lede]\n> {lede}"]
    if about:
        parts.append(B.callout("about", "How this page works", about, "-"))
    parts += [body, B.pagefoot(["[[Data Book|← Data Book]]", "[[Look Up|Look Up]]"])]
    B.write(rel, "\n\n".join(parts) + "\n")


def _fmt(v):
    if isinstance(v, (int, float)):
        if v == 0:
            return "0"
        a = abs(v)
        if a >= 1e5 or a < 1e-3:
            m, e = f"{v:.3e}".split("e")
            return f"${float(m):g}\\times10^{{{int(e)}}}$"
        return f"{v:g}"
    return str(v)


def data_sheets(B):
    ABOUT = "Values are rounded, typical textbook figures collected for revision. Real materials vary with grade, temperature and treatment: always use the value given in a question when there is one."
    cr = lambda t: [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], ["Data Book", "Data Book"], [None, t]]
    # Constants and Units
    symx = lambda t: re.sub(r"_(.+)$", lambda m: "_{\\text{" + m.group(1) + "}}", t)
    rows = "\n".join(f"| {nm} | ${symx(sym)}$ | {lx} | {u} | {f'[[{B.nn(ch)} Simple Notes|{ch}]]' if ch else '—'} |".replace("$γ$", "$\\gamma$") for sym, nm, v, u, lx, ch in engdata.CONSTANTS)
    pre = "\n".join(f"| {nm} | {s} | $10^{{{e}}}$ |" for nm, s, e in engdata.SI_PREFIXES)
    conv = [("1 inch", "25.4 mm"), ("1 foot", "0.3048 m"), ("1 mile", "1.609 km"), ("1 nautical mile", "1.852 km"), ("1 pound-mass (lb)", "0.4536 kg"), ("1 pound-force (lbf)", "4.448 N"),
            ("1 psi", "6.895 kPa"), ("1 bar", "100 kPa"), ("1 atm", "101.325 kPa"), ("1 inHg", "3.386 kPa"), ("1 horsepower (hp)", "745.7 W"), ("1 BTU", "1055 J"), ("1 knot", "0.5144 m/s"),
            ("1 gallon (US)", "3.785 L"), ("°F to °C", "(°F − 32) × 5/9"), ("°C to K", "°C + 273.15"), ("1 rev/min", "2π/60 rad/s"), ("1 kWh", "3.6 MJ")]
    body = "## Physical and engineering constants\n| Quantity | Symbol | Value | Unit | Chapter |\n|---|---|---|---|---|\n" + rows
    body += "\n\n## SI prefixes\n| Prefix | Symbol | Factor |\n|---|---|---|\n" + pre
    body += "\n\n## Unit conversions\n| From | To SI |\n|---|---|\n" + "\n".join(f"| {a} | {b} |" for a, b in conv)
    _sheet(B, f"{DB_DIR}/Constants and Units.md", "Constants and Units", cr("Constants and Units"), _db_sub("Constants"), "Physical constants, SI prefixes and imperial conversions used across the five fields.", body, ABOUT)
    # Materials
    rows = "\n".join(f"| {m[0]} | {m[1]} | {m[2]} | {m[3]} | {m[4]} | {m[5]} | {m[6]} | {m[7]} |" for m in engdata.MATERIALS)
    body = "## Typical material properties\n| Material | E (GPa) | Density (kg/m³) | Yield (MPa) | UTS (MPa) | α (×10⁻⁶/K) | k (W/m K) | Notes |\n|---|---|---|---|---|---|---|---|\n" + rows
    spec = sorted(((m[0], m[1] / m[2] * 1000) for m in engdata.MATERIALS if m[1] and m[2]), key=lambda x: -x[1])[:10]
    body += "\n\n## Highest specific stiffness E/ρ\n| Material | E/ρ (MJ/kg) |\n|---|---|\n" + "\n".join(f"| {a} | {b:.1f} |" for a, b in spec)
    _sheet(B, f"{DB_DIR}/Materials.md", "Materials", cr("Materials"), _db_sub("Materials"), "Stiffness, density, strength and thermal properties of common engineering materials.", body, ABOUT)
    # Electrical data
    col = "\n".join(f"| {c.title()} | {i} | ×10^{i} |" for i, c in enumerate(engdata.RESISTOR_COLOURS))
    res = [("Silver", "1.59"), ("Copper", "1.68"), ("Gold", "2.44"), ("Aluminium", "2.65"), ("Tungsten", "5.6"), ("Iron", "9.7"), ("Nichrome", "110")]
    body = "## Resistor colour code\n| Colour | Digit | Multiplier |\n|---|---|---|\n" + col + "\n| Gold | — | ×0.1 (tolerance ±5%) |\n| Silver | — | ×0.01 (tolerance ±10%) |"
    body += "\n\n## Resistivity at 20 °C\n| Conductor | ρ (×10⁻⁸ Ω m) |\n|---|---|\n" + "\n".join(f"| {a} | {b} |" for a, b in res)
    body += "\n\n## E12 preferred values\n10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (times any power of ten)."
    body += "\n\n## Key relations\n| Relation | Formula |\n|---|---|\n| Ohm's law | $V = IR$ |\n| Power | $P = IV = I^2R = V^2/R$ |\n| Series | $R = R_1 + R_2 + \\dots$ |\n| Parallel | $1/R = 1/R_1 + 1/R_2 + \\dots$ |\n| Time constant | $\\tau = RC$ or $L/R$ |\n| Capacitor energy | $E = \\tfrac12CV^2$ |"
    _sheet(B, f"{DB_DIR}/Electrical Data.md", "Electrical Data", cr("Electrical Data"), _db_sub("Electrical"), "Colour codes, resistivities, preferred values and the core circuit relations.", body)
    # Components
    rows = "\n".join(f"| {a} | {b} | [[{B.nn(ch)} Simple Notes|{ch}]] |" for a, b, ch in engdata.COMPONENTS)
    body = "## Components, features and commands\n| Item | What it does | Chapter |\n|---|---|---|\n" + rows
    _sheet(B, f"{DB_DIR}/Components and Commands.md", "Components and Commands", cr("Components and Commands"), _db_sub("Components"), "Engine parts, electrical components, robot hardware and SOLIDWORKS features in one table.", body)
    # Standard atmosphere
    atm = []
    for h in range(0, 11001, 1000):
        T = 288.15 - 0.0065 * h
        p = 101325 * (T / 288.15) ** 5.2559
        atm.append(f"| {h:,} | {h * 3.281:,.0f} | {T - 273.15:.1f} | {p / 1000:.1f} | {p / (287 * T):.3f} |")
    body = "## International Standard Atmosphere (troposphere)\n| Altitude (m) | Altitude (ft) | T (°C) | p (kPa) | ρ (kg/m³) |\n|---|---|---|---|---|\n" + "\n".join(atm)
    body += "\n\nComputed from $T = 288.15 - 0.0065h$ and $p = 101.325\\,(T/288.15)^{5.256}$ kPa, with $\\rho = p/RT$."
    _sheet(B, f"{DB_DIR}/Standard Atmosphere.md", "Standard Atmosphere", cr("Standard Atmosphere"), _db_sub("Atmosphere"), "Temperature, pressure and density with height, for engine and flight calculations.", body)
    # Data Book overview
    cards = [["Constants and Units", "📏", "g, R, γ, prefixes, conversions"], ["Materials", "🧱", f"{len(engdata.MATERIALS)} materials: E, ρ, yield, UTS"], ["Electrical Data", "⚡", "Colour code, resistivity, E12"],
             ["Components and Commands", "🧩", f"{len(engdata.COMPONENTS)} parts and features"], ["Standard Atmosphere", "🌍", "T, p, ρ with altitude"]]
    s = "\n\n".join([B.fm(cssclasses=["oc-wide", "oc-site", "oc-hub"], tags=["oc/databook"]), B.site("Look Up"), B.back([["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, "Data Book"]]), _db_sub("Overview"),
                     "# Data Book", "> [!lede]\n> Reference tables for calculations, plus the two data sheets you can use in papers.", B.cards(cards),
                     "## Data sheets", B.cards([["Engineering Data Sheet", "📋", "The sheet allowed in every paper"], ["Formula and Data Sheet", "🧮", "Every formula, chapter by chapter"]]), B.pagefoot(["[[Look Up|← Look Up]]"])])
    B.write("05 Data Sheets/Data Book.md", s + "\n")
    # Engineering Data Sheet: short exam sheet
    keys = {"mech": ["Ideal gas law", "Otto cycle efficiency", "Thermal efficiency", "Lift equation", "Brake horsepower"], "civil": ["Bending stress", "Axial stress", "Euler buckling", "Hooke's law"],
            "elec": ["Ohm's law", "Power", "Voltage divider", "Time constant"], "robo": ["Grübler", "2R forward kinematics", "Diff-drive"], "cad": []}
    eqs = json.load(open(os.path.join(B.V, "_Data", "equations.json")))
    out = []
    for f, fname, book, icon in B.FIELDS:
        sel = [e for e in eqs if B.BYN[e["chapter"]]["field"] == f]
        pick = [e for e in sel if any(k.lower() in e["name"].lower() for k in keys[f])] or sel[:6]
        pick = (pick + [e for e in sel if e not in pick])[:8]
        if pick:
            out.append(f"## {icon} {fname}\n| Quantity | Formula |\n|---|---|\n" + "\n".join("| " + e['name'] + " | $" + e['latex'].replace('|', '\\vert ') + "$ |" for e in pick))
    _sheet(B, "05 Data Sheets/Engineering Data Sheet.md", "Engineering Data Sheet", [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [None, "Engineering Data Sheet"]], _db_sub(""),
           "The formulae and constants you may use in every Past Paper and mini paper.", "\n\n".join(out) + "\n\nConstants: [[Constants and Units]]. Materials: [[Materials]].")


# ---------------------------------------------------------------- 40 past papers
def past_papers(B, qbank):
    rnd = random.Random(2026)
    out, used = [], set()
    k = 0
    for f, fname, book, icon in B.FIELDS:
        chs = [c["n"] for c in B.CHAPTERS if c["field"] == f]
        for j in range(8):
            k += 1
            code = f"PP{k:02d}"
            pick = sorted(rnd.sample(chs, min(len(chs), 8)))
            p = _paper(B, code, f"{fname} · Past Paper {j + 1}", pick, [q for q in qbank if q["chapter"] in pick], used, rnd)
            if p:
                p["field"] = f
                out.append(p)
    B.write("_Data/pastpapers.json", out)
    rows = {}
    for p in out:
        rows.setdefault(p["field"], []).append(f"| [[{PP_DIR}/{p['code']} Past Paper\\|{p['code']} · {p['title']}]] | {p['marks']} | {', '.join(map(str, p['chapters']))} | [[{PP_DIR}/{p['code']} Mark Scheme\\|Mark scheme]] |")
    tabl = "\n\n".join(f"## {icon} {fname}\n| Paper | Marks | Chapters | Mark scheme |\n|---|---|---|---|\n" + "\n".join(rows.get(f, [])) for f, fname, book, icon in B.FIELDS)
    s = "\n\n".join([B.fm(cssclasses=["oc-wide", "oc-site", "oc-pplist"], tags=["oc/exam-prep"]), B.site("Exam Prep"), B.back([["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], [None, "Past Papers"]]),
                     "> [!subnav]\n> " + B.EXAMS_SUB("Past Papers"), "# Past Papers", f"> [!lede]\n> {len(out)} full papers written for this course, each with a full mark scheme",
                     B.callout("about", "How this page works", "Each field has eight full papers. Section A is multiple choice; Section B is structured questions across eight chapters of that field. Every paper is timed and auto-marked against its mark scheme; you can change any mark or mark it yourself. One-chapter papers are on each chapter's **Paper** tab, and longer [[University Papers]] have model answers.", "-"),
                     B.dvjs("exam-prep", {"papers": "all", "src": "past"}), tabl, B.pagefoot(["[[Exam Prep|← Exam Prep]]"])])
    B.write("06 Exam Prep/Past Papers.md", s + "\n")
    return out


def _paper(B, code, title, chs, pool, used, rnd):
    hand = lambda q: not q["id"].startswith("g")
    mcqs = [q for q in pool if q["type"] == "mcq" and q.get("options") and q["id"] not in used]
    rnd.shuffle(mcqs)
    mcqs.sort(key=lambda q: not hand(q))
    mcq, per = [], {}
    for q in mcqs:
        if len(mcq) >= 10:
            break
        if per.get(q["chapter"], 0) < 2:
            mcq.append(q); per[q["chapter"]] = per.get(q["chapter"], 0) + 1
    wr = [q for q in pool if q["type"] != "mcq" and q["id"] not in used and q.get("ms")]
    rnd.shuffle(wr)
    wr.sort(key=lambda q: not hand(q))
    by = {}
    for q in wr:
        by.setdefault(q["chapter"], []).append(q)
    groups, total_b = [], 0
    for n in chs:
        g = by.get(n, [])[:3]
        if g and total_b < 75:
            groups.append(g); total_b += sum(q["marks"] for q in g)
    if len(mcq) + len(groups) < 4:
        return None
    for q in mcq + [q for g in groups for q in g]:
        used.add(q["id"])
    paper_rel, ms_rel = f"{PP_DIR}/{code} Past Paper.md", f"{PP_DIR}/{code} Mark Scheme.md"
    lines, msA, msB, qs, num = ["## Section A", "You should spend a maximum of 15 minutes on this section."], [], [], [], 0
    for q in mcq:
        num += 1
        lines.append(f'<span class="xq">{num}</span> {re.sub(r"\s*\[1\]\s*$", "", q["q"])}')
        lines.append("> [!mcq|c2]\n" + "\n".join(f"> - **{'ABCD'[i]}** {o}" for i, o in enumerate(q["options"][:4])))
        lines.append('<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>')
        qs.append([num, 1])
        msA.append(f"| {num} | {q['answer']} | 1 | AO1.1 | {(q['ms'][0] if q['ms'] else '').replace('|', '/')} |")
    lines.append("## Section B")
    for g in groups:
        num += 1
        n = g[0]["chapter"]
        lines.append(f'<span class="xq">{num}</span> This question is about {B.BYN[n]["title"].lower()}. <span class="xch">ch {n}</span>')
        msB.append(f"### Question {num}\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|")
        sub = 0
        for i, q in enumerate(g):
            letter = "abcdefgh"[i]
            lines.append(f'<span class="xp">({letter})</span> {re.sub(r"\s*\[\d+\]\s*$", "", q["q"])} <span class="xm">[{q["marks"]}]</span>\n> [!answerlines|3]\n>')
            ao = "AO2.8" if q["type"] == "calc" else "AO1.2" if q["type"] in ("short", "mcq") else "AO3.1"
            msB[-1] += f"\n| {num} ({letter}) | {' <br> '.join(m.replace('|', '/') for m in q['ms'])} | {q['marks']} | {ao} | {q.get('guidance', '').replace('|', '/')} |"
            sub += q["marks"]
        qs.append([num, sub])
    total = sum(m for _, m in qs)
    mins = max(45, round(total * 1.3 / 5) * 5)
    crumbs = [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [None, code]]
    head = "\n\n".join([
        B.fm(cssclasses=["oc-paper", "oc-site", "oc-exam", "oc-xpaper"], page="paper", paper=code, marks=total, type="paper", markscheme=f"{code} Mark Scheme", chapters=chs, tags=["oc/paper"]),
        B.site("Exam Prep"), B.back(crumbs),
        B.dvjs("openx", {"items": [[ms_rel, "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
        B.callout("paper", f"{code} · EngRev practice paper", f"**{title}**\nTime allowed: **{mins // 60} h {mins % 60:02d} min** · Total: **{total} marks**\n\n**Instructions**\n- Answer **all** the questions.\n- Section A: write the letter of the correct answer. Section B: answer in the spaces provided.\n- The number of marks for each question is shown in brackets [ ].\n- Show your working in calculations and give units.\n- You may use a calculator and the [[Engineering Data Sheet]].\n\nWhen you finish, mark it with [[{code} Mark Scheme]] and log your score and mistakes in [[Exam Prep]]."),
        B.dvjs("timer", {"paper": paper_rel, "code": code, "mins": mins, "qs": qs}),
        B.dvjs("xmark", {"paper": paper_rel, "ms": ms_rel, "code": code, "marks": total})])
    B.write(paper_rel, head + "\n\n" + "\n\n".join(lines) + "\n")
    ms = "\n\n".join([
        B.fm(cssclasses=["oc-paper", "oc-site", "oc-exam", "oc-ms"], page="ms", paper=code, marks=total, type="ms", tags=["oc/ms"]),
        B.site("Exam Prep"), B.back(crumbs[:-1] + [[None, f"{code} Mark Scheme"]]),
        B.dvjs("openx", {"items": [[paper_rel, "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"}),
        B.callout("ms", f"{code} Mark Scheme · {title}", f"Maximum mark **{total}**. AO1 = knowledge and understanding, AO2 = application, AO3 = analysis and evaluation.\n**ALLOW** = accept this alternative · **DO NOT ALLOW** = reject · **IGNORE** = neither credit nor penalise · **ecf** = error carried forward · **/** = alternative wording."),
        "## Section A\n\n| Question | Answer | Marks | AO | Guidance |\n|---|---|---|---|---|\n" + "\n".join(msA),
        "## Section B\n\n" + "\n\n".join(msB)])
    B.write(ms_rel, ms + "\n")
    return {"code": code, "paper": paper_rel, "ms": ms_rel, "title": title, "chapter": None, "marks": total, "chapters": chs}


# ---------------------------------------------------------------- Explore labs
def lab_sub(act):
    return "> [!subnav]\n> " + " ".join(f"**{l}**" if l == act else f"[[{p}|{l}]]" for p, l in [("Explore", "Overview")] + [(t, s) for t, m, i, s, d, ch in LABS] + [("Chapter Mind Maps", "Mind Maps")])


def labs(B):
    for t, mode, icon, short, d, chs in LABS:
        taught = ", ".join(f"[[{B.nn(c)} Simple Notes|{c}]]" for c in chs)
        s = "\n\n".join([B.fm(cssclasses=["oc-wide", "oc-tool", "oc-explore", "oc-site"], tags=["oc/explore"]), B.site("Explore"), B.back([["00 Home", "⌂ Home"], ["Explore", "Explore"], [None, t]]),
                         lab_sub(short), f"# {t}", f"> [!lede]\n> {d} Change the numbers and watch the engineering.",
                         B.callout("about", "How this page works", f"Drag the sliders; every number on the page updates at once. Taught in chapter{'s' if len(chs) > 1 else ''} {taught}.", "-"),
                         B.dvjs("englab", {"mode": mode}), B.pagefoot(["[[Explore|← Back to Explore]]", "[[00 Home|⌂ Home]]"])])
        B.write(f"09 Explore/{t}.md", s + "\n")
