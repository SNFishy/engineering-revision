---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 63
page: "simple"
field: "cad"
tags: ["oc/ch63", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 63"]]})
```

> [!tabs]
> [[63 Source Notes|Source]] **Simple** [[63 Trainers|Trainers]] [[63 Derivations|Derivs]] [[63 Flashcards|Flashcards]] [[63 Practice Questions|Questions]] [[63 Exam Paper|Paper]] [[63 Definitions|Defs]] [[63 Equations|Eqns]] [[62 Simple Notes|◀ 62]] [[64 Simple Notes|64 ▶]]

# 63 · Reinforced Housing (simple)

> [!lede]
> Notes for chapter 63 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 63, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 63, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 63})
```

> [!oneline] In one sentence
> A reinforced housing is a solid that is shelled to a uniform wall, stiffened with ribs, and given circular patterns of holes, all controlled by reference planes and axes.

## Reference geometry
- [[63 Definitions#Reference plane|Planes]] (offset, angled) and [[63 Definitions#Reference axis|axes]] for multi-direction features.

## Shell
- [[63 Definitions#Shell|Shell]]: remove selected faces, leave uniform wall thickness — typical for moulded or cast housings.

## Ribs
- [[63 Definitions#Rib|Rib]] from a single open line; set thickness and direction; distribute symmetrically.

## Patterns
- Hole by Extruded Cut → [[63 Definitions#Circular Pattern|Circular Pattern]] about an axis (count, equal spacing). Pattern features vs bodies.

> [!mistake] Common mistakes
> - Shelling after adding fillets/features that make the shell fail.
> - Wrong rib direction (into empty space).

> [!pagefoot]
> [[63 Source Notes|← Source notes]] [[63 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
