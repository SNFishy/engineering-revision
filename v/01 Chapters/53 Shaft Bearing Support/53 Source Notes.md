---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 53
page: "source"
field: "cad"
title: "53 Shaft Bearing Support"
pdf_pages: [92, 122]
tags: ["oc/ch53", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 53"]]})
```

> [!tabs]
> **Source** [[53 Simple Notes|Simple]] [[53 Trainers|Trainers]] [[53 Derivations|Derivs]] [[53 Flashcards|Flashcards]] [[53 Practice Questions|Questions]] [[53 Exam Paper|Paper]] [[53 Definitions|Defs]] [[53 Equations|Eqns]] [[52 Source Notes|◀ 52]] [[54 Source Notes|54 ▶]]

# 53 · Shaft Bearing Support

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 53, "strip": true})
```

> [!hero] Chapter 53 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 92–122 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 53, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 53})
```

> [!toc]- Contents · 6 sections
> [[#Introduction|Introduction]] [[#Chapter Learning Objectives|Chapter Learning Objectives]] [[#Create a New Part|Create a New Part]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c53-001.webp|586]]

## Chapter Learning Objectives

> [!sec]- Read Chapter Learning Objectives
> CAD Environment & File Management
>
> - Navigate the SolidWorks interface.
>
> - Configure part documents using appropriate drafting standards, unit systems, and numerical precision.
>
> - Apply consistent file naming and folder organization practices.
>
> Sketching & Constraint-Based Modeling
>
> - Create fully defined 2D sketches using standard sketch tools.
>
> - Apply geometric relations and dimensional constraints to control sketch behavior and ensure design intent.
>
> - Use reference geometry (origins, midpoints, centerlines, existing edges) to build robust and symmetric sketches.
>
> Feature-Based Solid Modeling
>
> - Generate 3D geometry using feature-based modeling tools such as Extruded Boss/Base, Extruded Cut, and Fillet.
>
> - Select appropriate feature end conditions (e.g., Blind, Through All, Midplane) based on part geometry and design intent.
>
> Parametric Design & Design Intent
>
> - Modify dimensions and observe predictable geometry updates.
>
> - Build models that respond correctly to design changes.
>
> Detailing, Refinement & Model Quality
>
> - Apply fillets and chamfers appropriately.
>
> - Evaluate model quality by checking for fully defined sketches and logical feature sequencing.
>
> Visualization, Verification & Professional Practice
>
> - Inspect models using standard and isometric views.
>
> - Verify geometry before completion.

## Create a New Part

> [!sec]- Read Create a New Part
> ![[c53-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c53-003.webp|564]]
>
> Select Advanced mode.
>
> ![[c53-004.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> Click .
>
> Click Cancel Sketch button.
>
> ![[c53-005.webp|533]]
>
> ![[c53-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c53-007.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c53-008.webp|564]]
>
> **Options** icon.
>
> ![[c53-009.webp|564]]
>
> ![[c53-010.webp|564]]
>
> ![[c53-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c53-012.webp|564]]
>
> Click .

## Create the Part

> [!sec]- Read Create the Part
> ![[c53-013.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c53-014.webp|564]]
>
> Draw a rectangle with its center at the origin.
>
> ![[c53-015.webp|566]]
>
> ![[c53-016.webp|564]]
>
> Click to exit the sketch mode.
>
> ![[c53-017.webp|564]]
>
> Select Features tab from the CommandManager.
>
> ![[c53-018.webp|564]]
>
> .
>
> Select Blind for Direction 1 and enter 0.5 in for the depth. Pick the previous Sketch from the Feature Manager Tree.
>
> ![[c53-019.webp|564]]
>
> Click from Boss-Extrude PropertyManager to finish the Extrude.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-020.webp|398]]
>
> Click to save the part.
>
> Click here for more details on Extrude Feature
>
> Pick tool on the Features tab in the CommandManager ribbon.
>
> ![[c53-021.webp|563]]
>
> Set the Fillet type to Symmetric and set the radius to 0.8 in.
>
> Pick Both Top Edges as shown below.
>
> ![[c53-022.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-023.webp|311]]
>
> Click to save the part.
>
> ![[c53-024.webp|564]]
>
> ![[c53-025.webp|564]]
>
> Draw a rectangle with the following dimensions.
>
> ![[c53-026.webp|564]]
>
> Click to exit the sketch.
>
> ![[c53-027.webp|564]]
>
> Select Extruded Boss/Base tool in the Features tab from the CommandManager.
>
> Select Blind for Direction 1 and enter 1.75 in for the depth. Check Merge Result.
>
> ![[c53-028.webp|564]]
>
> Click from Boss-Extrude PropertyManager to finish the Extrude.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-029.webp|366]]
>
> Click to save the part.
>
> Right-click on the front face of the top block and click on Sketch from the Mini Toolbar.
>
> ![[c53-030.webp|564]]
>
> ![[c53-031.webp|564]]
>
> Snap the center of the first circle to the midpoint of the top edge.
>
> ![[c53-032.webp|564]]
>
> Select tool and set the diameter of the circle as 2.0 in.
>
> ![[c53-033.webp|524]]
>
> Click to exit the sketch.
>
> ![[c53-034.webp|564]]
>
> ![[c53-035.webp|564]]
>
> Select Through All for Direction 1.
>
> ![[c53-036.webp|528]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-037.webp|472]]
>
> Click to save the part.
>
> Right-click on the front face of the first block as shown below and click on Sketch from the Mini Toolbar.
>
> ![[c53-038.webp|435]]
>
> ![[c53-039.webp|564]]
>
> Draw a vertical reference line from the origin to the bottom edge of the part.
>
> ![[c53-040.webp|505]]
>
> ![[c53-041.webp|564]]
>
> Use tool and set the dimensions as shown below.
>
> ![[c53-042.webp|444]]
>
> ![[c53-043.webp|564]]
>
> ![[c53-044.webp|498]]
>
> Pick the vertical reference line as the Mirror about axis.
>
> ![[c53-045.webp|564]]
>
> ![[c53-046.webp|478]]
>
> Click on as indicated above to exit the sketch.
>
> ![[c53-047.webp|564]]
>
> Select and set Blind for Direction 1 and enter 2.2 in for the depth. Check Merge Result.
>
> ![[c53-048.webp|564]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-049.webp|348]]
>
> Click to save the part.
>
> Right-click on the front face of the first block as shown below and click on Sketch from the Mini Toolbar.
>
> ![[c53-050.webp|493]]
>
> Click anywhere on the screen to unselect any prior selections. Select Convert Entities and select the bottom rectangular face of the model as shown below.
>
> ![[c53-051.webp|564]]
>
> ![[c53-052.webp|546]]
>
> Click to exit the sketch.
>
> ![[c53-053.webp|564]]
>
> ![[c53-054.webp|564]]
>
> Select Extruded Cut tool from the Features tab on the CommandManager ribbon.
>
> Click on Reverse direction to flip the direction of the extruded cut.
>
> Select Through All for Direction 1.
>
> ![[c53-055.webp|540]]
>
> Click to save the part.
>
> ![[c53-056.webp|564]]
>
> ![[c53-057.webp|564]]
>
> ![[c53-058.webp|564]]
>
> Hold Ctrl key and select both smaller circles. Set their radii equal by adding Equal relation to them.
>
> ![[c53-059.webp|614]]
>
> Click . This makes the dimensions of one circle dependent on the other circle’s dimensions.
>
> Use Smart Dimension tool and set the dimensions as shown below.
>
> ![[c53-060.webp|564]]
>
> Click to exit the sketch
>
> ![[c53-061.webp|564]]
>
> Click on Reverse direction to flip the direction of the extruded cut.
>
> Select Through All-both for Direction 1.
>
> ![[c53-062.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-063.webp|382]]
>
> Click to save the part.
>
> Select the Fillet tool on the Features tab on the CommandManager ribbon.
>
> Select the 11 edges as shown below. Enter 0.125 in for the fillet radius.
>
> ![[c53-064.webp|564]]
>
> Click .
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c53-065.webp|448]]
>
> Click to save the final part.
>
> Chapter Summary In this chapter, you modeled a bearing support using a structured sequence of sketching and feature-based operations. The workflow emphasized constraint-based sketching, proper feature selection, and maintaining design intent throughout the modeling process.
>
> Bearing supports are widely used in mechanical systems to stabilize rotating shafts. This example demonstrates how fundamental CAD tools can be applied to create functional and manufacturable components.

> [!pagefoot]
> [[53 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
