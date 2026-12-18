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
> Notes for chapter 150 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

> [!oneline] In one sentence
> A Karnaugh map lays a truth table out in Gray-code order so adjacent 1s can be circled in groups of 1, 2, 4 or 8, giving the simplest sum-of-products expression by eye.

## The big ideas
- **Gray code order** (00, 01, 11, 10): only one variable changes between neighbours.
- **Group 1s** in rectangles of powers of two; groups can wrap around edges.
- **Bigger groups** remove more variables: a group of 4 removes 2.
- **Each group** gives one product term; variables that change inside the group drop out.
- **Don't-cares (X)** can be used as 1s if they make bigger groups.
- **Works well** up to 4 (maybe 5–6) variables.

## Common mistakes
- Using binary order instead of Gray code on the axes.
- Making groups of 3 or 6.

> [!summary]- Key points from the book
> - Boolean algebra, Karnaugh maps, and CAD (Computer Aided Design) are methods of logic simplification. The goal of logic simplification is a minimal cost solution.
> - A minimal cost solution is a valid logic reduction with the minimum number of gates with the minimum number of inputs.
> - Venn diagrams allow us to visualize Boolean expressions, easing the transition to Karnaugh maps.
> - Karnaugh map cells are organized in Gray code order so that we may visualize redundancy in Boolean expressions which results in simplification.
> - The more common Sum-Of-Products (Sum of Minters) expressions are implemented as AND gates (products) feeding a single OR gate (sum).
> - Sum-Of-Products expressions (AND-OR logic) are equivalent to a NAND-NAND implementation. All AND gates and OR gates are replaced by NAND gates.
> - Less often used, Product-Of-Sums expressions are implemented as OR gates (sums) feeding into a single AND gate (product). Product-Of-Sums expressions are based on the 0s, maxterms, in a Karnaugh map.

> [!pagefoot]
> [[150 Source Notes|← Source notes]] [[150 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
