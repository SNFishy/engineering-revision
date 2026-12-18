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

## Why render
A **render** is a photo-realistic image of a CAD model. Renders are used to show clients a product before it is made, for marketing, for design reviews, and to check how colours and materials look together. SOLIDWORKS Visualize is a separate program that takes CAD models and produces high-quality images and animations.

## Appearances
Every part (or face) is given an **appearance** that describes how its surface looks: colour, glossiness, roughness, transparency and any texture or pattern. Visualize includes libraries of realistic materials (brushed aluminium, rubber, glass, painted plastic). Getting appearances right, including subtle details like slight roughness on plastic, makes a huge difference to realism.

## Lighting and environments
Realistic images depend on lighting. Visualize uses **HDR environment images** that surround the model with real-world light and reflections, such as a studio or an outdoor scene. Extra lights can be added to highlight details. Reflective materials look only as good as what they reflect, so choosing the environment is part of the art.

## Cameras
A **camera** sets the viewpoint, the field of view (like a lens's focal length) and **depth of field**, which blurs the background to draw attention to the product. Using a slightly elevated three-quarter view, as product photographers do, usually shows a product best.

## Render modes
Visualize can render quickly in a preview mode or more accurately with **ray tracing**, which simulates how light bounces between surfaces. More passes give a cleaner image but take longer. **Denoising** reduces graininess so images finish faster.

## From render to decision
Renders help people make decisions before money is spent on tooling. But they can also mislead: a render shows an idealised product, so they should be used alongside physical prototypes for judging things like size, feel and real-world finish.

> [!mistake] Common mistakes
> - Expecting a render to change part material properties.
> - Choosing the highest quality for quick previews (very slow).

> [!pagefoot]
> [[62 Source Notes|← Source notes]] [[62 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
