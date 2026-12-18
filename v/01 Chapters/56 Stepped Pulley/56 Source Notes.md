---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 56
page: "source"
field: "cad"
title: "56 Stepped Pulley"
pdf_pages: [165, 187]
tags: ["oc/ch56", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 56"]]})
```

> [!tabs]
> **Source** [[56 Simple Notes|Simple]] [[56 Trainers|Trainers]] [[56 Derivations|Derivs]] [[56 Flashcards|Flashcards]] [[56 Practice Questions|Questions]] [[56 Exam Paper|Paper]] [[56 Definitions|Defs]] [[56 Equations|Eqns]] [[55 Source Notes|◀ 55]] [[57 Source Notes|57 ▶]]

# 56 · Stepped Pulley

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 56, "strip": true})
```

> [!hero] Chapter 56 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 165–187 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 56, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 56})
```

> [!toc]- Contents · 6 sections
> [[#Introduction|Introduction]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Cross-Section|Create the Cross-Section]] [[#Revolved Cut|Revolved Cut]] [[#Applying Material Appearance to Part|Applying Material Appearance to Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c56-001.webp|627]]
>
> After completing this chapter, students will be able to:
>
> Cross-Section-Based Modeling
>
> - Construct rotational cross-sections using centerlines.
>
> - Apply diametric dimensions relative to an axis.
>
> - Use symmetric relations to control sketch balance.
>
> Revolve Feature Creation
>
> - Generate solid geometry using Revolve Boss/Base.
>
> Revolve-Cut Operations
>
> - Apply Revolve-Cut to create stepped grooves.
>
> - Maintain symmetry using sketch constraints.
>
> Visualization and Display Techniques
>
> - Improve modeling clarity through appropriate display settings.
>
> Appearance and Material Representation
>
> - Apply material appearance at the part level.
>
> - Navigate the Appearance Manager.
>
> - Understand the difference between face-level, feature-level, and part-level appearance assignment.
>
> Parametric Control and Engineering Context
>
> - Modify diameters to simulate functional changes.
>
> Step pulleys are commonly used in mechanical power transmission systems to vary rotational speed by changing belt position across different diameters. Found in drill presses, lathes, and other machine tools, these pulleys allow discrete speed adjustments without complex gearing.
>
> In this chapter, we model a multi-step drive pulley using revolve-based features. The workflow reinforces axis-based modeling, diametric dimensioning, symmetric sketch construction, and material appearance assignment. This example demonstrates how rotational components are efficiently created from carefully constructed cross-sections.
>
> ![[c56-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c56-003.webp|564]]
>
> Select Advanced mode.
>
> ![[c56-004.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c56-005.webp|515]]
>
> ![[c56-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c56-007.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c56-008.webp|564]]
>
> ![[c56-009.webp|564]]
>
> ![[c56-010.webp|564]]
>
> ![[c56-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c56-012.webp|564]]

## Create the Cross-Section

> [!sec]- Read Create the Cross-Section
> ![[c56-013.webp|585]]
>
> ![[c56-014.webp|585]]
>
> Create a horizontal and a vertical infinite-length centerline, passing through the origin.
>
> ![[c56-015.webp|585]]
>
> Create the sketch for the cross-section as shown.
>
> To create the diametric dimensions, click on the line, then the centerline, and move the cursor below the centerline.
>
> ![[c56-016.webp|585]]
>
> **Click** to exit the sketch mode.
>
> ![[c56-017.webp|585]]
>
> Select the horizontal axis as the axis of revolution. Click on the check mark to complete the feature.
>
> ![[c56-018.webp|475]]

## Revolved Cut

> [!sec]- Read Revolved Cut
> ![[c56-019.webp|585]]
>
> ![[c56-020.webp|585]]
>
> ![[c56-021.webp|209]]
>
> Draw a horizontal centerline. Draw a vertical centerline starting at the mid-point of the line at the top as shown.
>
> ![[c56-022.webp|585]]
>
> Then draw the sketch for the cross-section as shown.
>
> ![[c56-023.webp|585]]
>
> The resulting sketch is shown below.
>
> ![[c56-024.webp|575]]
>
> Repeat this process to create the remaining two sketch loops as shown.
>
> ![[c56-025.webp|480]]
>
> **Click** to exit the sketch mode.
>
> ![[c56-026.webp|585]]
>
> ![[c56-027.webp|585]]
>
> ![[c56-028.webp|585]]
>
> The resulting revolved cut is shown below.
>
> ![[c56-029.webp|514]]
>
> ![[c56-030.webp|537]]

## Applying Material Appearance to Part

> [!sec]- Read Applying Material Appearance to Part
> Click on the Appearance manager to select it.
>
> ![[c56-031.webp|554]]
>
> ![[c56-032.webp|585]]
>
> ![[c56-033.webp|585]]
>
> ![[c56-034.webp|585]]
>
> 1. Select the appearance color from the manager. 2. Drag and drop the appearance on the Part 3. The appearance can be applied at the level of the face, feature, body, or part. 4. In this case, select the Part option from the pop-up. THE PART IS NOW COMPLETE.
>
> In this chapter, you modeled a multi-step drive pulley using revolve-based techniques and symmetric sketch construction. By creating a controlled cross-section and applying revolve and revolve-cut features, complex rotational geometry was generated efficiently and accurately.
>
> This workflow highlights the power of axis-based modeling for mechanical components, including pulleys, gears, bushings, and flywheels. Mastery of revolve operations and diametric dimensioning is essential for modeling power transmission components and other rotational systems.

> [!pagefoot]
> [[56 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
