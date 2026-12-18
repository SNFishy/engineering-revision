---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 59
page: "source"
field: "cad"
title: "59 Spatial Tube Frame"
pdf_pages: [253, 272]
tags: ["oc/ch59", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 59"]]})
```

> [!tabs]
> **Source** [[59 Simple Notes|Simple]] [[59 Trainers|Trainers]] [[59 Derivations|Derivs]] [[59 Flashcards|Flashcards]] [[59 Practice Questions|Questions]] [[59 Exam Paper|Paper]] [[59 Definitions|Defs]] [[59 Equations|Eqns]] [[58 Source Notes|◀ 58]] [[60 Source Notes|60 ▶]]

# 59 · Spatial Tube Frame

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 59, "strip": true})
```

> [!hero] Chapter 59 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 253–272 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 59, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 59})
```

> [!toc]- Contents · 7 sections
> [[#Introduction|Introduction]] [[#Spatial Tube Frame Element|Spatial Tube Frame Element]] [[#Create a New Part Start SolidWorks.|Create a New Part Start SolidWorks.]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]] [[#Chapter Summary|Chapter Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c59-001.webp|601]]

## Spatial Tube Frame Element

> [!sec]- Read Spatial Tube Frame Element
> Chapter Learning Objectives After completing this chapter, students will be able to:
>
> Three-Dimensional Sketching
>
> - Create 3D sketches using the 3D Sketch tool.
>
> - Control sketch orientation using the Tab key to switch between planes.
>
> - Interpret axis indicators (XY, YZ, ZX) during 3D sketching.
>
> - Dimension spatial line segments in three-dimensional space.
>
> - Apply Sketch Fillet to smooth directional transitions.
>
> - Maintain geometric continuity in a multi-segment 3D path.
>
> - Ensure fully defined 3D sketch geometry.
>
> Reference Geometry
>
> - Create reference planes using edges and endpoints as references.
>
> - Position sweep profiles on non-default planes.
>
> Sweep Feature Creation
>
> - Apply the Pierce relation to connect a profile to a 3D path.
>
> - Generate solid geometry using Swept Boss/Base.
>
> - Understand the difference between planar sweeps and spatial sweeps.
>
> - Modify path dimensions to observe spatial geometry updates.
>
> - Adjust profile diameter to change cross-sectional thickness.
>
> Engineering Context
>
> - Relate 3D sweep modeling to structural members and tubular components.
>
> - Recognize applications in frames, piping, supports, and curved beams.
>
> Many real engineering components follow complex three-dimensional paths. Tubular frames, piping systems, roll cages, and structural supports often change direction in space rather than remaining confined to a single plane.
>
> In this chapter, we construct a three-dimensional sweep using a 3D sketch as the path. The workflow introduces spatial sketching, reference plane creation, and profile control using the Pierce relation. This approach demonstrates how SolidWorks can generate geometry along fully three-dimensional trajectories.

## Create a New Part Start SolidWorks.

> [!sec]- Read Create a New Part Start SolidWorks.
> ![[c59-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c59-003.webp|567]]
>
> Select Advanced mode.
>
> ![[c59-004.webp|564]]
>
> Note that Part is selected under default templates in the dialog box. Click .
>
> ![[c59-005.webp|481]]
>
> Close the sketch window.
>
> ![[c59-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c59-007.webp|606]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c59-008.webp|564]]
>
> ![[c59-009.webp|564]]
>
> ![[c59-010.webp|564]]
>
> ![[c59-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c59-012.webp|544]]

## Create the Part

> [!sec]- Read Create the Part
> Click on the Sketch tab on the Command Manager ribbon.
>
> ![[c59-013.webp|550]]
>
> ![[c59-014.webp|184]]
>
> ![[c59-015.webp|350]]
>
> **Sketch** from the mini toolbar. 3D Sketch can be used to create 3 dimensional profiles.
>
> ![[c59-016.webp|564]]
>
> In a 3D sketch, the cursor shows letters (XY/YZ/ZX) to indicate on which plane the sketch entity is being created. Use Tab key to cycle between the sketching planes at any instance.
>
> ![[c59-017.webp|498]]
>
> Note that the respective axes are highlighted at the origin.
>
> By default, XY is the sketching plane. Snap the first point to the origin as shown below.
>
> ![[c59-018.webp|595]]
>
> Note that the cursor indicates XY as the sketching plane.
>
> Move the cursor to align and snap the second point on the X-axis as shown below.
>
> ![[c59-019.webp|586]]
>
> Move the cursor to align and snap the next point to the Y axis as shown below.
>
> ![[c59-020.webp|598]]
>
> Press the Tab key to change the sketching plane to YZ. Move the cursor to align and snap the next point to along Z axis as shown below.
>
> ![[c59-021.webp|596]]
>
> Note that the cursor indicates YZ as the sketching plane.
>
> Next move the cursor down to align and snap the next point to the Y axis as shown below.
>
> ![[c59-022.webp|591]]
>
> Press the Tab key to change the sketching plane to ZX. Move the cursor to align and snap the next point to the X axis as shown below.
>
> ![[c59-023.webp|620]]
>
> Note that the cursor indicates ZX as the sketching plane.
>
> Press Esc key to exit the line tool.
>
> ![[c59-024.webp|585]]
>
> This completes the basic Sweep Path. Fillets are to be added to the sketch to complete it.
>
> ![[c59-025.webp|564]]
>
> Select the four corners as indicated below. Set the Fillet radius to 1in.
>
> ![[c59-026.webp|639]]
>
> ![[c59-027.webp|545]]
>
> Click to exit the sketch mode.
>
> Click Reference Geometry from the Features tab and pick Plane from the dropdown menu.
>
> ![[c59-028.webp|597]]
>
> Select the endpoint and edge of the 3DSketch1 shown below as the First and Second References.
>
> ![[c59-029.webp|604]]
>
> ![[c59-030.webp|564]]
>
> ![[c59-031.webp|564]]
>
> Draw a circle as shown below. Make sure not to snap the circle or its center to any constraint with respect to the origin.
>
> ![[c59-032.webp|491]]
>
> Use Smart Dimension tool and set the diameter of the circle to 0.625 in as shown below.
>
> ![[c59-033.webp|441]]
>
> Rotate to view the 3DSketch1 curve clearly. Hold Ctrl to select the centerpoint of the circle and the edge of the 3DSketch1. Add a Pierce relation between them.
>
> ![[c59-034.webp|603]]
>
> ![[c59-035.webp|564]]
>
> Click to exit the sketch.
>
> ![[c59-036.webp|564]]
>
> ![[c59-037.webp|564]]
>
> Select the Sketch1 as the Sweep Profile and the 3DSketch1 as the Sweep Path . Leave the Options at default Follow Path and Minimum Twist.
>
> ![[c59-038.webp|643]]
>
> Click here for more details on Sweep Command
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c59-039.webp|564]]
>
> Click to save the part.

## Chapter Summary

> [!sec]- Read Chapter Summary
> In this chapter, you created a three-dimensional structural component using a sweep along a spatial path. The workflow introduced 3D sketching, reference plane creation, and profile control using the Pierce relation.
>
> This technique is widely used in modeling tubular frames, piping systems, and structural members that follow complex three-dimensional paths.

> [!pagefoot]
> [[59 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
