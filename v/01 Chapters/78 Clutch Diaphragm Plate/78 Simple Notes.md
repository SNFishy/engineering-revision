---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 78
page: "simple"
field: "cad"
tags: ["oc/ch78", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 78"]]})
```

> [!tabs]
> [[78 Source Notes|Source]] **Simple** [[78 Trainers|Trainers]] [[78 Derivations|Derivs]] [[78 Flashcards|Flashcards]] [[78 Practice Questions|Questions]] [[78 Exam Paper|Paper]] [[78 Definitions|Defs]] [[78 Equations|Eqns]] [[77 Simple Notes|◀ 77]] [[79 Simple Notes|79 ▶]]

# 78 · Clutch Diaphragm Plate (simple)

> [!lede]
> Notes for chapter 78 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 78, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 78, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 78})
```

> [!oneline] In one sentence
> The clutch diaphragm plate is a revolved surface thickened to a solid, with symmetric cuts guided by construction geometry and circular patterns for the radial fingers.

## Profile
- Centerlines; diametric dimensions from construction geometry; fully defined rotational cross-section → [[78 Definitions#Revolved Surface|Revolved Surface]] → thicken to solid.
- Face fillets on revolved geometry; sequence surface then solid features.

## Fingers
- Symmetric constraints about centerlines; convert entities to construction to guide cuts; [[78 Definitions#Bidirectional cut|bidirectional cut]] for uniform removal.
- [[78 Definitions#Circular Pattern|Circular Pattern]] of slots: count and spacing set slot density.

## Context
- A [[78 Definitions#Diaphragm spring|diaphragm spring]] in a car clutch clamps the pressure plate; its radial fingers act as release levers.

> [!mistake] Common mistakes
> - Pattern referencing a non-circular edge (wrong axis).
> - Cut only one direction through a dished plate (uneven slots).

> [!pagefoot]
> [[78 Source Notes|← Source notes]] [[78 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
