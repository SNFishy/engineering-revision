"""The 40 trainers (AstroPhys / OrgChem layout): question pools for the generic trainer engine.
_Data/tr/<id>.json {title, mode, about, items}. Modes: mcq, speed, tf, type, cloze, numeric, order, classify, flip, mark."""
import random, re
from engdata import CONSTANTS, MATERIALS, SI_PREFIXES, RESISTOR_COLOURS, COMPONENTS

GROUPS = [
    ("Recall", "Get facts, definitions, equations and data to come back instantly."),
    ("Understanding", "Explain, connect, sort and sequence the ideas."),
    ("Calculation", "Use the equations with real numbers, units and orders of magnitude."),
    ("Exam Practice", "Exam-style questions, papers and mark schemes."),
]

# (k, page, icon, short description, group, script)
TRAINERS = [
    ("t-flip", "Flashcard Flip", "🃏", "Every card, think then flip", "Recall", "trainer"),
    ("glossary", "Glossary Quiz", "🔤", "Definition → term, typed", "Recall", "glossary"),
    ("t-define", "Define It", "📖", "Term → write the definition", "Recall", "trainer"),
    ("t-eqrecall", "Equation Recall", "🧮", "Name → pick the equation", "Recall", "trainer"),
    ("t-symbols", "Symbols and Units", "🔣", "What each symbol means", "Recall", "trainer"),
    ("t-constants", "Constants and Data", "📋", "Values off the data sheet", "Recall", "trainer"),
    ("t-bodies", "Materials and Components", "🔩", "Materials, parts, prefixes and codes", "Recall", "trainer"),
    ("t-cloze", "Fill the Gap", "✏️", "Type the missing word", "Recall", "trainer"),
    ("t-tf", "True or False", "⚖️", "Quick-fire statements", "Recall", "trainer"),
    ("t-speed", "Speed Round", "⚡", "As many as you can in 60 s", "Recall", "trainer"),
    ("t-why", "Explain Why", "🧠", "Written explanations, auto-marked", "Understanding", "trainer"),
    ("t-concept", "Concept Check", "💡", "Multiple choice on the ideas", "Understanding", "trainer"),
    ("t-oddone", "Odd One Out", "🧩", "Which doesn't belong, and why", "Understanding", "trainer"),
    ("t-classify", "Sort It", "🗂️", "Put each item in its group", "Understanding", "trainer"),
    ("t-order", "Put It in Order", "🔢", "Processes and sequences", "Understanding", "trainer"),
    ("t-cause", "Cause and Effect", "🔗", "What does this lead to?", "Understanding", "trainer"),
    ("t-mistake", "Spot the Mistake", "🔍", "Fix the wrong statement", "Understanding", "trainer"),
    ("t-higher", "Higher or Lower", "📊", "Compare materials and values", "Understanding", "trainer"),
    ("t-derive", "Build the Derivation", "✍️", "Put each derivation's steps in order", "Understanding", "trainer"),
    ("t-teach", "Teach It Back", "🗣️", "Explain a topic in your own words", "Understanding", "trainer"),
    ("t-numeric", "Numeric Drill", "🔢", "Every calculation, all chapters", "Calculation", "trainer"),
    ("t-kepler", "Engines and Thermodynamics", "🔥", "Power, cycles, gases and fuel", "Calculation", "trainer"),
    ("t-gravity", "Fluids, Flight and Dynamics", "✈️", "Flow, lift, motion and machines", "Calculation", "trainer"),
    ("t-tides", "Structures and Loads", "🏗️", "Beams, trusses, stress and soils", "Calculation", "trainer"),
    ("t-radiation", "Circuits and Electronics", "⚡", "Ohm, Kirchhoff, AC and components", "Calculation", "trainer"),
    ("t-interior", "Robots and Mechatronics", "🤖", "Kinematics, motors, sensors, control", "Calculation", "trainer"),
    ("t-plasma", "Design and CAD", "📐", "Volumes, mass, fits and tolerances", "Calculation", "trainer"),
    ("t-units", "Units and Conversions", "📏", "SI prefixes and imperial units", "Calculation", "trainer"),
    ("t-rearrange", "Rearrange It", "🔀", "Make the variable the subject", "Calculation", "trainer"),
    ("t-scaling", "Scaling Laws", "📈", "If this doubles, what happens?", "Calculation", "trainer"),
    ("qbank", "Question Bank", "❓", "Exam questions, typed + auto-marked", "Exam Practice", "qbank"),
    ("chq", "Chapter Questions", "📝", "Every chapter's practice questions", "Exam Practice", "chq"),
    ("daily", "Daily 10", "🌟", "10 mixed questions a day", "Exam Practice", "daily"),
    ("mini", "Mini Papers", "⏱️", "50 papers, 30 marks in 30 min", "Exam Practice", "mini"),
    ("mock", "Mock Exams", "🕐", "Timed, auto-marked, grade estimate", "Exam Practice", "mock"),
    ("paper", "Past Papers", "📄", "Chapter and university papers", "Exam Practice", "papers"),
    ("srs", "Spaced Review", "🔁", "Terms, formulas and misses, spaced", "Exam Practice", "srs"),
    ("redo", "Redo Mistakes", "♻️", "Everything you got wrong", "Exam Practice", "redo"),
    ("t-command", "Command Words", "🗝️", "What each exam word asks for", "Exam Practice", "trainer"),
    ("t-examiner", "Mark It Yourself", "🖊️", "Be the examiner: mark an answer", "Exam Practice", "trainer"),
]
assert len(TRAINERS) == 40 and all(sum(1 for t in TRAINERS if t[4] == g) == 10 for g, _ in GROUPS)

