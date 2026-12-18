---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 63
page: "source"
field: "cad"
title: "63 Reinforced Housing"
pdf_pages: [362, 397]
tags: ["oc/ch63", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 63"]]})
```

> [!tabs]
> **Source** [[63 Simple Notes|Simple]] [[63 Trainers|Trainers]] [[63 Derivations|Derivs]] [[63 Flashcards|Flashcards]] [[63 Practice Questions|Questions]] [[63 Exam Paper|Paper]] [[63 Definitions|Defs]] [[63 Equations|Eqns]] [[62 Source Notes|◀ 62]] [[64 Source Notes|64 ▶]]

# 63 · Reinforced Housing

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 63, "strip": true})
```

> [!hero] Chapter 63 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 362–397 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 63, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 63})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Create a New Part File|Create a New Part File]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c63-001.webp|594]]
>
> Chapter Learning Objectives After completing this chapter, students will be able to:
>
> CAD Environment & Reference Geometry
>
> - Create and configure a new part file using appropriate drafting standards and unit systems.
>
> - Generate reference geometry, including planes and axes for multi-directional modeling.
>
> - Define offset and angled planes using existing geometry.
>
> Shell Feature and Thin-Walled Design
>
> - Apply the Shell feature to convert solid geometry into thin-walled components.
>
> - Specify uniform wall thickness for manufacturable parts.
>
> - Understand practical applications of shelling in product design and manufacturing.
>
> Rib Feature and Structural Reinforcement
>
> - Create ribs using minimal sketch geometry.
>
> - Control rib thickness and direction.
>
> - Use symmetry to distribute structural features.
>
> - Recognize the structural purpose of ribs in mechanical components.
>
> Pattern-Based Feature Replication
>
> - Create holes using Extruded Cut.
>
> - Apply Circular Pattern to replicate features.
>
> - Select appropriate pattern directions and instance counts.
>
> - Distinguish between patterning bodies and patterning features.
>
> Parametric Control & Model Organization
>
> - Modify shell thickness, rib dimensions, and pattern parameters to observe predictable updates.
>
> - Maintain a clean and structured feature tree.

## Create a New Part File

> [!sec]- Read Create a New Part File
> ![[c63-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c63-003.webp|564]]
>
> Select Advanced mode.
>
> ![[c63-004.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c63-005.webp|515]]
>
> ![[c63-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c63-007.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c63-008.webp|564]]
>
> ![[c63-009.webp|564]]
>
> ![[c63-010.webp|564]]
>
> ![[c63-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c63-012.webp|564]]

## Create the Part

