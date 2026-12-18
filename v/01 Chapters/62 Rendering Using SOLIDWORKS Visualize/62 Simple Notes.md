---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 62
page: "simple"
field: "cad"
tags: ["oc/ch62", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 62"]]})
```

> [!tabs]
> [[62 Source Notes|Source]] **Simple** [[62 Trainers|Trainers]] [[62 Derivations|Derivs]] [[62 Flashcards|Flashcards]] [[62 Practice Questions|Questions]] [[62 Exam Paper|Paper]] [[62 Definitions|Defs]] [[62 Equations|Eqns]] [[61 Simple Notes|◀ 61]] [[63 Simple Notes|63 ▶]]

# 62 · Rendering Using SOLIDWORKS Visualize (simple)

> [!lede]
> Notes for chapter 62 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 62, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 62, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 62})
```

> [!oneline] In one sentence
> SOLIDWORKS Visualize makes photorealistic images by importing CAD, applying appearances, choosing an HDR environment and camera, and rendering with a chosen quality profile.

## Setup
- Enable the Visualize add-in; launch from the Visualize tab; Easy Mode palette.
- Projects saved as [[62 Definitions#svpj|.svpj]].

## Look
- Appearances from local/cloud libraries; [[62 Definitions#HDR environment|HDR environment]] sets lighting, reflections and shadows.
- Camera: perspective, brightness, preset angles.

## Render
- [[62 Definitions#Render profile|Render profiles]] (Fast/Accurate/Preview) trade quality for time; GPU accelerated; output image.

> [!mistake] Common mistakes
> - Expecting a render to change part material properties.
> - Choosing the highest quality for quick previews (very slow).

> [!pagefoot]
> [[62 Source Notes|← Source notes]] [[62 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
