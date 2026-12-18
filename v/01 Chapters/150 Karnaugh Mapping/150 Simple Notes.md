---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 150
page: "simple"
field: "digital"
tags: ["oc/ch150", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 150"]]})
```

> [!tabs]
> [[150 Source Notes|Source]] **Simple** [[150 Trainers|Trainers]] [[150 Derivations|Derivs]] [[150 Flashcards|Flashcards]] [[150 Practice Questions|Questions]] [[150 Exam Paper|Paper]] [[150 Definitions|Defs]] [[150 Equations|Eqns]] [[149 Simple Notes|◀ 149]] [[151 Simple Notes|151 ▶]]

# 150 · Karnaugh Mapping (simple)

> [!lede]
> Short notes for chapter 150: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 150, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 150, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 150})
```

> [!summary] Key points from the book
> - Boolean algebra, Karnaugh maps, and CAD (Computer Aided Design) are methods of logic simplification. The goal of logic simplification is a minimal cost solution.
> - A minimal cost solution is a valid logic reduction with the minimum number of gates with the minimum number of inputs.
> - Venn diagrams allow us to visualize Boolean expressions, easing the transition to Karnaugh maps.
> - Karnaugh map cells are organized in Gray code order so that we may visualize redundancy in Boolean expressions which results in simplification.
> - The more common Sum-Of-Products (Sum of Minters) expressions are implemented as AND gates (products) feeding a single OR gate (sum).
> - Sum-Of-Products expressions (AND-OR logic) are equivalent to a NAND-NAND implementation. All AND gates and OR gates are replaced by NAND gates.
> - Less often used, Product-Of-Sums expressions are implemented as OR gates (sums) feeding into a single AND gate (product). Product-Of-Sums expressions are based on the 0s, maxterms, in a Karnaugh map.

> [!pagefoot]
> [[150 Source Notes|← Source notes]] [[150 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