CALC_SETS = {
    "t-kepler": {"PLANK indicated horsepower", "Prony brake bhp", "Engine displacement", "Compression ratio", "Otto cycle efficiency", "Carnot efficiency", "Gas laws", "Energy and power",
                 "Shaft power", "Specific fuel consumption", "Engine heat and lubrication", "Ignition maths", "Fuel/air mixtures", "Thermal expansion", "Carburettor venturi"},
    "t-gravity": {"Bernoulli", "Continuity", "Hydrostatic pressure", "Mach number", "Reynolds number", "Lift equation", "Load factor in a turn", "Wing loading and aspect ratio", "Geometric pitch",
                  "Propeller efficiency", "SUVAT", "Momentum and impulse", "Rotational dynamics", "Natural frequency", "Gear trains", "Friction on a slope", "Resolve a force", "Moments about a point",
                  "Weight and balance (CG)"},
    "t-tides": {"Bending stress", "Direct stress", "Strain and extension", "Second moment of area", "Shaft torsion", "Factor of safety", "Fatigue and stress range"},
}

COMMAND_WORDS = [
    ("State", "Give a short answer with no explanation."), ("Define", "Give the precise meaning of a term."),
    ("Describe", "Say what happens or what something is like, step by step, without explaining why."), ("Explain", "Give reasons or causes: say why or how something happens."),
    ("Calculate", "Work out a number from given data, showing the working and giving units."), ("Estimate", "Work out an approximate value, using sensible assumptions and rounded values."),
    ("Derive", "Start from stated principles and show each algebraic step to reach the result."), ("Show that", "Prove the given result is correct, showing every step; the method earns the marks."),
    ("Sketch", "Draw an approximate graph or diagram showing the key features, shapes and labels, not to scale."), ("Suggest", "Apply what you know to an unfamiliar situation; more than one answer may be acceptable."),
    ("Compare", "Give similarities and differences between two things, point by point."), ("Evaluate", "Weigh up evidence or arguments and reach a supported judgement."),
    ("Discuss", "Present the key points for and against, with evidence, and reach a conclusion."), ("Outline", "Set out the main points briefly, without detail."),
    ("Justify", "Give evidence or reasons that support a statement or a choice."), ("Determine", "Find a value or answer, usually from data or a graph, by a definite method."),
    ("Design", "Propose a solution that meets the stated requirements, with sizes, materials or steps."), ("Identify", "Pick out or name something from information given."),
    ("Specify", "State precisely the values, tolerances or materials needed."), ("Analyse", "Break the problem into parts and work out how they affect the result."),
]

