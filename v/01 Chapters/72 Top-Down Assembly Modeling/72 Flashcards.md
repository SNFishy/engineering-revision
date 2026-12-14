---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 72
page: "cards"
field: "cad"
tags: ["oc/ch72", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 72"]]})
```

> [!tabs]
> [[72 Source Notes|Source]] [[72 Simple Notes|Simple]] [[72 Trainers|Trainers]] [[72 Derivations|Derivs]] **Flashcards** [[72 Practice Questions|Questions]] [[72 Exam Paper|Paper]] [[72 Definitions|Defs]] [[72 Equations|Eqns]] [[71 Flashcards|◀ 71]] [[73 Flashcards|73 ▶]]

# 72 · Top-Down Assembly Modeling · Flashcards

> [!lede]
> 14 flashcards for chapter 72. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Key facts
#flashcards/oc/ch72/key-facts
Bottom-up assembly design?::Each part modelled independently, then assembled with mates.
Top-down assembly design?::Parts designed within the assembly using references to other components.
When is top-down useful?::Early product design where parts must fit existing geometry (covers, guards).
How do you capture neighbouring geometry in context?::Convert Entities from another component's edges.
What is a virtual part?::A part saved inside the assembly file until saved externally.
What does Edit Component do?::Switches to editing a part within the assembly.
Main risk of in-context modelling?::External references that break or cause slow, circular rebuilds.
What is a Thin Feature?::An extrude or revolve of an open/closed sketch with a set wall thickness.
Benefit of top-down modelling?::Parts update automatically when assembly geometry changes.

## Definitions
#flashcards/oc/ch72/definitions
Define: Bottom-up design::Designing parts separately and then assembling them.
Define: Top-down design::Designing parts in the context of the assembly.
Define: External reference::A dependency of one part's geometry on another component.
Define: Convert Entities::Projects existing edges into the active sketch.
Define: Thin feature::Feature giving a sketch a wall thickness.

> [!pagefoot]
> [[72 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
