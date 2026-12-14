---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 43
page: "eqns"
field: "robo"
tags: ["oc/ch43", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 43"]]})
```

> [!tabs]
> [[43 Source Notes|Source]] [[43 Simple Notes|Simple]] [[43 Trainers|Trainers]] [[43 Derivations|Derivs]] [[43 Flashcards|Flashcards]] [[43 Practice Questions|Questions]] [[43 Exam Paper|Paper]] [[43 Definitions|Defs]] **Eqns** [[42 Equations|◀ 42]] [[44 Equations|44 ▶]]

# 43 · Kinematics of Closed Chains · Equations

> [!lede]
> Chapter 43: Kinematics of Closed Chains

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Stewart platform leg length
$$l_i = \left\| p + R\,b_i - a_i \right\|$$
where $a_i$ base point, $b_i$ platform point.
Use for parallel IK.

### Parallel statics
$$\mathcal F = J^{-T}\tau$$
where $\tau$ leg forces.
Use for platform loads.
