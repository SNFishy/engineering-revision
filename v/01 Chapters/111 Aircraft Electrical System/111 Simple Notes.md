---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 111
page: "simple"
field: "airframe"
tags: ["oc/ch111", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 111"]]})
```

> [!tabs]
> [[111 Source Notes|Source]] **Simple** [[111 Trainers|Trainers]] [[111 Derivations|Derivs]] [[111 Flashcards|Flashcards]] [[111 Practice Questions|Questions]] [[111 Exam Paper|Paper]] [[111 Definitions|Defs]] [[111 Equations|Eqns]] [[110 Simple Notes|◀ 110]] [[112 Simple Notes|112 ▶]]

# 111 · Aircraft Electrical System (simple)

> [!lede]
> Notes for chapter 111 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 111, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 111, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 111})
```

> [!oneline] In one sentence
> The aircraft electrical system generates power with alternators or generators, stores it in a battery, regulates and distributes it through buses, wires and circuit protection, and every wire is sized for its current and voltage drop.

## The big ideas
- **Batteries**: lead-acid and nickel-cadmium (NiCd, watch for thermal runaway). Lithium-ion is now used too.
- **DC generators and alternators**: alternators give more output at low rpm and are lighter.
- **Voltage regulators** keep the bus voltage steady by controlling the field current.
- **Large aircraft** use 115 V 400 Hz AC from engine-driven generators via a constant speed drive or variable frequency; transformer-rectifier units supply 28 V DC.
- **Buses**: main, essential and battery buses; loads are split so a fault doesn't lose everything.
- **Protection**: circuit breakers and fuses protect the wire, not the equipment.
- **Wire sizing**: AWG numbers (bigger number, thinner wire), chosen for current, run length and allowed voltage drop.
- **Bonding** gives a low-resistance path between parts for static and lightning.

## Common mistakes
- Sizing circuit protection for the load instead of the wire.
- Forgetting that a higher AWG number means a smaller wire.

> [!pagefoot]
> [[111 Source Notes|← Source notes]] [[111 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
