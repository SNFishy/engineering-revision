---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 23
page: "cards"
field: "elec"
tags: ["oc/ch23", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] [[23 Simple Notes|Simple]] [[23 Trainers|Trainers]] [[23 Derivations|Derivs]] **Flashcards** [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Flashcards|◀ 22]] [[24 Flashcards|24 ▶]]

# 23 · Electrical Safety · Flashcards

> [!lede]
> 28 flashcards for chapter 23. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Physiology
#flashcards/oc/ch23/physiology
What actually causes injury in an electric shock?::Current through the body (voltage is what drives it).
Roughly what current can be felt?::About 1 mA.
What current range causes "can't let go"?::Roughly 10–20 mA AC across the hand.
What current through the chest can cause ventricular fibrillation?::Around 100 mA (lower for some people and paths).
Why is 50/60 Hz AC more dangerous than DC?::It repeatedly stimulates nerves and muscles, causing sustained contraction and fibrillation.
How does current burn tissue?::By I²R heating, especially at entry and exit points.

## Paths and resistance
#flashcards/oc/ch23/paths-and-resistance
Why is a bird on a single power line safe?::Both feet are at the same voltage, so no current flows through it.
Why is touching one live wire while standing on the ground dangerous?::The system is earthed, so a path is completed through you to ground.
Which body paths are most dangerous?::Hand-to-hand and hand-to-foot, because they cross the chest/heart.
Approximate resistance of dry skin vs wet skin?::Dry 100 kΩ or more; wet or broken skin can be under 1 kΩ.
Body current for 120 V and 1 kΩ body resistance?::120 mA (very dangerous).

## Safe practice
#flashcards/oc/ch23/safe-practice
What is lock-out/tag-out?::Isolating an energy source, locking the disconnect and tagging it so it cannot be switched on while you work.
What must you do after locking out?::Test that the circuit is dead with a meter you have proved on a known live source.
Why work with one hand?::To avoid a hand-to-hand current path across the chest.
What must you do before rescuing a shocked person?::Remove the source (switch off) or move them using a dry non-conductor.
Name three forms of stored energy that need releasing.::Charged capacitors, compressed springs/pressure, raised loads (gravity).

## Safe design
#flashcards/oc/ch23/safe-design
Why are metal appliance cases earthed?::A live-to-case fault then flows to earth and blows the fuse instead of shocking the user.
What does an RCD/GFCI detect?::An imbalance between live and neutral currents (leakage to earth) of a few mA.
What is double insulation?::Two independent insulation layers so no exposed metal can become live; no earth needed.
Why never connect an ammeter across a supply?::It has very low resistance, so it short-circuits the supply.

## Definitions
#flashcards/oc/ch23/definitions
Define: Electric shock::The physiological effect of current passing through the body.
Define: Ventricular fibrillation::Uncoordinated twitching of the heart's ventricles so it stops pumping; can be caused by about 100 mA through the chest.
Define: Let-go current::The highest current at which a person can still release a gripped conductor (about 10–20 mA AC).
Define: Lock-out/tag-out::Procedure of isolating, locking and labelling energy sources before work so they cannot be re-energised.
Define: Earthing (grounding)::Connecting exposed metal or one side of a supply to the earth so faults flow safely to ground.
Define: RCD (GFCI)::Residual current device / ground fault circuit interrupter: trips when live and neutral currents differ by a few milliamps.
Define: Double insulation::Construction with two independent layers of insulation so the user cannot touch metal that could become live.

## Equations
#flashcards/oc/ch23/equations
Write the equation: Body current::$$I_{body} = \frac{E}{R_{body}}$$

> [!pagefoot]
> [[23 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
