---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 54
page: "source"
field: "cad"
title: "54 Pulley"
pdf_pages: [123, 142]
tags: ["oc/ch54", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 54"]]})
```

> [!tabs]
> **Source** [[54 Simple Notes|Simple]] [[54 Trainers|Trainers]] [[54 Derivations|Derivs]] [[54 Flashcards|Flashcards]] [[54 Practice Questions|Questions]] [[54 Exam Paper|Paper]] [[54 Definitions|Defs]] [[54 Equations|Eqns]] [[53 Source Notes|◀ 53]] [[55 Source Notes|55 ▶]]

# 54 · Pulley

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 54, "strip": true})
```

> [!hero] Chapter 54 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 123–142 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 54, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 54})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Create a New Part: Revolve Example|Create a New Part: Revolve Example]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c54-001.webp|587]]
>
> Chapter Learning Objectives After completing this chapter, students will be able to:
>
> **CAD Environment & Setup**
>
> - Create and save a new SolidWorks part using consistent file naming and folder organization.
>
> - Configure document properties.
>
> - Select an appropriate sketch plane based on intended part orientation. Sketching for Revolved Geometry
>
> - Construct half-profile sketches suitable for rotational modeling.
>
> - Use centerlines to define an axis of revolution.
>
> - Create and interpret diametric dimensions for axisymmetric parts.
>
> - Fully define sketches before generating 3D geometry. Revolve-Based Feature Creation
>
> - Generate solid geometry using Revolve Boss/Base. Symmetry and Body-Level Operations
>
> - Mirror an entire solid body using a reference plane.
>
> - Understand when body-level mirroring is preferred. Parametric Control & Model Verification
>
> - Maintain symmetry by anchoring geometry to the origin and reference axes.
>
> - Verify model geometry using standard views.

## Create a New Part: Revolve Example

> [!sec]- Read Create a New Part: Revolve Example
> ![[c54-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c54-003.webp|564]]
>
> Select Advanced mode.
>
> ![[c54-004.webp|559]]
>
> Note that Part is selected under default templates in the dialog box.
>
> Click .
>
> ![[c54-005.webp|457]]
>
> Come out of the sketch window.
>
> ![[c54-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c54-007.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c54-008.webp|564]]
>
> ![[c54-009.webp|564]]
>
> ![[c54-010.webp|564]]
>
> ![[c54-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Leave the decimals at TWO places for Basic Units.
>
> ![[c54-012.webp|523]]
>
> Click .

## Create the Part

> [!sec]- Read Create the Part
> ![[c54-013.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c54-014.webp|564]]
>
> Pick Vertical and Check Infinite Length. Snap the vertical reference line to the origin.
>
> ![[c54-015.webp|578]]
>
> ![[c54-016.webp|564]]
>
> Hold Ctrl key and select the origin and the bottom line as shown below.
>
> Add a Coincident relation between them to position the line with the origin.
>
> ![[c54-017.webp|530]]
>
> Hold Ctrl key and select the horizontal lines as shown below. Add an Equal relation between them.
>
> This makes the length of one line dependent on the other.
>
> ![[c54-018.webp|564]]
>
> Hold Ctrl key and select the top vertical lines as shown below.
>
> Add an Equal relation between them.
>
> ![[c54-019.webp|564]]
>
> Hold Ctrl key and select the bottom vertical lines as shown below.
>
> Add an Equal relation between them.
>
> ![[c54-020.webp|564]]
>
> select Smart Dimension tool from the Sketch tab.
>
> ![[c54-021.webp|564]]
>
> Pick the horizontal edge shown below to dimension its length.
>
> Move the cursor and snap the dimension as required. Then, the Modify dialog box appears to enter the value. Type the value and press Enter key or click to set the dimension.
>
> ![[c54-022.webp|515]]
>
> Similarly dimension the height of the vertical edge as shown below.
>
> ![[c54-023.webp|483]]
>
> Similiarly Pick these two edges to dimension the perpendicular distance between them.
>
> ![[c54-024.webp|564]]
>
> Pick an edge and a reference line parallel to it, move the cursor beyond the centerline to create a diametral dimension as shown in the two images below.
>
> ![[c54-025.webp|564]]
>
> ![[c54-026.webp|564]]
>
> Set the dimensions of the profile as shown below.
>
> ![[c54-027.webp|564]]
>
> Click to exit the sketch mode.
>
> ![[c54-028.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c54-029.webp|564]]
>
> .
>
> Select the vertical reference line for Axis of Revolution.
>
> Select Blind for Direction 1. Enter 360° deg for Angle 1.
>
> ![[c54-030.webp|601]]
>
> Click from the Revolve PropertyManager to finish the revolve operation.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c54-031.webp|564]]
>
> Click to save the part.
>
> Click here for more details on Revolve command
>
> ![[c54-032.webp|564]]
>
> Pick the inner top edge as shown below. Set the Chamfer type to Angle Distance .
>
> Set the chamfer distance to 1 in and the chamfer angle to 45°.
>
> ![[c54-033.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c54-034.webp|564]]
>
> Click to save the part.
>
> Click Mirror tool on the Features tab in the CommandManager ribbon.
>
> ![[c54-035.webp|564]]
>
> Expand the Feature tree in the graphics view and select Top Plane as the Mirror Face/Plane.
>
> Expand Bodies to Mirror and select the Entire body as shown.
>
> Enable Merge solids.
>
> ![[c54-036.webp|609]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c54-037.webp|427]]
>
> Click to save the part.
>
> Chapter Summary In this chapter, you created a rotational component using the Revolve feature. By constructing a welldefined cross-section and revolving it about an axis, complex symmetric geometry can be generated efficiently.
>
> Revolved features are commonly used in mechanical components such as pulleys, shafts, and bushings. Mastery of revolve-based modeling is essential for designing axisymmetric parts.

> [!pagefoot]
> [[54 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
