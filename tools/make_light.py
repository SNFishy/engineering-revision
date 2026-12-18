"""Generate app/light.css: the light (lavender) theme's overrides for every colour that the dark-first sheets hard-code.
Reads app/*.css and v/_Scripts/*/view.css, finds declarations with fixed colours, and re-emits them under body.theme-light
with light-theme colours: light text becomes ink, dark panels become white cards, white hairlines become violet hairlines.
Run after changing any stylesheet:  python3 tools/make_light.py"""
import colorsys, glob, os, re
import tinycss2

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = {"zen.css", "light.css", "katex.min.css"}
NAMED = {"white": (255, 255, 255, 1), "black": (0, 0, 0, 1), "#fff": None}
COL = re.compile(r"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b")

def parse(tok):
    t = tok.lower()
    if t in ("white", "black"): return NAMED[t]
    if t.startswith("#"):
        h = t[1:]
        if len(h) in (3, 4): h = "".join(c * 2 for c in h)
        if len(h) not in (6, 8): return None
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1
        return (r, g, b, a)
    m = re.match(r"rgba?\(([^)]*)\)", t)
    if not m: return None
    parts = re.split(r"[\s,/]+", m.group(1).strip())
    try:
        if any(p.startswith("var") for p in parts): return None
        vals = [float(p.rstrip("%")) * (2.55 if p.endswith("%") and i < 3 else 0.01 if p.endswith("%") else 1) for i, p in enumerate(parts)]
    except ValueError:
        return None
    if len(vals) < 3: return None
    return (vals[0], vals[1], vals[2], vals[3] if len(vals) > 3 else 1)

def hls(c):
    h, l, s = colorsys.rgb_to_hls(c[0] / 255, c[1] / 255, c[2] / 255)
    return h * 360, l, s

def fmt(r, g, b, a=1):
    r, g, b = (max(0, min(255, round(x))) for x in (r, g, b))
    return f"rgba({r},{g},{b},{round(a, 3)})" if a < 1 else f"#{r:02x}{g:02x}{b:02x}"

def from_hls(h, l, s, a=1):
    r, g, b = colorsys.hls_to_rgb(h / 360, l, s)
    return fmt(r * 255, g * 255, b * 255, a)

def fg(c):
    h, l, s = hls(c); a = c[3]
    if s < 0.3:
        if l > 0.9: return fmt(29, 26, 58, a)
        if l > 0.72: return fmt(58, 54, 92, a)
        if l > 0.42: return fmt(107, 104, 137, a)
        return None
    if l > 0.55:  # light saturated text: darken it so it reads on white
        if 225 <= h <= 280: return fmt(108, 92, 231, a)
        return from_hls(h, 0.38, min(0.8, s), a)
    return None

def bg(c, accent_ok=True):
    h, l, s = hls(c); a = c[3]
    if c[:3] == (255, 255, 255) or (l > 0.97 and s < 0.2):
        return fmt(108, 92, 231, min(0.16, a * 1.1)) if a < 1 else None
    if l < 0.32 and s < 0.6 or l < 0.16:
        if a < 1: return fmt(80, 70, 160, min(0.12, a * 0.35))
        return "#ffffff" if l < 0.2 else "#f4f2ff"
    return None

def line(c):
    h, l, s = hls(c); a = c[3]
    if c[:3] == (255, 255, 255) or (l > 0.9 and s < 0.25): return fmt(80, 70, 160, min(0.22, max(0.08, a * 1.6)))
    if l < 0.3 and s < 0.6: return fmt(76, 60, 180, min(0.25, a * 0.4)) if a < 1 else fmt(80, 70, 160, 0.14)
    return None

def kind(prop):
    if prop in ("color", "fill", "stroke", "-webkit-text-fill-color", "caret-color", "text-decoration-color", "accent-color"): return "fg"
    if prop.startswith("background"): return "bg"
    if "border" in prop or "outline" in prop or "shadow" in prop or prop in ("column-rule", "column-rule-color"): return "line"
    return None

def accent_bg(decls):
    for p, v in decls:
        if not p.startswith("background"): continue
        if re.search(r"var\(--(oc-gold|oc-accent|interactive-accent|z-accent|c|tc|ot-accent|bk-)", v): return True
        for t in COL.findall(v):
            c = parse(t)
            if c and c[3] > 0.6:
                h, l, s = hls(c)
                if s > 0.35 and 0.2 < l < 0.85: return True
    return False

