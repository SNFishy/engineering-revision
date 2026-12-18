---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 57
page: "source"
field: "cad"
title: "57 Hexagonal Bolt"
pdf_pages: [188, 209]
tags: ["oc/ch57", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 57"]]})
```

> [!tabs]
> **Source** [[57 Simple Notes|Simple]] [[57 Trainers|Trainers]] [[57 Derivations|Derivs]] [[57 Flashcards|Flashcards]] [[57 Practice Questions|Questions]] [[57 Exam Paper|Paper]] [[57 Definitions|Defs]] [[57 Equations|Eqns]] [[56 Source Notes|◀ 56]] [[58 Source Notes|58 ▶]]

# 57 · Hexagonal Bolt

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 57, "strip": true})
```

> [!hero] Chapter 57 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 188–209 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 57, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 57})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Create a New Part File|Create a New Part File]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c57-001.webp|216]]
>
> ![[c57-002.webp|367]]
>
> Chapter Learning Objectives After completing this chapter, students will be able to:
>
> CAD Environment & Setup
>
> - Create and save a new SolidWorks part file using appropriate naming conventions and folder organization.
>
> - Configure document properties.
>
> - Select appropriate sketch planes based on desired part orientation.
>
> Sketching with Reference Geometry
>
> - Create sketches using centerlines and reference geometry anchored at the origin.
>
> - Construct regular polygons using the Polygon tool.
>
> - Apply geometric constraints to fully define sketches.
>
> Feature-Based Solid Modeling
>
> - Create solid geometry using Extruded Boss/Base features.
>
> - Maintain alignment of features using reference geometry.
>
> Revolved Features and Axis-Based Modeling
>
> - Use centerlines to define axes of revolution.
>
> - Apply Revolved Cut to create axisymmetric material removal.
>
> Model Verification & Engineering Context
>
> - Inspect the final model using standard and isometric views.
>
> - Relate CAD geometry to real-world mechanical fasteners.

## Create a New Part File

> [!sec]- Read Create a New Part File
> ![[c57-003.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c57-004.webp|564]]
>
> Select Advanced mode.
>
> ![[c57-005.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c57-006.webp|515]]
>
> ![[c57-007.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c57-008.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c57-009.webp|564]]
>
> ![[c57-010.webp|564]]
>
> ![[c57-011.webp|564]]
>
> ![[c57-012.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c57-013.webp|564]]

## Create the Part

> [!sec]- Read Create the Part
> ![[c57-014.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c57-015.webp|564]]
>
> Snap the first point of the line to the Origin.
>
> ![[c57-016.webp|564]]
>
> Move the cursor to the right until the horizontal constraint pops up. Snap the second point of the line to make the reference line horizontal.
>
> ![[c57-017.webp|564]]
>
> Press Esc key to exit the line command.
>
> ![[c57-018.webp|564]]
>
> Snap the hexagon’s center to the Origin.
>
> ![[c57-019.webp|564]]
>
> Snap the vertex to the end of the horizontal reference line.
>
> ![[c57-020.webp|524]]
>
> ![[c57-021.webp|564]]
>
> Set the distance between flat edges as shown below.
>
> ![[c57-022.webp|387]]
>
> **Click** to exit the sketch mode.
>
> ![[c57-023.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c57-024.webp|564]]
>
> . Select Blind for Direction 1 and enter 0.675 in for the depth.
>
> ![[c57-025.webp|524]]
>
> **Click** from Boss-Extrude PropertyManager to finish the Extrude. Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c57-026.webp|490]]
>
> **Click** to save the part.
>
> ![[c57-027.webp|162]]
>
> ![[c57-028.webp|389]]
>
> ![[c57-029.webp|564]]
>
> Snap the center of the circle to the origin.
>
> ![[c57-030.webp|357]]
>
> **Select** tool and set the diameter of the circle to 1.325 in as shown below.
>
> ![[c57-031.webp|564]]
>
> Click to exit the sketch.
>
> ![[c57-032.webp|564]]
>
> Select Extruded Boss/Base tool in the Features tab from the CommandManager. Select Blind for Direction 1 and enter 0.025 in for the depth. Check Merge Result.
>
> ![[c57-033.webp|564]]
>
> **Click** . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c57-034.webp|355]]
>
> **Click** to save the part.
>
> ![[c57-035.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c57-036.webp|564]]
>
> Draw a vertical reference line from the origin to the midpoint of the top edge of the part.
>
> ![[c57-037.webp|564]]
>
> **Click** .
>
> ![[c57-038.webp|564]]
>
> Draw a profile as shown below. Make sure to snap the slant line to the top edge of the part creating a coincident constraint. Snap the lines to vertical and horizontal constraints as required.
>
> ![[c57-039.webp|564]]
>
> **Select** tool and set the following dimensions to lines.
>
> ![[c57-040.webp|556]]
>
> Click to exit the sketch
>
> ![[c57-041.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c57-042.webp|564]]
>
> Select Revolved Cut tool. The vertical reference line gets automatically selected for Axis of Revolution.
>
> Select Blind for Direction 1. Enter 360° deg for Angle 1.
>
> ![[c57-043.webp|538]]
>
> **Click** .
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c57-044.webp|471]]
>
> **Click** to save the part.
>
> ![[c57-045.webp|160]]
>
> ![[c57-046.webp|376]]
>
> ![[c57-047.webp|564]]
>
> Snap the center of the circle to the origin.
>
> ![[c57-048.webp|356]]
>
> **Select** tool and set the diameter of the circle to 0.800 in as shown below.
>
> ![[c57-049.webp|351]]
>
> **Click** . Click to exit the sketch.
>
> ![[c57-050.webp|564]]
>
> Select Extruded Boss/Base tool and Select Blind for Direction 1 and enter 2.5 in for the depth. Check Merge Result.
>
> ![[c57-051.webp|518]]
>
> **Click** .
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c57-052.webp|483]]
>
> Click to save the part.
>
> THE PART IS NOW COMPLETE.
>
> Chapter Summary In this chapter, you modeled a hexagonal bolt using a combination of sketch-based features and revolvebased material removal. The workflow emphasized the use of reference geometry, constraint-based sketching, and alignment of features relative to the origin.
>
> This example demonstrates how common mechanical fasteners can be created using fundamental CAD tools while maintaining design intent and geometric consistency.

> [!pagefoot]
> [[57 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
