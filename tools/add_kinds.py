"""Append trainer kinds (why, tf, derivs, order, oddone, classify, cause, mistakes, teach) to chapter content files.
usage: python3 tools/add_kinds.py batch.txt     batch.txt: '@@ NN' lines start each chapter, followed by '=== kind' sections.
Existing sections of the same kinds are replaced."""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
KINDS = {"why", "tf", "derivs", "order", "oddone", "classify", "cause", "mistakes", "teach"}
txt = open(sys.argv[1], encoding="utf-8").read()
for m in re.finditer(r"^@@ (\d+)\n(.*?)(?=^@@ |\Z)", txt, re.S | re.M):
    n, body = int(m.group(1)), m.group(2).strip("\n")
    p = os.path.join(HERE, "content", "ch", f"{n:02d}.md")
    cur = open(p, encoding="utf-8").read()
    parts = re.split(r"^(=== *\w+ *)$", cur, flags=re.M)
    keep = [parts[0]]
    for i in range(1, len(parts) - 1, 2):
        if parts[i].replace("=", "").strip() not in KINDS:
            keep += [parts[i], parts[i + 1]]
    out = "".join(keep).rstrip("\n") + "\n\n" + body + "\n"
    open(p, "w", encoding="utf-8").write(out)
    print(n, len(re.findall(r"^=== ", body, re.M)), "sections")