> [!sec]- Read Create the Part
> ![[c63-013.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c63-014.webp|564]]
>
> Draw a circle with its center snapped to the origin.
>
> ![[c63-015.webp|433]]
>
> ![[c63-016.webp|564]]
>
> Set the diameter of the circle to 3 in as shown below.
>
> ![[c63-017.webp|500]]
>
> **Click** to exit the sketch.
>
> Select Features tab from the CommandManager.
>
> ![[c63-018.webp|564]]
>
> Select Blind for Direction 1 and enter 6 in for the depth. Pick the previous Sketch from the Feature Manager Tree.
>
> ![[c63-019.webp|582]]
>
> **Click** from Boss-Extrude PropertyManager to finish the Extrude.
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-020.webp|334]]
>
> **Click** to save the part.
>
> Click Reference Geometry from the Features tab and pick Plane from the dropdown menu.
>
> ![[c63-021.webp|549]]
>
> Expand the Feature Tree and select the Top Plane as First Reference.
>
> Set the offset distance to 2 in.
>
> ![[c63-022.webp|564]]
>
> Click Reference Geometry from the Features tab again and pick Axis from the dropdown menu.
>
> ![[c63-023.webp|564]]
>
> Expand the Feature Tree and select the Top Plane and Right Plane under Selections.
>
> ![[c63-024.webp|508]]
>
> Click Reference Geometry from the Features tab and again pick Plane from the dropdown menu.
>
> ![[c63-025.webp|564]]
>
> Expand the Feature Tree and select Plane1 as First Reference. Change the Reference type to Angle and Set it to 45°. Select Axis1 as Second Reference.
>
> ![[c63-026.webp|532]]
>
> ![[c63-027.webp|182]]
>
> ![[c63-028.webp|234]]
>
> ![[c63-029.webp|564]]
>
> Draw a vertical reference line from the Origin to Axis1.
>
> ![[c63-030.webp|457]]
>
> ![[c63-031.webp|564]]
>
> Snap the center of the circle to the intersection point of centerline and Axis1.
>
> ![[c63-032.webp|518]]
>
> **Select** tool and set the diameter of the circle as 1.5 in.
>
> ![[c63-033.webp|473]]
>
> **Click** to exit the sketch.
>
> ![[c63-034.webp|564]]
>
> ![[c63-035.webp|564]]
>
> Select Extruded Boss/Base tool in the Features tab from the CommandManager. Select Blind for Direction 1 and enter 1.5 in for the depth. Check Merge Result.
>
> ![[c63-036.webp|494]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-037.webp|348]]
>
> **Click** to save the part.
>
> Click Shell from the Features tab.
>
> ![[c63-038.webp|535]]
>
> Select the three faces as shown below by rotating the model. Set the shell thickness to 0.125in.
>
> ![[c63-039.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-040.webp|392]]
>
> **Click** to save the part.
>
> Rotate the model and right-click on the bottom face of and select Sketch from the mini toolbar.
>
> ![[c63-041.webp|534]]
>
> ![[c63-042.webp|564]]
>
> Snap the center of the circle to the origin.
>
> ![[c63-043.webp|471]]
>
> **Select** tool and set the diameter of the circle as 5 in.
>
> ![[c63-044.webp|564]]
>
> Select Convert Entities and Select the inner edge of the model as shown below.
>
> ![[c63-045.webp|576]]
>
> Click .
>
> **Click** to exit the sketch.
>
> ![[c63-046.webp|547]]
>
> Click Extruded Boss/Base tool in the Features tab from the CommandManager ribbon. Select Blind for Direction 1 and enter 0.25 in for the depth. Check Merge Result.
>
> ![[c63-047.webp|550]]
>
> **Click** . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-048.webp|437]]
>
> **Click** to save the part.
>
> ![[c63-049.webp|564]]
>
> ![[c63-050.webp|564]]
>
> ![[c63-051.webp|564]]
>
> Snap the end points of the line to the edges as shown below.
>
> ![[c63-052.webp|545]]
>
> **Select** tool and set the dimensions of the line as shown below.
>
> ![[c63-053.webp|564]]
>
> **Click** to exit the sketch.
>
> Set the Rib setting to both sides and set the thickness value to 1in. Flip the arrow to face the body.
>
> ![[c63-054.webp|619]]
>
> ![[c63-055.webp|564]]
>
> Then pick Mirror icon from the Features tab.
>
> ![[c63-056.webp|564]]
>
> Select Right Plane as the Mirror Face/Plane.
>
> ![[c63-057.webp|610]]
>
> **Click** .
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-058.webp|477]]
>
> **Click** to save the part.
>
> ![[c63-059.webp|553]]
>
> ![[c63-060.webp|564]]
>
> Draw a circle on the base as shown below.
>
> ![[c63-061.webp|476]]
>
> **Select** tool and set the diameter of the circle to 0.5 in and position it as shown below.
>
> ![[c63-062.webp|477]]
>
> **Click** to exit the sketch.
>
> ![[c63-063.webp|564]]
>
> ![[c63-064.webp|564]]
>
> Select Extruded Cut tool from the Features tab on the CommandManager ribbon.
>
> Select Up To Next for Direction 1.
>
> ![[c63-065.webp|479]]
>
> **Click** . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-066.webp|289]]
>
> **Click** to save the part.
>
> ![[c63-067.webp|564]]
>
> ![[c63-068.webp|564]]
>
> Select any circular edge of the base under Direction1. Set the angle to 360° and number of instances to 4. Select the inner face of the hole under Features.
>
> ![[c63-069.webp|636]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c63-070.webp|452]]
>
> **Click** to save the part.
>
> THE PART IS NOW COMPLETE.
>
> Chapter Summary This chapter demonstrated the use of the Shell feature to create thin-walled components from solid geometry. Shelling removes interior material while maintaining a specified wall thickness, making it particularly useful for designing enclosures, containers, and lightweight structures. Understanding this feature is important for designing components that must balance structural strength with material efficiency.

> [!pagefoot]
> [[63 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
