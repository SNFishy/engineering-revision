---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 23
page: "simple"
field: "elec"
tags: ["oc/ch23", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] **Simple** [[23 Trainers|Trainers]] [[23 Derivations|Derivs]] [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Simple Notes|◀ 22]] [[24 Simple Notes|24 ▶]]

# 23 · Electrical Safety (simple)

> [!lede]
> Short notes for chapter 23: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 23, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 23, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 23})
```

> [!oneline] In one sentence
> It is current through the body, not voltage, that injures, but voltage is what drives that current through the body's resistance, so safe practice is about removing energy sources, breaking paths and never becoming part of a circuit.

## Why it matters (3.1–3.2)
- Electric shock disrupts the nervous system. Around 1–10 mA is felt; above about 10–20 mA AC muscles can lock ("can't let go"); around 100 mA across the chest can cause [[23 Definitions#Ventricular fibrillation|ventricular fibrillation]].
- AC at 50/60 Hz is more dangerous than DC at the same level because it repeatedly triggers the muscles; DC tends to cause a single violent contraction.
- Current also burns tissue by heating ($I^2R$), especially at entry and exit points.

## Shock current path (3.3)
- Current must have a complete path. A bird on one wire is safe because there is no voltage between its feet.
- Touching one live conductor while standing on earth makes a path through you to ground, because most power systems are earthed (grounded) on one side.
- Hand-to-hand and hand-to-foot paths cross the chest, so they are the most dangerous.

## Ohm's law again (3.4)
- Body current $I = E/R_{body}$. Dry skin may be 100 kΩ or more; wet, cut or sweaty skin can fall below 1 kΩ, so the same voltage can be harmless or lethal.
- Contact area and pressure matter: a firm grip lowers resistance.
- So "low voltage" is not automatically safe; 30 V is often quoted as a rough threshold for concern.

## Safe practices (3.5)
- [[23 Definitions#Lock-out/tag-out|Lock-out/tag-out]]: switch off, lock the disconnect, tag it, then **test for zero energy** with a meter you have checked on a known live source.
- Treat all circuits as live until proven otherwise. Discharge capacitors. Watch for stored energy (springs, pressure, gravity).
- Work with one hand where possible to avoid a hand-to-hand path through the chest.

## Emergency response (3.6)
- Do not touch a victim still in contact with the source. Switch off first, or move them with a dry non-conducting object.
- Call for help, then check breathing and start CPR if needed. Victims of "can't let go" shocks may need treatment even if they seem fine.

## Common hazards and safe design (3.7–3.8)
- Wet conditions, damaged insulation, metal tools and jewellery all lower resistance or create paths.
- Safe circuit design: [[23 Definitions#Earthing (grounding)|earthing]] metal cases so a fault blows the fuse; fuses and circuit breakers; double insulation; [[23 Definitions#RCD (GFCI)|RCDs/GFCIs]] that trip when live and neutral currents differ by a few mA.

## Safe meter use (3.9)
- Set the meter to the right function and range before connecting. Never put an ammeter across a voltage source (it is a short circuit).
- Use leads and meters rated for the category (CAT rating) of the circuit.

> [!mistake] Common mistakes
> - Saying "it's the volts that kill". Current kills; voltage drives it.
> - Thinking switched-off means safe. Always test for absence of voltage, and remember stored energy.
> - Grabbing a victim who is still in contact with the source.

> [!pagefoot]
> [[23 Source Notes|← Source notes]] [[23 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