REARRANGE = [
    ("V = IR", "I", "I = \\frac{V}{R}", ["I = VR", "I = \\frac{R}{V}", "I = V - R"]),
    ("P = \\frac{V^2}{R}", "R", "R = \\frac{V^2}{P}", ["R = \\frac{P}{V^2}", "R = PV^2", "R = \\frac{V}{P}"]),
    ("P = I^2R", "I", "I = \\sqrt{\\frac{P}{R}}", ["I = \\frac{P}{R}", "I = \\sqrt{PR}", "I = \\frac{P}{R^2}"]),
    ("V_{out} = V_{in}\\frac{R_2}{R_1+R_2}", "R_2", "R_2 = \\frac{V_{out}R_1}{V_{in}-V_{out}}", ["R_2 = \\frac{V_{in}R_1}{V_{out}}", "R_2 = \\frac{V_{in}-V_{out}}{V_{out}R_1}", "R_2 = \\frac{V_{out}R_1}{V_{in}+V_{out}}"]),
    ("\\tau = RC", "C", "C = \\frac{\\tau}{R}", ["C = \\tau R", "C = \\frac{R}{\\tau}", "C = \\tau - R"]),
    ("E = \\tfrac12 CV^2", "V", "V = \\sqrt{\\frac{2E}{C}}", ["V = \\frac{2E}{C}", "V = \\sqrt{\\frac{E}{2C}}", "V = \\sqrt{2EC}"]),
    ("X_C = \\frac{1}{2\\pi fC}", "f", "f = \\frac{1}{2\\pi X_C C}", ["f = 2\\pi X_C C", "f = \\frac{X_C}{2\\pi C}", "f = \\frac{2\\pi C}{X_C}"]),
    ("f_0 = \\frac{1}{2\\pi\\sqrt{LC}}", "L", "L = \\frac{1}{4\\pi^2 f_0^2 C}", ["L = \\frac{1}{2\\pi f_0 C}", "L = 4\\pi^2 f_0^2 C", "L = \\frac{1}{4\\pi^2 f_0 C^2}"]),
    ("\\frac{V_s}{V_p} = \\frac{N_s}{N_p}", "N_s", "N_s = N_p\\frac{V_s}{V_p}", ["N_s = N_p\\frac{V_p}{V_s}", "N_s = \\frac{V_s}{N_p V_p}", "N_s = V_s V_p N_p"]),
    ("R = \\frac{\\rho L}{A}", "L", "L = \\frac{RA}{\\rho}", ["L = \\frac{\\rho A}{R}", "L = R\\rho A", "L = \\frac{R}{\\rho A}"]),
    ("\\sigma = \\frac{My}{I}", "M", "M = \\frac{\\sigma I}{y}", ["M = \\frac{\\sigma y}{I}", "M = \\sigma I y", "M = \\frac{I}{\\sigma y}"]),
    ("\\delta = \\frac{PL}{AE}", "A", "A = \\frac{PL}{\\delta E}", ["A = \\frac{\\delta E}{PL}", "A = \\frac{PLE}{\\delta}", "A = \\frac{\\delta L}{PE}"]),
    ("\\delta_{max} = \\frac{5wL^4}{384EI}", "I", "I = \\frac{5wL^4}{384E\\delta_{max}}", ["I = \\frac{384E\\delta_{max}}{5wL^4}", "I = \\frac{5wL^3}{384E\\delta_{max}}", "I = \\frac{5wL^4E}{384\\delta_{max}}"]),
    ("P_{cr} = \\frac{\\pi^2EI}{L_e^2}", "L_e", "L_e = \\pi\\sqrt{\\frac{EI}{P_{cr}}}", ["L_e = \\frac{\\pi^2EI}{P_{cr}}", "L_e = \\pi\\sqrt{\\frac{P_{cr}}{EI}}", "L_e = \\sqrt{\\frac{\\pi EI}{P_{cr}}}"]),
    ("\\tau = \\frac{Tr}{J}", "T", "T = \\frac{\\tau J}{r}", ["T = \\frac{\\tau r}{J}", "T = \\tau J r", "T = \\frac{J}{\\tau r}"]),
    ("M_{max} = \\frac{wL^2}{8}", "L", "L = \\sqrt{\\frac{8M_{max}}{w}}", ["L = \\frac{8M_{max}}{w}", "L = \\sqrt{\\frac{wM_{max}}{8}}", "L = \\left(\\frac{8M_{max}}{w}\\right)^2"]),
    ("pV = mRT", "T", "T = \\frac{pV}{mR}", ["T = \\frac{mR}{pV}", "T = pVmR", "T = \\frac{pR}{mV}"]),
    ("\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}", "T_2", "T_2 = \\frac{p_2V_2T_1}{p_1V_1}", ["T_2 = \\frac{p_1V_1T_1}{p_2V_2}", "T_2 = \\frac{p_1V_1}{p_2V_2T_1}", "T_2 = T_1\\frac{p_1}{p_2}"]),
    ("\\eta_{Otto} = 1 - \\frac{1}{r^{\\gamma-1}}", "r", "r = (1-\\eta)^{-1/(\\gamma-1)}", ["r = (1-\\eta)^{\\gamma-1}", "r = \\frac{1}{1-\\eta}", "r = (1-\\eta)^{1/(\\gamma-1)}"]),
    ("\\eta_{Carnot} = 1 - \\frac{T_C}{T_H}", "T_C", "T_C = T_H(1-\\eta)", ["T_C = \\frac{T_H}{1-\\eta}", "T_C = T_H\\eta", "T_C = (1-\\eta)/T_H"]),
    ("P = T\\omega", "\\omega", "\\omega = \\frac{P}{T}", ["\\omega = PT", "\\omega = \\frac{T}{P}", "\\omega = P - T"]),
    ("L = \\tfrac12\\rho v^2 S C_L", "v", "v = \\sqrt{\\frac{2L}{\\rho S C_L}}", ["v = \\frac{2L}{\\rho S C_L}", "v = \\sqrt{\\frac{\\rho S C_L}{2L}}", "v = \\sqrt{\\frac{L}{2\\rho S C_L}}"]),
    ("A_1v_1 = A_2v_2", "v_2", "v_2 = \\frac{A_1v_1}{A_2}", ["v_2 = \\frac{A_2v_1}{A_1}", "v_2 = A_1A_2v_1", "v_2 = \\frac{A_2}{A_1v_1}"]),
    ("p = \\rho g h", "h", "h = \\frac{p}{\\rho g}", ["h = p\\rho g", "h = \\frac{\\rho g}{p}", "h = \\frac{p\\rho}{g}"]),
    ("Re = \\frac{\\rho vD}{\\mu}", "D", "D = \\frac{Re\\,\\mu}{\\rho v}", ["D = \\frac{\\rho v}{Re\\,\\mu}", "D = Re\\,\\mu\\rho v", "D = \\frac{Re\\,\\rho v}{\\mu}"]),
    ("v^2 = u^2 + 2as", "s", "s = \\frac{v^2-u^2}{2a}", ["s = \\frac{v^2+u^2}{2a}", "s = \\frac{2a}{v^2-u^2}", "s = \\frac{(v-u)^2}{2a}"]),
    ("n = \\frac{1}{\\cos\\phi}", "\\phi", "\\phi = \\cos^{-1}\\left(\\frac1n\\right)", ["\\phi = \\cos^{-1}(n)", "\\phi = \\sin^{-1}\\left(\\frac1n\\right)", "\\phi = \\frac{1}{\\cos n}"]),
    ("f_n = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}", "k", "k = 4\\pi^2 f_n^2 m", ["k = 2\\pi f_n m", "k = \\frac{4\\pi^2 f_n^2}{m}", "k = 4\\pi^2 f_n m^2"]),
    ("x = L_1\\cos\\theta_1 + L_2\\cos(\\theta_1+\\theta_2)", "L_2", "L_2 = \\frac{x - L_1\\cos\\theta_1}{\\cos(\\theta_1+\\theta_2)}", ["L_2 = \\frac{x + L_1\\cos\\theta_1}{\\cos(\\theta_1+\\theta_2)}", "L_2 = (x - L_1)\\cos(\\theta_1+\\theta_2)", "L_2 = \\frac{\\cos(\\theta_1+\\theta_2)}{x - L_1\\cos\\theta_1}"]),
    ("v = \\frac{r}{2}(\\omega_R + \\omega_L)", "r", "r = \\frac{2v}{\\omega_R+\\omega_L}", ["r = \\frac{v}{2(\\omega_R+\\omega_L)}", "r = 2v(\\omega_R+\\omega_L)", "r = \\frac{\\omega_R+\\omega_L}{2v}"]),
    ("dof = m(N-1-J) + \\sum f_i", "J", "J = N - 1 - \\frac{dof - \\sum f_i}{m}", ["J = N - 1 + \\frac{dof - \\sum f_i}{m}", "J = \\frac{dof - \\sum f_i}{m} - N + 1", "J = m(N-1) - dof"]),
    ("k = \\frac{Gd^4}{8D^3N}", "N", "N = \\frac{Gd^4}{8D^3k}", ["N = \\frac{8D^3k}{Gd^4}", "N = \\frac{Gd^4k}{8D^3}", "N = \\frac{Gd^3}{8D^4k}"]),
    ("m = \\rho V", "V", "V = \\frac{m}{\\rho}", ["V = m\\rho", "V = \\frac{\\rho}{m}", "V = m - \\rho"]),
]

