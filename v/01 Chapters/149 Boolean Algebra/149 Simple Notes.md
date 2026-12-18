---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 149
page: "simple"
field: "digital"
tags: ["oc/ch149", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 149"]]})
```

> [!tabs]
> [[149 Source Notes|Source]] **Simple** [[149 Trainers|Trainers]] [[149 Derivations|Derivs]] [[149 Flashcards|Flashcards]] [[149 Practice Questions|Questions]] [[149 Exam Paper|Paper]] [[149 Definitions|Defs]] [[149 Equations|Eqns]] [[148 Simple Notes|◀ 148]] [[150 Simple Notes|150 ▶]]

# 149 · Boolean Algebra (simple)

> [!lede]
> Notes for chapter 149 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 149, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 149, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 149})
```

> [!oneline] In one sentence
> Boolean algebra is the maths of logic: with a few rules and De Morgan's theorems you can simplify a logic expression so the circuit needs fewer gates.

## The big ideas
- **Notation**: AB is AND, A + B is OR, A̅ is NOT.
- **Identities**: A + 0 = A, A·1 = A, A + 1 = 1, A·0 = 0, A + A = A, A·A̅ = 0, A + A̅ = 1.
- **Absorption**: A + AB = A; A + A̅B = A + B.
- **De Morgan**: (AB)̅ = A̅ + B̅ and (A + B)̅ = A̅·B̅ ("break the bar, change the sign").
- **Sum of products (SOP)** comes straight from a truth table.

## Common mistakes
- Breaking a bar without changing AND to OR.
- Treating + as arithmetic (1 + 1 = 1 in Boolean).

## Algebra for logic
**Boolean algebra** describes logic with variables that are either 0 or 1, and operations: AND (written as multiplication, A·B), OR (written as addition, A + B) and NOT (written with a bar or a prime, A'). It lets designers write logic circuits as expressions and simplify them, reducing the number of gates needed.

## Basic rules
- A + 0 = A, A · 1 = A (identity)
- A + 1 = 1, A · 0 = 0
- A + A = A, A · A = A
- A + A' = 1, A · A' = 0
- A'' = A (double negation)
- A + AB = A (absorption)
- A + A'B = A + B
Commutative, associative and distributive laws also apply, including one that differs from ordinary algebra: A + BC = (A + B)(A + C).

## De Morgan's theorems
Two very important rules:
- (A · B)' = A' + B': NOT of an AND equals the OR of the NOTs.
- (A + B)' = A' · B': NOT of an OR equals the AND of the NOTs.
A memory aid: "break the bar, change the sign". De Morgan's theorems show how to convert between AND/OR forms and implement any logic with NAND or NOR gates alone.

## Simplifying expressions
Simplifying with Boolean rules reduces circuit size and cost.

*Worked example.* Simplify AB + AB': factor out A to get A(B + B') = A · 1 = A. The two-gate expression reduces to a single wire.

## Sum of products and product of sums
Any truth table can be written directly as a **sum of products** (SOP): for each row where the output is 1, write an AND term of the inputs (inverted where they are 0), then OR all the terms together. A **product of sums** (POS) does the same from the 0 rows. These standard forms can then be simplified algebraically or with Karnaugh maps.

## From expression to circuit
Each AND becomes an AND gate, each OR an OR gate, and each NOT an inverter. Simplified expressions give simpler circuits, with fewer gates, less delay and lower power.

> [!summary]- Key points from the book
> - Boolean addition is equivalent to the OR logic function, as well as parallel switch contacts.
> - Boolean multiplication is equivalent to the AND logic function, as well as series switch contacts.
> - Boolean complementation is equivalent to the NOT logic function, as well as normallyclosed relay contacts.
> - To convert a gate circuit to a Boolean expression, label each gate output with a Boolean sub-expression corresponding to the gates’ input signals, until a final expression is reached at the last gate.
> - To convert a Boolean expression to a gate circuit, evaluate the expression using standard order of operations: multiplication before addition, and operations within parentheses before anything else.
> - To convert a Boolean expression to a ladder logic circuit, evaluate the expression using standard order of operations: multiplication before addition, and operations within parentheses before anything else.
> - DeMorgan’s Theorems describe the equivalence between gates with inverted inputs and gates with inverted outputs. Simply put, a NAND gate is equivalent to a Negative-OR gate, and a NOR gate is equivalent to a Negative-AND gate.
> - When ”breaking” a complementation bar in a Boolean expression, the operation directly underneath the break (addition or multiplication) reverses, and the broken bar pieces remain over the respective terms.
> - It is often easier to approach a problem by breaking the longest (uppermost) bar before breaking any bars under it. You must never attempt to break two bars in one step!
> - Complementation bars function as grouping symbols. Therefore, when a bar is broken, the terms underneath it must remain grouped. Parentheses may be placed around these grouped terms as a help to avoid changing precedence.
> - Sum-Of-Products, or SOP, Boolean expressions may be generated from truth tables quite easily, by determining which rows of the table have an output of 1, writing one product term for each row, and finally summing all the product terms. This creates a Boolean expression representing the truth table as a whole.
> - Sum-Of-Products expressions lend themselves well to implementation as a set of AND gates (products) feeding into a single OR gate (sum).
> - Product-Of-Sums, or POS, Boolean expressions may also be generated from truth tables quite easily, by determining which rows of the table have an output of 0, writing one sum term for each row, and finally multiplying all the sum terms. This creates a Boolean expression representing the truth table as a whole.
> - Product-Of-Sums expressions lend themselves well to implementation as a set of OR gates (sums) feeding into a single AND gate (product).

> [!pagefoot]
> [[149 Source Notes|← Source notes]] [[149 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
