---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 55
page: "source"
field: "cad"
title: "55 Shaft"
pdf_pages: [143, 164]
tags: ["oc/ch55", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 55"]]})
```

> [!tabs]
> **Source** [[55 Simple Notes|Simple]] [[55 Trainers|Trainers]] [[55 Derivations|Derivs]] [[55 Flashcards|Flashcards]] [[55 Practice Questions|Questions]] [[55 Exam Paper|Paper]] [[55 Definitions|Defs]] [[55 Equations|Eqns]] [[54 Source Notes|◀ 54]] [[56 Source Notes|56 ▶]]

# 55 · Shaft

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 55, "strip": true})
```

> [!hero] Chapter 55 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 143–164 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 55, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 55})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Learning Objectives|Learning Objectives]] [[#Introduction|Introduction]] [[#Part modeling|Part modeling]] [[#Chapter Summary|Chapter Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c55-001.webp|644]]

## Learning Objectives

> [!sec]- Read Learning Objectives
> By the end of this chapter, students will be able to:
>
> - Create rotationally symmetric components using Revolved Boss/Base
>
> - Apply design intent using centerlines and symmetry
>
> - Construct complex profiles using lines and arcs with geometric relations
>
> - Use Extruded Cut (Mid-Plane) for symmetric material removal
>
> - Create Revolved Cuts for axisymmetric features
>
> - Apply Fillet and Chamfer features appropriately
>
> - Understand how modeling decisions affect manufacturability

## Introduction

> [!sec]- Read Introduction
> Shafts are fundamental mechanical components used in power transmission systems. They are commonly manufactured using turning operations, making them well-suited for revolved modeling techniques in CAD.
>
> In this chapter, you will build a shaft using:
>
> - Revolved base geometry
>
> - Profile cuts
>
> - Symmetric material removal
>
> - Finishing features (fillets and chamfers)
>
> This chapter reinforces symmetry, feature sequencing, and design intent through the creation of a shaft using revolved geometry and controlled material removal.

## Part modeling

> [!sec]- Read Part modeling
> ![[c55-002.webp|585]]
>
> ![[c55-003.webp|585]]
>
> ![[c55-004.webp|585]]
>
> ![[c55-005.webp|585]]
>
> ![[c55-006.webp|585]]
>
> ![[c55-007.webp|585]]
>
> ![[c55-008.webp|585]]
>
> Create a horizontal and a vertical infinite-length centerline, passing through the origin as shown.
>
> ![[c55-009.webp|585]]
>
> Create the sketch for the cross-section as shown below.
>
> ![[c55-010.webp|585]]
>
> ![[c55-011.webp|585]]
>
> ![[c55-012.webp|585]]
>
> **dimension** command, as shown below.
>
> NOTE: To create the diametric dimensions, click on the line, then the centerline, and move the cursor below the centerline.
>
> ![[c55-013.webp|633]]
>
> ![[c55-014.webp|585]]
>
> ![[c55-015.webp|585]]
>
> Select the horizontal axis as the axis of revolution. Click on the check mark to complete the feature.
>
> ![[c55-016.webp|585]]
>
> ![[c55-017.webp|585]]
>
> ![[c55-018.webp|585]]
>
> ![[c55-019.webp|585]]
>
> ![[c55-020.webp|585]]
>
> ![[c55-021.webp|540]]
>
> ![[c55-022.webp|585]]
>
> ![[c55-023.webp|585]]
>
> **dimension** command, as shown below.
>
> ![[c55-024.webp|585]]
>
> ![[c55-025.webp|585]]
>
> ![[c55-026.webp|585]]
>
> ![[c55-027.webp|585]]
>
> ![[c55-028.webp|585]]
>
> ![[c55-029.webp|585]]
>
> The completed profile cut is shown below.
>
> ![[c55-030.webp|585]]
>
> ![[c55-031.webp|585]]
>
> ![[c55-032.webp|585]]
>
> ![[c55-033.webp|556]]
>
> ![[c55-034.webp|585]]
>
> **dimension** command, as shown below.
>
> ![[c55-035.webp|585]]
>
> ![[c55-036.webp|585]]
>
> Create a horizontal, infinite-length centerline passing through the origin, as shown.
>
> ![[c55-037.webp|585]]
>
> ![[c55-038.webp|585]]
>
> ![[c55-039.webp|585]]
>
> Click on the check mark to complete the feature.
>
> ![[c55-040.webp|584]]
>
> The completed cut is shown below.
>
> ![[c55-041.webp|585]]
>
> ![[c55-042.webp|585]]
>
> Click on the check mark to complete the feature.
>
> ![[c55-043.webp|584]]
>
> The resulting fillets are shown below.
>
> ![[c55-044.webp|585]]
>
> ![[c55-045.webp|585]]
>
> Click on the check mark to complete the feature.
>
> The resulting chamfers are shown below.
>
> ![[c55-046.webp|585]]
>
> THE PART IS NOW COMPLETE.
>
> ![[c55-047.webp|585]]

## Chapter Summary

> [!sec]- Read Chapter Summary
> In this chapter, you learned how to model a shaft using:
>
> - Revolved base geometry
>
> - Symmetric extruded cuts
>
> - Revolved cuts
>
> - Fillets and chamfers
>
> These techniques are essential for designing rotational components and form the foundation for more advanced mechanical parts.

> [!pagefoot]
> [[55 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