# (quantity, depends on, exponent, chapter)
SCALING = [
    ("the current through a resistor", "the voltage", 1, 22), ("the power in a resistor (fixed R)", "the current", 2, 22), ("the power in a resistor (fixed R)", "the voltage", 2, 22),
    ("the resistance of a wire", "its length", 1, 32), ("the resistance of a wire", "its diameter", -2, 32), ("the energy stored in a capacitor", "the voltage", 2, 33),
    ("the RC time constant", "the resistance", 1, 36), ("the capacitive reactance", "the frequency", -1, 33), ("the inductive reactance", "the frequency", 1, 35),
    ("the resonant frequency", "the capacitance", -0.5, 35), ("the energy stored in an inductor", "the current", 2, 35), ("the force between two charges", "their separation", -2, 21),
    ("the bending stress (fixed section)", "the bending moment", 1, 14), ("the second moment of area of a rectangle", "its depth", 3, 14), ("the second moment of area of a rectangle", "its width", 1, 14),
    ("the midspan deflection under a UDL", "the span", 4, 15), ("the cantilever tip deflection under a point load", "the length", 3, 15), ("the maximum moment in a simply supported beam (UDL)", "the span", 2, 13),
    ("the Euler buckling load", "the effective length", -2, 16), ("the polar second moment of a solid shaft", "its diameter", 4, 5), ("the shear stress in a shaft (fixed torque)", "its diameter", -3, 5),
    ("the axial stress in a bar (fixed load)", "its diameter", -2, 14), ("the self-weight of a solid beam", "all its dimensions (scale factor)", 3, 12), ("the strength of a member", "all its dimensions (scale factor)", 2, 19),
    ("the lift force", "the airspeed", 2, 7), ("the drag force", "the airspeed", 2, 7), ("the stall speed", "the aircraft weight", 0.5, 7), ("the load factor needed (level turn) ... the stall speed in the turn", "the load factor", 0.5, 7),
    ("the kinetic energy", "the speed", 2, 1), ("the engine displacement", "the bore (fixed stroke)", 2, 1), ("the shaft power (fixed torque)", "the rpm", 1, 1),
    ("the hydrostatic pressure", "the depth", 1, 2), ("the flow speed in a pipe (fixed flow rate)", "the pipe diameter", -2, 2), ("the dynamic pressure", "the flow speed", 2, 2),
    ("the natural frequency of a spring–mass", "the stiffness", 0.5, 5), ("the natural frequency of a spring–mass", "the mass", -0.5, 5), ("the spring stiffness", "the wire diameter", 4, 64),
    ("the spring stiffness", "the coil diameter", -3, 64), ("the mass of a part", "its scale factor", 3, 60), ("the print time (fixed layer height)", "the part scale factor", 3, 61),
    ("the joint torque to hold a load", "the arm length", 1, 44), ("the tip speed of a link", "the link length (fixed joint speed)", 1, 41), ("the gearbox output torque", "the gear ratio", 1, 46),
    ("the motor speed after the gearbox", "the gear ratio", -1, 46), ("the differential-drive forward speed", "the wheel radius", 1, 49),
]


def _sf(x, n=3):
    if x == 0:
        return "0"
    s = f"{x:.{n}g}"
    if "e" in s:
        m, e = s.split("e")
        return f"{m} × 10^{int(e)}"
    return s


def _frac(x):
    for s, v in (("½", 0.5), ("¼", 0.25), ("⅛", 0.125), ("1/16", 1 / 16), ("1/27", 1 / 27), ("1/64", 1 / 64), ("1/9", 1 / 9), ("1/32", 1 / 32)):
        if abs(x - v) < 1e-9:
            return s
    return _sf(x, 3)