def convert(prop, val, decls):
    k = kind(prop)
    if not k or "var(--" in val and not COL.search(val): return None
    changed = False
    def rep(m):
        nonlocal changed
        c = parse(m.group(0))
        if not c: return m.group(0)
        if k == "fg":
            if prop in ("fill", "stroke") and c[:3] == (255, 255, 255) and accent_bg(decls): return m.group(0)
            n = None if accent_bg(decls) and hls(c)[1] > 0.85 else fg(c)
        elif k == "bg": n = bg(c)
        else: n = line(c)
        if n and n != m.group(0): changed = True; return n
        return m.group(0)
    out = COL.sub(rep, val)
    return out if changed else None

def top_split(s):
    out, d, cur = [], 0, ""
    for ch in s:
        if ch in "([": d += 1
        elif ch in ")]": d -= 1
        if ch == "," and d == 0: out.append(cur); cur = ""
        else: cur += ch
    out.append(cur)
    return [x.strip() for x in out if x.strip()]

def pre(sel):
    if re.match(r"html\s+body\b", sel): return re.sub(r"^html\s+body", "html body.theme-light", sel)
    if re.match(r"body(?![\w-])", sel): return "body.theme-light" + sel[4:]
    if sel.startswith(".theme-dark"): return "body.theme-light" + sel[len(".theme-dark"):]
    if sel in (":root", "html"): return "body.theme-light"
    if sel.startswith("html "): return "html body.theme-light " + sel[5:]
    if "theme-dark" in sel: return None
    return "body.theme-light " + sel

def walk(rules, out, indent=""):
    for r in rules:
        if r.type == "qualified-rule":
            sel = tinycss2.serialize(r.prelude).strip()
            if sel.startswith(("from", "to")) or re.match(r"^\d+%", sel): continue
            decls = [d for d in tinycss2.parse_declaration_list(r.content, skip_comments=True, skip_whitespace=True) if d.type == "declaration"]
            pairs = [(d.lower_name, tinycss2.serialize(d.value).strip()) for d in decls]
            body = []
            for d, (p, v) in zip(decls, pairs):
                if p.startswith("--"):
                    n = None
                    k = ("bg" if re.search(r"(bg|background|card|back|panel|surface|form-field|dropdown|interactive|hover|fill|chip|tint|soft)", p)
                         else "line" if re.search(r"(line|border|rule|shadow)", p)
                         else "fg" if re.search(r"(text|ink|muted|fg|faint|mute|color|h\d)", p) else None)
                    if not k and COL.fullmatch(v.strip()):
                        c = parse(v.strip()); k = ("fg" if hls(c)[1] > 0.6 else "bg") if c else None
                    if k:
                        fake = {"fg": "color", "bg": "background", "line": "border-color"}[k]
                        n = convert(fake, v, pairs)
                else:
                    n = convert(p, v, pairs)
                if n: body.append(f"{p}: {n}{' !important' if d.important else ''}")
            if body:
                sels = [x for x in (pre(s) for s in top_split(sel)) if x]
                if sels: out.append(f"{indent}{', '.join(sels)} {{ {'; '.join(body)}; }}")
        elif r.type == "at-rule" and r.lower_at_keyword in ("media", "supports") and r.content:
            inner = []
            walk(tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True), inner, indent + "  ")
            if inner: out.append(f"@{r.at_keyword} {tinycss2.serialize(r.prelude).strip()} {{\n" + "\n".join(inner) + "\n}")

def main():
    files = sorted(glob.glob(os.path.join(ROOT, "app", "*.css"))) + sorted(glob.glob(os.path.join(ROOT, "v", "_Scripts", "*", "view.css")))
    out = ["/* generated by tools/make_light.py: light-theme overrides for colours the dark-first sheets hard-code. Do not edit by hand. */"]
    for f in files:
        if os.path.basename(f) in SKIP or "/zenhome/" in f or "/zenprac/" in f or "/zenprog/" in f: continue
        rules = tinycss2.parse_stylesheet(open(f, encoding="utf-8").read(), skip_comments=True, skip_whitespace=True)
        chunk = []
        walk(rules, chunk)
        if chunk: out.append(f"/* {os.path.relpath(f, ROOT)} */"); out += chunk
    open(os.path.join(ROOT, "app", "light.css"), "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(len(out), "lines")

if __name__ == "__main__":
    main()
