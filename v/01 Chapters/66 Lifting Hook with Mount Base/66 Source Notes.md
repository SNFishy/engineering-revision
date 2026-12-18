---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 66
page: "source"
field: "cad"
title: "66 Lifting Hook with Mount Base"
pdf_pages: [461, 503]
tags: ["oc/ch66", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 66"]]})
```

> [!tabs]
> **Source** [[66 Simple Notes|Simple]] [[66 Trainers|Trainers]] [[66 Derivations|Derivs]] [[66 Flashcards|Flashcards]] [[66 Practice Questions|Questions]] [[66 Exam Paper|Paper]] [[66 Definitions|Defs]] [[66 Equations|Eqns]] [[65 Source Notes|◀ 65]] [[67 Source Notes|67 ▶]]

# 66 · Lifting Hook with Mount Base

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 66, "strip": true})
```

> [!hero] Chapter 66 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 461–503 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 66, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 66})
```

> [!toc]- Contents · 7 sections
> [[#Introduction|Introduction]] [[#Lifting Hook with Mounting Base|Lifting Hook with Mounting Base]] [[#Create a New Part: Hook|Create a New Part: Hook]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]] [[#Chapter Summary|Chapter Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c66-001.webp|615]]

## Lifting Hook with Mounting Base

> [!sec]- Read Lifting Hook with Mounting Base
> After completing this chapter, students will be able to:
>
> Advanced Sketch Construction
>
> - Create complex 2D profiles using lines, circles, tangent arcs, and center point arcs.
>
> - Apply geometric relations such as tangent, horizontal, and vertical to control curvature.
>
> - Fully define multi-arc sketches while maintaining smooth transitions.
>
> - Use construction geometry to support feature placement.
>
> Curved Geometry & Profile Control
>
> - Control arc radii and positioning using dimensional constraints.
>
> Revolve and Hybrid Feature Modeling
>
> - Create rotational features using Revolve Boss/Base with partial angles (e.g., 90°).
>
> - Define an axis of revolution using reference geometry.
>
> Text and Aesthetic Features
>
> - Create sketch text along a reference curve.
>
> - Align and format text using custom font and height settings.
>
> - Generate raised or embossed text using Extruded Boss/Base.
>
> - Apply appearance properties to selected faces for visual distinction.
>
> Reference Geometry & Spatial Control
>
> - Create offset planes to support advanced feature placement.
>
> - Generate reference axes from intersecting planes.
>
> Feature Reuse and Geometry Projection
>
> - Use Convert Entities to reuse existing geometry.
>
> - Create features based on projected geometry.
>
> Model Refinement and Structural Detailing
>
> - Apply large-radius fillets to improve structural transitions.
>
> - Position mounting holes using reference geometry.
>
> Parametric Control & Engineering Context
>
> - Modify key dimensions (hook radius, base size, hole diameter) to test model robustness.
>
> - Relate the modeled component to real-world lifting hardware applications.

## Create a New Part: Hook

> [!sec]- Read Create a New Part: Hook
> ![[c66-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c66-003.webp|564]]
>
> Select Advanced mode.
>
> ![[c66-004.webp|537]]
>
> Note that Part is selected under default templates in the dialog box. Click .
>
> ![[c66-005.webp|564]]
>
> ![[c66-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c66-007.webp|563]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c66-008.webp|591]]
>
> ![[c66-009.webp|564]]
>
> ![[c66-010.webp|564]]
>
> ![[c66-011.webp|564]]
>
> Select MMGS , Leave the decimals at TWO places for Basic Units.
>
> ![[c66-012.webp|564]]

## Create the Part

> [!sec]- Read Create the Part
> ![[c66-013.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c66-014.webp|564]]
>
> Draw a profile as shown below. Make sure to snap the lines to the vertical and horizontal constraints as required.
>
> ![[c66-015.webp|469]]
>
> ![[c66-016.webp|564]]
>
> Set the following dimensions for the lines.
>
> ![[c66-017.webp|564]]
>
> ![[c66-018.webp|564]]
>
> Draw a circle as shown below.
>
> ![[c66-019.webp|461]]
>
> Set the following dimensions to define the circle’s diameter and its position relative to the origin.
>
> ![[c66-020.webp|467]]
>
> ![[c66-021.webp|564]]
>
> Draw an arc tangent to the left vertical edge as shown below.
>
> ![[c66-022.webp|439]]
>
> Hold Ctrl key and select both the end point of the arc and its center. Add Vertical relation to make it a quarter circle.
>
> ![[c66-023.webp|564]]
>
> Use the Tangent Arc Tool again and create a second arc tangent to the first arc as shown below.
>
> ![[c66-024.webp|430]]
>
> Hold Ctrl key and select both the end point of the arc and its center.
>
> Add Horizontal relation to make it a quarter circle.
>
> ![[c66-025.webp|628]]
>
> Use Smart Dimension tool and set the radii of the arcs as shown below.
>
> ![[c66-026.webp|564]]
>
> Use the Line Tool to draw a horizontal line from the endpoint of the second arc as shown below.
>
> ![[c66-027.webp|533]]
>
> Use Smart Dimension tool and set the length of the edge as 20mm as shown below.
>
> ![[c66-028.webp|492]]
>
> ![[c66-029.webp|577]]
>
> The completed sketch should be as follows. Rearrange the dimensions if needed for a clear view of the sketch entities.
>
> ![[c66-030.webp|564]]
>
> Click Exit Sketch to exit the sketch mode.
>
> ![[c66-031.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c66-032.webp|564]]
>
> tool .
>
> Select Blind for Direction 1 and enter 5 mm for the depth.
>
> ![[c66-033.webp|492]]
>
> Click from Boss-Extrude PropertyManager to finish the Extrude.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c66-034.webp|366]]
>
> Click to save the part.
>
> ![[c66-035.webp|562]]
>
> ![[c66-036.webp|564]]
>
> Hover the cursor on the inner arc of the model to reveal its center and snap the arc center to it. Draw an arc as shown below.
>
> ![[c66-037.webp|564]]
>
> Hold Ctrl to select both the end points of the arc. Add a Horizontal relation between them.
>
> ![[c66-038.webp|639]]
>
> Use Smart Dimension tool and set the radius of the arc as 22mm as shown below and position it 40mm towards the right from origin.
>
> ![[c66-039.webp|412]]
>
> Select the Arc and convert into a reference geometry by checking For Construction.
>
> ![[c66-040.webp|542]]
>
> ![[c66-041.webp|564]]
>
> Select the reference arc under Curves as a reference for the text. Type LIFT HERE under Text. Center Align the text to the curve. Uncheck Use document font and click Font to customize the font.
>
> ![[c66-042.webp|564]]
>
> Set the font Height to 6mm and select a suitable font and style to fit the text along the curve.
>
> ![[c66-043.webp|421]]
>
> ![[c66-044.webp|601]]
>
> Click here for more details on Sketch
>
> Click Exit Sketch to exit the sketch.
>
> ![[c66-045.webp|564]]
>
> Select Extruded Boss/Base tool.
>
> ![[c66-046.webp|564]]
>
> Hold CTRL and preselect all the faces of the text as shown below.
>
> ![[c66-047.webp|456]]
>
> ![[c66-048.webp|490]]
>
> Go to Appearances(color) > Painted > Sprayed and Select red spray paint.
>
> ![[c66-049.webp|564]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c66-050.webp|265]]
>
> Click to save the part.
>
> Click Reference Geometry from the Features tab and pick Plane from the dropdown menu.
>
> ![[c66-051.webp|564]]
>
> Expand the Feature Tree and select the Front Plane as First Reference. Set the offset distance to 10 mm. Check Flip Offset to place the plane behind the part as shown below.
>
> ![[c66-052.webp|594]]
>
> Click Reference Geometry from the Features tab again and pick Axis from the dropdown menu.
>
> ![[c66-053.webp|564]]
>
> Expand the Feature Tree and Pick Two Planes then select the Top Plane and Plane1 under Selections.
>
> ![[c66-054.webp|530]]
>
> ![[c66-055.webp|564]]
>
> Rotate the model, right-click on the bottom face and click on Sketch from the Mini Toolbar.
>
> ![[c66-056.webp|609]]
>
> ![[c66-057.webp|564]]
>
> Snap the corners of the rectangle to the edges as shown below.
>
> ![[c66-058.webp|564]]
>
> Use Smart Dimension tool and set the length of the rectangle as 30mm as shown below.
>
> ![[c66-059.webp|591]]
>
> Click to exit the sketch.
>
> ![[c66-060.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c66-061.webp|564]]
>
> .
>
> Expand the Feature Tree and select Axis1 for Axis of Revolution. Select Blind for Direction 1. Enter 90° for Angle 1.
>
> ![[c66-062.webp|536]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c66-063.webp|386]]
>
> Click to save the part.
>
> Rotate the model to right click the small rectangular face and click on Sketch from the Mini Toolbar.
>
> ![[c66-064.webp|564]]
>
> ![[c66-065.webp|525]]
>
> Select the bottom rectangular face of the model as shown below.
>
> ![[c66-066.webp|535]]
>
> ![[c66-067.webp|564]]
>
> Click to exit the sketch.
>
> ![[c66-068.webp|564]]
>
> Select Extruded Boss/Base tool.
>
> Set Blind for Direction 1. Enter 40 mm for the depth. Check Merge Result.
>
> ![[c66-069.webp|564]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c66-070.webp|332]]
>
> Click to save the part.
>
> Pick Fillet tool on the Features tab in the CommandManager ribbon.
>
> ![[c66-071.webp|564]]
>
> Set the Fillet type to Symmetric and set the radius to 15mm.
>
> Pick the two edges as shown below.
>
> ![[c66-072.webp|560]]
>
> Click .
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c66-073.webp|492]]
>
> Click to save the part.
>
> Right-click on the Top Face of the bottom block and click on Sketch from the Mini Toolbar.
>
> ![[c66-074.webp|468]]
>
> ![[c66-075.webp|564]]
>
> Hover the cursor on the arc to reveal its center. Snap the center of the circle to it as shown below.
>
> ![[c66-076.webp|564]]
>
> Draw a circle as shown below and Use Smart Dimension tool and set the diameter of the circle as 12 mm.
>
> ![[c66-077.webp|564]]
>
> Click to exit the sketch.
>
> ![[c66-078.webp|564]]
>
> ![[c66-079.webp|564]]
>
> tool from the Features tab on the CommandManager ribbon. Select Up to Next for Direction 1.
>
> ![[c66-080.webp|564]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c66-081.webp|429]]
>
> Click to save the part.

## Chapter Summary

> [!sec]- Read Chapter Summary
> This chapter demonstrated how to create a hook component using sketch geometry and feature-based modeling tools. You learned how to construct curved profiles and generate solid geometry based on those sketches. Hooks are commonly used in lifting and support applications, and this example highlights how CAD tools can be used to design components that must satisfy both geometric and structural requirements.

> [!pagefoot]
> [[66 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