def _where(body):
    m = re.search(r"^where (.+)$", body, re.M)
    if not m:
        return []
    return [(f"${a}$", b.strip()) for a, b in re.findall(r"\$([^$]+)\$\s*(?:=\s*|is\s+)?([^,.$;]{3,60})", m.group(1))]


def build(chapters, qbank, gen, R=None):
    """chapters: {n: {title, field, defs, eqns[(name, body)], cards[(group,q,a)], simple, source, why, tf, derivs, order, oddone, classify, cause, mistakes, teach}}"""
    R = R or random.Random(19)
    T = {}
    allc = sorted(chapters)

    def put(k, title, mode, about, items):
        for i, it in enumerate(items):
            it.setdefault("id", f"{k}-{i}")
        T[k] = {"title": title, "mode": mode, "about": about, "items": items}

    # ---------------- Recall
    put("t-flip", "Flashcard Flip", "flip", "Every flashcard in the course. Think of the answer, flip, then rate yourself.",
        [{"c": n, "q": q, "a": a, "tag": g} for n in allc for g, q, a in chapters[n]["cards"]])
    put("t-define", "Define It", "type", "You get the term; write the definition. It is auto-marked against the key words and you can change the mark.",
        [{"c": n, "q": f"Define: **{t}**", "a": d, "pts": [x.strip() for x in re.split(r"(?<=[.;])\s+", d) if len(x.strip()) > 8][:3] or [d], "rows": 3}
         for n in allc for t, d in chapters[n]["defs"] if len(d) < 400])
    eqs = []
    for n in allc:
        for name, body in chapters[n]["eqns"]:
            m = re.search(r"\$\$(.+?)\$\$", body, re.S)
            if m:
                use = re.search(r"^Use (.+)$", body, re.M)
                eqs.append((n, {"name": name, "latex": m.group(1).strip(), "use": ("Use " + use.group(1)) if use else "", "where": _where(body)}))
    items = []
    for n, e in eqs:
        others = [x for _, x in eqs if x["name"] != e["name"] and x["latex"] != e["latex"]]
        R.shuffle(others)
        items.append({"c": n, "q": f"Which is the equation for **{e['name']}**?", "opts": [f"$${e['latex']}$$"] + [f"$${x['latex']}$$" for x in others[:3]], "ans": 0, "ex": e["use"]})
    put("t-eqrecall", "Equation Recall", "mcq", "Pick the right equation from four. The wrong options are real equations from elsewhere in the course.", items)
    pairs = [(n, e, s, m) for n, e in eqs for s, m in e["where"]]
    items = []
    for n, e, s, m in pairs:
        others = list({mm for _, _, ss, mm in pairs if mm != m})
        R.shuffle(others)
        if len(others) >= 3:
            items.append({"c": n, "q": f"In $${e['latex']}$$ what does {s} stand for?", "opts": [m] + others[:3], "ans": 0, "ex": f"From {e['name']}."})
    put("t-symbols", "Symbols and Units", "mcq", "Every symbol in every equation: what it means.", items)
    items = []
    for s, name, v, u, lx, ch in CONSTANTS:
        items.append({"c": ch, "q": f"What is the value of the {name[0].lower() + name[1:]} (${s}$)?" + (f" Give it in {u}." if u else ""), "ans": v, "tol": 0.025, "unit": u, "ans_text": f"${lx}$ {u}", "work": ["From the Data Book."]})
    for name, E, rho, fy, uts, al, k, note, ch in MATERIALS:
        items.append({"c": ch, "q": f"Roughly what is the Young's modulus of {name}, in GPa?", "ans": E, "tol": 0.15, "unit": "GPa", "ans_text": f"{E} GPa", "work": ["Data Book: materials."]})
        items.append({"c": ch, "q": f"Roughly what is the density of {name}, in kg m⁻³?", "ans": rho, "tol": 0.1, "unit": "kg m⁻³", "ans_text": f"{rho} kg m⁻³", "work": ["Data Book: materials."]})
    put("t-constants", "Constants and Data", "numeric", "Values from the Data Book. Within 2.5 % for constants; looser for typical material properties.", items)
    items = []
    props = [(1, "highest stiffness (Young's modulus)", "lowest stiffness"), (2, "highest density", "lowest density"), (4, "highest tensile strength", "lowest tensile strength"),
             (5, "largest thermal expansion", "smallest thermal expansion"), (6, "highest thermal conductivity", "lowest thermal conductivity")]
    for ix, hi, lo in props:
        for rep in range(8):
            four = R.sample(MATERIALS, 4)
            for lab, f in ((hi, max), (lo, min)):
                best = f(four, key=lambda x: x[ix])
                if sum(1 for x in four if x[ix] == best[ix]) > 1:
                    continue
                items.append({"c": best[8], "q": f"Which of these has the {lab}?", "opts": [best[0]] + [x[0] for x in four if x is not best], "ans": 0,
                              "ex": "; ".join(f"{x[0]} {x[ix]}" for x in sorted(four, key=lambda x: x[ix], reverse=True))})
    for m in MATERIALS:
        others = R.sample([x[0] for x in MATERIALS if x is not m], 3)
        items.append({"c": m[8], "q": f"Which material fits this description: {m[7]}?", "opts": [m[0]] + others, "ans": 0, "ex": f"{m[0]}: E = {m[1]} GPa, ρ = {m[2]} kg m⁻³."})
    for name, sym, p in SI_PREFIXES:
        others = R.sample([x for x in SI_PREFIXES if x[0] != name], 3)
        items.append({"c": 24, "q": f"What power of ten does the prefix **{name}** ({sym}) stand for?", "opts": [f"10^{p}"] + [f"10^{o[2]}" for o in others], "ans": 0, "ex": f"{name} = 10^{p}."})
        items.append({"c": 24, "q": f"Which prefix means **10^{p}**?", "opts": [f"{name} ({sym})"] + [f"{o[0]} ({o[1]})" for o in others], "ans": 0, "ex": f"{name} ({sym}) = 10^{p}."})
    for d, col in enumerate(RESISTOR_COLOURS):
        others = R.sample([c for c in RESISTOR_COLOURS if c != col], 3)
        items.append({"c": 21, "q": f"In the resistor colour code, which colour stands for **{d}**?", "opts": [col] + others, "ans": 0, "ex": "Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9."})
    for comp, does, ch in COMPONENTS:
        others = R.sample([c for c in COMPONENTS if c[0] != comp], 3)
        items.append({"c": ch, "q": f"What does a **{comp}** do?", "opts": [does] + [o[1] for o in others], "ans": 0, "ex": f"{comp}: {does}."})
        items.append({"c": ch, "q": f"Which part or feature does this? *{does}*", "opts": [comp] + [o[0] for o in others], "ans": 0, "ex": f"{comp}: {does}."})
    put("t-bodies", "Materials and Components", "mcq", "Materials data, components and what they do, SI prefixes and the resistor colour code, from the Data Book.", items)
    items, seen = [], set()
    for n in allc:
        txt = chapters[n]["simple"] + "\n" + chapters[n]["source"]
        for line in txt.split("\n"):
            sent = re.sub(r"^[-*>\s\d.]+", "", line).strip()
            if len(sent) < 50 or len(sent) > 320:
                continue
            for m in re.finditer(r"\*\*([^*]{3,40})\*\*|\[\[[^\]|]+\|([^\]]{3,40})\]\]", sent):
                word = m.group(1) or m.group(2)
                if "$" in word:
                    continue
                q = sent.replace(m.group(0), "_____", 1)
                q = re.sub(r"\[\[[^\]|]+\|([^\]]+)\]\]", r"\1", q).replace("**", "")
                if q in seen:
                    continue
                seen.add(q)
                items.append({"c": n, "q": q, "a": word, "alts": [], "ex": re.sub(r"\[\[[^\]|]+\|([^\]]+)\]\]", r"\1", sent).replace("**", "")})
    put("t-cloze", "Fill the Gap", "cloze", "A sentence from the notes with the key word missing. Type it: spelling slips are forgiven.", items)
    put("t-tf", "True or False", "tf", "Quick-fire statements from every chapter, each with the reason.",
        [{"c": n, "s": s, "t": t, "ex": ex} for n in allc for s, t, ex in chapters[n]["tf"]])
    mcqs = []
    for q in qbank:
        if q["type"] == "mcq" and q.get("options") and q.get("answer") in "ABCD" and len(q["options"]) >= 2:
            i = "ABCD".index(q["answer"])
            if i < len(q["options"]):
                opts = [q["options"][i]] + [o for j, o in enumerate(q["options"]) if j != i]
                mcqs.append({"c": q["chapter"], "q": re.sub(r"\s*\[\d+\]\s*$", "", q["q"]), "opts": opts, "ans": 0, "ex": " ".join(q.get("ms") or [])})
    put("t-speed", "Speed Round", "speed", "60 seconds. Answer as many multiple-choice questions as you can.", [dict(x) for x in mcqs])
    # ---------------- Understanding
    put("t-why", "Explain Why", "type", "Write the explanation. It is auto-marked against the model answer's key points; you can change the mark.",
        [{"c": n, "q": q, "a": a, "pts": [p.strip() for p in kp.split(";") if p.strip()] if kp else [x.strip() for x in re.split(r"(?<=[.])\s+", a) if len(x.strip()) > 10], "rows": 5}
         for n in allc for q, a, kp in chapters[n]["why"]])
    put("t-concept", "Concept Check", "mcq", "Multiple choice on the ideas in every chapter, with the reason for the right answer.", [dict(x) for x in mcqs])
    put("t-oddone", "Odd One Out", "mcq", "Which one doesn't belong? Read the reason after you choose.",
        [{"c": n, "q": "Which is the odd one out?", "opts": [odd] + [x for x in its if x != odd], "ans": 0, "ex": why} for n in allc for its, odd, why in chapters[n]["oddone"]])
    put("t-classify", "Sort It", "classify", "Put each item into its group, then check.",
        [{"c": n, "name": name, "cats": cats, "items": its} for n in allc for name, cats, its in chapters[n]["classify"]])
    put("t-order", "Put It in Order", "order", "Click the steps in the right order.",
        [{"c": n, "name": name, "steps": steps} for n in allc for name, steps in chapters[n]["order"]])
    items = []
    for n in allc:
        cs = chapters[n]["cause"]
        pool = cs + [x for m in allc if chapters[m]["field"] == chapters[n]["field"] and m != n for x in chapters[m]["cause"]]
        for i, (a, b) in enumerate(cs):
            others = list({y for x, y in pool if y != b})
            R.shuffle(others)
            if len(others) >= 3:
                items.append({"c": n, "q": f"What does this lead to? **{a}**", "opts": [b] + others[:3], "ans": 0, "ex": f"{a} → {b}."})
    put("t-cause", "Cause and Effect", "mcq", "Match each cause to what it leads to. The wrong options are real effects from the same field.", items)
    put("t-mistake", "Spot the Mistake", "type", "Each statement is wrong. Write what is wrong and the correct version.",
        [{"c": n, "q": f"What is wrong with this statement? *\"{w}\"*", "a": r, "pts": [r], "rows": 3} for n in allc for w, r in chapters[n]["mistakes"]])
    items = []
    comp = [(1, "Young's modulus", "GPa"), (2, "density", "kg m⁻³"), (4, "tensile strength", "MPa"), (5, "thermal expansion coefficient", "×10⁻⁶ K⁻¹"), (6, "thermal conductivity", "W m⁻¹ K⁻¹")]
    for ix, lab, u in comp:
        for a in MATERIALS:
            for b in MATERIALS:
                if a[0] < b[0] and a[ix] != b[ix] and R.random() < 0.3:
                    hi = a if a[ix] > b[ix] else b
                    items.append({"c": hi[8], "q": f"Which has the higher {lab}: **{a[0]}** or **{b[0]}**?", "opts": [hi[0], (b if hi is a else a)[0]], "ans": 0,
                                  "ex": f"{a[0]} {a[ix]} {u}; {b[0]} {b[ix]} {u}."})
    for a in MATERIALS:
        for b in MATERIALS:
            if a[0] < b[0] and R.random() < 0.2:
                sa, sb = a[1] / a[2] * 1e3, b[1] / b[2] * 1e3
                hi = a if sa > sb else b
                items.append({"c": 19, "q": f"Which has the higher specific stiffness (E/ρ): **{a[0]}** or **{b[0]}**?", "opts": [hi[0], (b if hi is a else a)[0]], "ans": 0,
                              "ex": f"{a[0]} {sa:.1f} MN m kg⁻¹; {b[0]} {sb:.1f} MN m kg⁻¹."})
    for i, (n1, s1, p1) in enumerate(SI_PREFIXES):
        for n2, s2, p2 in SI_PREFIXES[i + 1:]:
            items.append({"c": 24, "q": f"Which is larger: **1 {n1}metre** or **1 {n2}metre**?", "opts": [f"1 {n1}metre", f"1 {n2}metre"], "ans": 0, "ex": f"{n1} = 10^{p1}; {n2} = 10^{p2}."})
    put("t-higher", "Higher or Lower", "mcq", "Compare two materials or quantities from the Data Book.", items)
    put("t-derive", "Build the Derivation", "order", "Click the steps of each derivation or method in order. Start and result are shown.",
        [{"c": n, "name": d["name"], "steps": d["steps"], "start": d["start"], "goal": d["goal"]} for n in allc for d in chapters[n]["derivs"]])
    items = []
    for n in allc:
        C = chapters[n]
        if C["teach"]:
            items.append({"c": n, "q": C["teach"], "a": C.get("oneline", ""), "pts": [h for h, _ in C["notes"]][:6], "rows": 8})
        for h, bl in C["notes"]:
            if len(bl) >= 2:
                items.append({"c": n, "q": f"Explain in your own words: **{h}** (chapter {n})", "a": " ".join(bl), "pts": bl[:5], "rows": 6})
    put("t-teach", "Teach It Back", "type", "Explain a topic as if teaching a friend. It is auto-marked against the key points from the Simple Notes.", items)
    # ---------------- Calculation
    def numi(g):
        return {"c": g["chapter"], "q": g["q"], "ans": g["num"], "tol": 0.02, "unit": g.get("unit") or "", "ans_text": g["ans"], "work": [g["ex"]] if g.get("ex") else [], "tag": g["name"]}
    nums = [g for g in gen if g.get("num") is not None]
    put("t-numeric", "Numeric Drill", "numeric", "Every kind of calculation in the course with fresh numbers. Within 2 % scores full marks.", [numi(g) for g in nums])
    for k, title, about, sel in [("t-kepler", "Engines and Thermodynamics", "Horsepower, displacement, compression ratio, Otto and Carnot efficiency, gas laws, fuel and heat.", lambda g: g["name"] in CALC_SETS["t-kepler"]),
                                 ("t-gravity", "Fluids, Flight and Dynamics", "Bernoulli, continuity, pressure, lift, load factor, propellers, motion, gears and moments.", lambda g: g["name"] in CALC_SETS["t-gravity"]),
                                 ("t-tides", "Structures and Loads", "Reactions, shear and moment, trusses, deflection, buckling, stress, concrete, steel and soils.", lambda g: g["field"] == "civil" or g["name"] in CALC_SETS["t-tides"]),
                                 ("t-radiation", "Circuits and Electronics", "Ohm's law, Kirchhoff, dividers, bridges, AC, capacitors, inductors, motors and transformers.", lambda g: g["field"] == "elec"),
                                 ("t-interior", "Robots and Mechatronics", "Kinematics, Jacobians, motors, encoders, PID, wheels and prototyping.", lambda g: g["field"] == "robo"),
                                 ("t-plasma", "Design and CAD", "Extrude and revolve volumes, mass properties, fits, tolerances, scales and sketch geometry.", lambda g: g["field"] == "cad")]:
        put(k, title, "numeric", about, [numi(g) for g in nums if sel(g)])
    items = [numi(g) for g in nums if g["name"] in ("Unit conversions", "Units and precision")]
    conv = [("in", "mm", 25.4, 1, 1), ("ft", "m", 0.3048, 1, 1), ("lb", "kg", 0.4536, 1, 1), ("lbf", "N", 4.448, 1, 1), ("psi", "kPa", 6.895, 2, 2), ("hp", "kW", 0.7457, 1, 1),
            ("US gal", "L", 3.785, 2, 2), ("lb·ft", "N·m", 1.356, 1, 1), ("mph", "m/s", 0.44704, 7, 7), ("knot", "m/s", 0.5144, 7, 7), ("°F above 32", "K difference", 5 / 9, 6, 6)]
    for a, b, f, ch, _ in conv:
        for rep in range(6):
            x = R.choice([2, 3, 5, 7.5, 12, 18, 25, 40, 64, 120, 250, 600])
            items.append({"c": ch, "q": f"Convert **{x} {a}** to {b}.", "ans": x * f, "tol": 0.02, "unit": b, "ans_text": f"{_sf(x * f)} {b}", "work": [f"1 {a} = {_sf(f, 4)} {b}", f"{x} × {_sf(f, 4)} = {_sf(x * f)} {b}"], "tag": "Imperial units"})
    for rep in range(60):
        n1, s1, p1 = R.choice(SI_PREFIXES)
        n2, s2, p2 = R.choice([p for p in SI_PREFIXES if p[2] != p1 and abs(p[2] - p1) <= 9])
        u = R.choice(["m", "V", "A", "W", "Ω", "F", "Hz", "Pa", "J"])
        x = R.choice([1.5, 2.2, 4.7, 10, 33, 47, 150, 330, 680])
        val = x * 10 ** (p1 - p2)
        items.append({"c": 24, "q": f"Convert **{x} {s1}{u}** to {s2}{u}.", "ans": val, "tol": 0.01, "unit": f"{s2}{u}", "ans_text": f"{_sf(val)} {s2}{u}", "work": [f"{s1} = 10^{p1}, {s2} = 10^{p2}", f"× 10^{p1 - p2}"], "tag": "SI prefixes"})
    put("t-units", "Units and Conversions", "numeric", "SI prefixes, imperial to SI and unit conversions across the course.", items)
    put("t-rearrange", "Rearrange It", "mcq", "Make the variable the subject of the equation.",
        [{"c": None, "q": f"Rearrange $${e}$$ to make $${v}$$ the subject.", "opts": [f"$${a}$$"] + [f"$${x}$$" for x in w], "ans": 0, "ex": ""} for e, v, a, w in REARRANGE])
    items = []
    for qty, dep, ex, ch in SCALING:
        if "..." in qty:
            continue
        for k in (2, 3, 4, 0.5):
            f = k ** ex
            wrong = sorted({k ** e2 for e2 in (ex * 2, -ex, ex / 2, 1, ex + 1) if abs(k ** e2 - f) > 1e-6}, key=lambda v: abs(v - f))[:3]
            if len(wrong) < 3:
                continue
            items.append({"c": ch, "q": f"If {dep} is multiplied by {_frac(k)} (everything else fixed), what happens to {qty}?", "opts": [f"× {_frac(f)}"] + [f"× {_frac(w)}" for w in wrong], "ans": 0,
                          "ex": f"{qty[0].upper() + qty[1:]} ∝ ({dep})^{_sf(ex, 2)}, so the factor is {_frac(k)}^{_sf(ex, 2)} = {_frac(f)}."})
    put("t-scaling", "Scaling Laws", "mcq", "Proportional reasoning: if one thing changes, what happens to another?", items)
    # ---------------- Exam practice
    items = []
    for w, d in COMMAND_WORDS:
        others = R.sample([x for x in COMMAND_WORDS if x[0] != w], 3)
        items.append({"c": None, "q": f"What does the command word **{w}** ask you to do?", "opts": [d] + [o[1] for o in others], "ans": 0, "ex": f"{w}: {d}"})
        items.append({"c": None, "q": f"Which command word means: *{d}*", "opts": [w] + [o[0] for o in others], "ans": 0, "ex": f"{w}: {d}"})
    put("t-command", "Command Words", "mcq", "What each exam command word is asking for.", items)
    items = []
    for q in qbank:
        if q["type"] == "mcq" or q["id"].startswith("g") or len(q.get("ms") or []) < 2:
            continue
        ms = [m.replace("✓", "").strip() for m in q["ms"]]
        of = len(ms)
        qq = re.sub(r"\s*\[\d+\]\s*$", "", q["q"])
        for got in sorted({0, max(1, of // 2), of}):
            keep = sorted(R.sample(range(of), got)) if got else []
            if got == 0:
                ans = "It depends on " + qq.split(" ", 3)[-1].lower().rstrip(". ?") + ", as the question says."
                why = "No mark point is made: the answer repeats the question without the working or facts."
            else:
                ans = " ".join(ms[i] for i in keep)
                why = f"Credit: {'; '.join(ms[i] for i in keep)}." + (f" Missing: {'; '.join(ms[i] for i in range(of) if i not in keep)}." if got < of else "")
            items.append({"c": q["chapter"], "q": qq, "ans": ans, "ms": ms, "of": of, "got": got, "why": why})
    put("t-examiner", "Mark It Yourself", "mark", "You are the examiner. Read the student's answer, award the marks, then compare with the official mark.", items)
    return T
