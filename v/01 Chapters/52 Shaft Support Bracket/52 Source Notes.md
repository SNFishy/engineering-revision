---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 52
page: "source"
field: "cad"
title: "52 Shaft Support Bracket"
pdf_pages: [63, 91]
tags: ["oc/ch52", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 52"]]})
```

> [!tabs]
> **Source** [[52 Simple Notes|Simple]] [[52 Trainers|Trainers]] [[52 Derivations|Derivs]] [[52 Flashcards|Flashcards]] [[52 Practice Questions|Questions]] [[52 Exam Paper|Paper]] [[52 Definitions|Defs]] [[52 Equations|Eqns]] [[51 Source Notes|◀ 51]] [[53 Source Notes|53 ▶]]

# 52 · Shaft Support Bracket

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 52, "strip": true})
```

> [!hero] Chapter 52 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 63–91 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 52, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 52})
```

> [!toc]- Contents · 7 sections
> [[#Introduction|Introduction]] [[#Parametric modeling|Parametric modeling]] [[#Design Intent: Choosing the initial sketch plane|Design Intent: Choosing the initial sk…]] [[#Create a New Part File|Create a New Part File]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c52-001.webp|588]]
>
> ● Explain the meaning of parametric modeling and how dimensions and constraints control part geometry. ● Identify design variables within sketches and features that can be modified to update a part efficiently. ● Understand the role of design intent.
>
> Design Intent & Initial Setup
>
> ● Select an appropriate initial sketch plane based on the desired front view and overall part orientation. ● Apply the principle of “keep it simple” by breaking complex geometry into manageable modeling steps. ● Recognize common sketching errors such as under-defined geometry, duplicate entities, and disconnected endpoints, and explain how they affect model stability.
>
> Constraint-Based Sketching
>
> ● Create structured sketches using centerlines, circles, and lines anchored to the origin. ● Apply geometric relations, including tangent, equal, coradial, vertical, and horizontal, to fully define sketches. ● Use trimming tools effectively.
>
> Refinement & Feature Integration
>
> ● Apply fillet features to smooth transitions between intersecting faces. ● Create secondary features by referencing existing geometry to maintain alignment and consistency. ● Ensure that all sketches are fully defined and that feature edits propagate predictably through the model.

## Parametric modeling

> [!sec]- Read Parametric modeling
> ● The feature-based parametric modeling technique enables the designer to incorporate the original design intent into the construction of the model. ● Parametric modeling allows dimensions and constraints to define geometry so that the model updates predictably when modified. ● Design variables embedded within sketches and features enable efficient design changes. ● A well-constructed parametric model reflects design intent, ensuring that modifications produce meaningful and controlled updates.

## Design Intent: Choosing the initial sketch plane

> [!sec]- Read Design Intent: Choosing the initial sk…
> ● Before creating the first sketch, carefully consider the initial sketch plane. ● Standard practice is to orient the part so that the front view provides the most informative and intuitive visualization of the geometry.
>
> ● Once a part has been created, it can be difficult to reorient the model without rebuilding features.
>
> For this reason, it is good practice to consider the overall orientation of the part before selecting the initial sketch plane.
>
> ![[c52-002.webp|458]]
>
> \*\*Design Intent: Keep it simple\*\*
>
> Breaking the part’s creation into simple steps is usually the best approach.
>
> Many common errors encountered when making parts are related to:
>
> ● Sketches ● Duplicate entities ● Under-defined geometries ● Endpoints of arcs and lines that do not meet
>
> The more complex the sketch:
>
> ● Errors are more likely to occur and ● They are harder to troubleshoot
>
> Design changes are easier to make when a part is created in simple steps.

## Create a New Part File

> [!sec]- Read Create a New Part File
> ![[c52-003.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c52-004.webp|564]]
>
> Select Advanced mode.
>
> ![[c52-005.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c52-006.webp|515]]
>
> ![[c52-007.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c52-008.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c52-009.webp|564]]
>
> ![[c52-010.webp|564]]
>
> ![[c52-011.webp|564]]
>
> ![[c52-012.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c52-013.webp|564]]

## Create the Part

> [!sec]- Read Create the Part
> ![[c52-014.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c52-015.webp|564]]
>
> Pick Vertical under Orientation and Check Infinite Length under Options. Snap the vertical reference line to the origin as shown below.
>
> ![[c52-016.webp|561]]
>
> Press Esc key to exit the line command.
>
> Select the Centerline tool from the Features tab again. Pick Horizontal Orientation and Check Infinite Length.
>
> Snap the horizontal reference line to the origin as shown below.
>
> ![[c52-017.webp|564]]
>
> Press Esc key to exit the line command.
>
> ![[c52-018.webp|564]]
>
> Draw a circle as shown below.
>
> ![[c52-019.webp|564]]
>
> ![[c52-020.webp|564]]
>
> Set the following dimensions to set the diameter of the circle and its position in vertical reference lines.
>
> ![[c52-021.webp|564]]
>
> ![[c52-022.webp|564]]
>
> ![[c52-023.webp|564]]
>
> Add Tangent relation between them.
>
> ![[c52-024.webp|550]]
>
> Repeat the above two steps to the edges as shown below.
>
> ![[c52-025.webp|564]]
>
> ![[c52-026.webp|183]]
>
> ![[c52-027.webp|363]]
>
> ![[c52-028.webp|564]]
>
> ![[c52-029.webp|530]]
>
> ![[c52-030.webp|564]]
>
> Select Trim to closest and select the edges of circle as shown below.
>
> ![[c52-031.webp|493]]
>
> ![[c52-032.webp|520]]
>
> **Click** to exit the sketch mode.
>
> ![[c52-033.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c52-034.webp|564]]
>
> .
>
> Select Blind for Direction 1 and enter 0.75 in for the depth.
>
> ![[c52-035.webp|529]]
>
> **Click** from Boss-Extrude PropertyManager to finish the Extrude.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c52-036.webp|359]]
>
> **Click** to save the part.
>
> ![[c52-037.webp|564]]
>
> ![[c52-038.webp|564]]
>
> Snap the first point of the rectangle as shown below.
>
> ![[c52-039.webp|529]]
>
> Snap the second point of the rectangle as shown below.
>
> ![[c52-040.webp|464]]
>
> **Click** to exit the sketch.
>
> ![[c52-041.webp|564]]
>
> Select Extruded Boss/Base tool in the Features tab from the CommandManager.
>
> Select Blind for Direction 1 and enter 1.5 in for the depth. Check Merge Result.
>
> ![[c52-042.webp|548]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c52-043.webp|564]]
>
> **Click** to save the part.
>
> ![[c52-044.webp|564]]
>
> **Pick** tool on the Features tab in the CommandManager ribbon.
>
> Set the Fillet type to Symmetric and set the radius to 0.5 in.
>
> Pick Both Top Edges as shown below.
>
> ![[c52-045.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c52-046.webp|486]]
>
> **Click** to save the part.
>
> Right-click on the front face of the top block and click on Sketch from the Mini Toolbar.
>
> ![[c52-047.webp|448]]
>
> ![[c52-048.webp|564]]
>
> Hover the cursor on the arc to reveal its center. Then snap the center of the circle to it as shown below.
>
> ![[c52-049.webp|519]]
>
> Hold Ctrl key and select the circle and arc as shown below. Add a Coradial relation between them.
>
> ![[c52-050.webp|564]]
>
> **Click** .
>
> ![[c52-051.webp|525]]
>
> **Click** to exit the sketch.
>
> ![[c52-052.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c52-053.webp|564]]
>
> Click Extruded Boss/Base tool .
>
> Select Blind for Direction 1 and enter 0.75 in for the depth.
>
> ![[c52-054.webp|564]]
>
> **Click** from Boss-Extrude PropertyManager to finish the Extrude.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> **Click** to save the part.
>
> Right-click on the front face of the top block and click on Sketch from the Mini Toolbar.
>
> ![[c52-055.webp|508]]
>
> ![[c52-056.webp|564]]
>
> Hover the cursor on the arc to reveal its center. Then snap the center of the circle to it as shown below.
>
> ![[c52-057.webp|540]]
>
> **Select** tool and set the diameter of the circle as 0.625 in as shown below.
>
> ![[c52-058.webp|458]]
>
> ![[c52-059.webp|564]]
>
> ![[c52-060.webp|117]]
>
> ![[c52-061.webp|454]]
>
> **Cut** tool from the Features tab on the CommandManager ribbon. Select Through All for Direction 1. Ensure that arrow is pointing towards the body.
>
> ![[c52-062.webp|471]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c52-063.webp|556]]
>
> **Click** to save the part.
>
> THE PART IS NOW COMPLETE.
>
> Chapter Summary In this chapter, you modeled a shaft support component using parametric sketching and feature-based modeling techniques. The workflow emphasized constraint-based sketching, feature sequencing, and the application of design intent.
>
> This example demonstrates how relatively simple features can be combined to create functional mechanical components. Shaft supports are widely used in rotating systems, making this a representative example of practical engineering design.

> [!pagefoot]
> [[52 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
