"""Add or replace content kinds for chapters.
usage: python3 tools/add_content.py batch.txt   batch.txt: '@@ NN' lines start each chapter, then '=== kind' sections.
Creates tools/content/ch/NN.md if missing; sections of the same kind are replaced."""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
txt = open(sys.argv[1], encoding="utf-8").read()
for m in re.finditer(r"^@@ (\d+)\n(.*?)(?=^@@ |\Z)", txt, re.S | re.M):
    n, body = int(m.group(1)), m.group(2).strip("\n")
    new = re.split(r"^=== *(\w+) *$", body, flags=re.M)
    newk = {new[i].strip(): new[i + 1].strip("\n") for i in range(1, len(new) - 1, 2)}
    p = os.path.join(HERE, "content", "ch", f"{n:02d}.md")
    cur = open(p, encoding="utf-8").read() if os.path.exists(p) else ""
    parts = re.split(r"^=== *(\w+) *$", cur, flags=re.M)
    old = {parts[i].strip(): parts[i + 1].strip("\n") for i in range(1, len(parts) - 1, 2)}
    old.update(newk)
    open(p, "w", encoding="utf-8").write("\n\n".join(f"=== {k}\n{v.strip()}" for k, v in old.items()) + "\n")
    print(n, ", ".join(f"{k}:{len([l for l in v.splitlines() if l.strip()])}" for k, v in newk.items()))
