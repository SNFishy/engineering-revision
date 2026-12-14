#!/usr/bin/env python3
"""FAA Powerplant handbook glossary (public domain) -> JSON [{term, def}]."""
import json, re, sys, pymupdf as fitz
pdf, out = sys.argv[1], sys.argv[2]
d = fitz.open(pdf)
entries, cur = [], None
for pno in range(458, 489):
    p = d[pno]; W = p.rect.width
    blocks = [b for b in p.get_text("dict")["blocks"] if b["type"] == 0 and b["bbox"][1] < 720]
    left = sorted([b for b in blocks if b["bbox"][0] < W / 2 - 10], key=lambda b: b["bbox"][1])
    right = sorted([b for b in blocks if b["bbox"][0] >= W / 2 - 10], key=lambda b: b["bbox"][1])
    for b in left + right:
        spans = [s for l in b["lines"] for s in l["spans"]]
        txt = re.sub(r"\s+", " ", " ".join(s["text"] for s in spans)).strip()
        if not txt or re.fullmatch(r"[A-Z]|Glossary|G-\d+", txt):
            continue
        if spans and "Bold" in spans[0]["font"] and spans[0]["size"] < 11:
            bold = ""
            for s in spans:
                if "Bold" in s["font"]: bold += s["text"]
                else: break
            bold = re.sub(r"\s+", " ", bold).strip()
            m = re.match(r"^(.*?)\.\s*$", bold)
            term = (m.group(1) if m else bold).strip()
            rest = txt[len(bold):].strip() if txt.startswith(bold) else txt.split(".", 1)[-1].strip()
            if cur: entries.append(cur)
            cur = {"term": term, "def": rest}
        elif cur:
            cur["def"] = (cur["def"] + " " + txt).strip()
if cur: entries.append(cur)
for e in entries:
    e["def"] = re.sub(r"(\w)- (\w)", r"\1\2", e["def"]).replace("  ", " ")
json.dump(entries, open(out, "w"), indent=0, ensure_ascii=False)
print(len(entries), entries[:3], entries[-2:])
