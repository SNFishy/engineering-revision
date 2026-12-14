---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 46
page: "eqns"
field: "robo"
tags: ["oc/ch46", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 46"]]})
```

> [!tabs]
> [[46 Source Notes|Source]] [[46 Simple Notes|Simple]] [[46 Trainers|Trainers]] [[46 Derivations|Derivs]] [[46 Flashcards|Flashcards]] [[46 Practice Questions|Questions]] [[46 Exam Paper|Paper]] [[46 Definitions|Defs]] **Eqns** [[45 Equations|◀ 45]] [[47 Equations|47 ▶]]

# 46 · Motion Planning · Equations

> [!lede]
> Chapter 46: Motion Planning

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### A* evaluation
$$f(n) = g(n) + h(n)$$
where $h$ admissible heuristic.
Use for optimal graph search.

### Potential field
$$P(q) = P_{att}(q) + P_{rep}(q),\quad \dot q = -\nabla P(q)$$
where $P_{att} = \tfrac12 k\|q-q_{goal}\|^2$.
Use for reactive planning.
