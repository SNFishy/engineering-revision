---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 58
page: "source"
field: "cad"
title: "58 Reinforced Mounting Bracket"
pdf_pages: [210, 252]
tags: ["oc/ch58", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 58"]]})
```

> [!tabs]
> **Source** [[58 Simple Notes|Simple]] [[58 Trainers|Trainers]] [[58 Derivations|Derivs]] [[58 Flashcards|Flashcards]] [[58 Practice Questions|Questions]] [[58 Exam Paper|Paper]] [[58 Definitions|Defs]] [[58 Equations|Eqns]] [[57 Source Notes|◀ 57]] [[59 Source Notes|59 ▶]]

# 58 · Reinforced Mounting Bracket

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 58, "strip": true})
```

> [!hero] Chapter 58 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 210–252 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 58, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 58})
```

> [!toc]- Contents · 6 sections
> [[#Introduction|Introduction]] [[#Learning Objectives CAD Environment|Learning Objectives CAD Environment]] [[#Create a New Part: Anchor Bracket|Create a New Part: Anchor Bracket]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]]

## Introduction

> [!sec]- Read Introduction
> ![[c58-001.webp|619]]

## Learning Objectives CAD Environment

> [!sec]- Read Learning Objectives CAD Environment
> - Configure a new SolidWorks part file using appropriate drafting standards, unit systems, and numerical precision.
>
> - Organize and save part files using consistent naming conventions and folder structures.
>
> Advanced Sketching & Constraint Application
>
> - Create sketch profiles using lines, centerlines, rectangles, and circles.
>
> - Apply geometric relations to control sketch behavior.
>
> - Use Mirror Entities to efficiently generate symmetric sketch geometry about a reference centerline.
>
> - Use Convert Entities and Trim Entities to derive new sketch geometry from existing model features.
>
> Feature-Based Solid Modeling with Intent
>
> - Create solid geometry using Extruded Boss/Base features with appropriate end conditions.
>
> - Maintain alignment using reference geometry.
>
> Parametric Design & Feature Reuse
>
> - Apply Linear Pattern to replicate features.
>
> - Recognize and manage parent–child relationships between patterned features and reference geometry.
>
> Hole Creation Using Engineering Standards
>
> - Create threaded and counterbored holes using the Hole Wizard.
>
> - Select appropriate ANSI inch standards, hole types, sizes, and end conditions for common fasteners.
>
> - Position holes using dimensions and references.
>
> Detailing, Verification & Professional Practice
>
> - Inspect the final model using standard and isometric views to verify geometry and feature placement.

## Create a New Part: Anchor Bracket

> [!sec]- Read Create a New Part: Anchor Bracket
> ![[c58-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c58-003.webp|560]]
>
> Select Advanced mode.
>
> ![[c58-004.webp|534]]
>
> Note that Part is selected under default templates in the dialog box. Click .
>
> ![[c58-005.webp|496]]
>
> Close the sketch window.
>
> ![[c58-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c58-007.webp|563]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c58-008.webp|588]]
>
> ![[c58-009.webp|564]]
>
> ![[c58-010.webp|564]]
>
> ![[c58-011.webp|564]]
>
> By default, MMGS is selected. Change it to IPS. Set decimals to FOUR places for the Basic Units of Length.
>
> ![[c58-012.webp|484]]

## Create the Part

> [!sec]- Read Create the Part
> ![[c58-013.webp|564]]
>
> Select the Sketch tab from the CommandManager.
>
> ![[c58-014.webp|564]]
>
> Pick Vertical and Check Infinite Length. Snap the vertical reference line to the origin.
>
> ![[c58-015.webp|603]]
>
> ![[c58-016.webp|564]]
>
> ![[c58-017.webp|542]]
>
> Hold Ctrl key and select the origin and the Horizontal line as shown below. Add a Coincident relation between them to position the line with the origin.
>
> ![[c58-018.webp|564]]
>
> ![[c58-019.webp|564]]
>
> Set the following dimensions to lines and press Esc key to exit the Smart Dimension tool.
>
> ![[c58-020.webp|564]]
>
> Right-click on any of the edges and click Select Chain. This command selects all the sketch entities connected end-to-end to the picked edge.
>
> Alternatively, hold Ctrl key to select each edge individually.
>
> Click Mirror Entities tool.
>
> ![[c58-021.webp|564]]
>
> Pick the vertical reference line under Mirror about.
>
> ![[c58-022.webp|564]]
>
> ![[c58-023.webp|564]]
>
> Click to exit the sketch mode.
>
> ![[c58-024.webp|635]]
>
> Select Blind for Direction 1 and enter 2.3 in for the depth.
>
> ![[c58-025.webp|649]]
>
> Click from Boss-Extrude PropertyManager to finish the Extrude. Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-026.webp|513]]
>
> Click to save the part.
>
> Click here for more details on Extrude Feature
>
> Create a sketch on the Front face of the part
>
> ![[c58-027.webp|521]]
>
> **Centerline** Tool and draw a vertical line starting from origin to exceeding a little further from the top edge of the part as shown below.
>
> ![[c58-028.webp|594]]
>
> Use Smart Dimension tool and set the extra length as 0.12 in as shown below.
>
> ![[c58-029.webp|598]]
>
> Use the Line Tool to create a profile with five edges as shown below.
>
> ![[c58-030.webp|564]]
>
> Hold Ctrl key and select both the edges as shown below. Add a Perpendicular relation between them.
>
> ![[c58-031.webp|619]]
>
> Hold Ctrl key, select the slant edge and the top endpoint of the reference line as shown below.
>
> Add a Coincident relation between them.
>
> ![[c58-032.webp|618]]
>
> Use Smart Dimension tool and set the following dimensions to the profile.
>
> ![[c58-033.webp|623]]
>
> Click to exit the sketch mode.
>
> ![[c58-034.webp|549]]
>
> ![[c58-035.webp|654]]
>
> from the Features tab on the CommandManager.
>
> Set Up to Surface for Direction 1. Rotate the view to select the back face of the model. Check Merge Result.
>
> ![[c58-036.webp|602]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-037.webp|527]]
>
> Click to save the part.
>
> **Right-click** on the FRONT face of the part and click on sketch from the Mini Toolbar.
>
> ![[c58-038.webp|579]]
>
> ![[c58-039.webp|642]]
>
> ![[c58-040.webp|564]]
>
> ![[c58-041.webp|564]]
>
> Use Smart Dimension tool to define the circle’s diameter and its position relative to the origin.
>
> ![[c58-042.webp|479]]
>
> Hold Ctrl key to preselect the three edges as shown below.
>
> ![[c58-043.webp|564]]
>
> Select Convert Entities from the Sketch tab.
>
> ![[c58-044.webp|540]]
>
> ![[c58-045.webp|564]]
>
> Select Trim to Closest and select the Top region of circle to get the resulting sketch as shown below
>
> ![[c58-046.webp|636]]
>
> Use the Line Tool to draw a horizontal line from the endpoint to the arc as shown below.
>
> ![[c58-047.webp|564]]
>
> Click .
>
> **Close the profile** and Use Trim Entities tool to get the profile as shown below.
>
> ![[c58-048.webp|564]]
>
> Click to exit the sketch.
>
> ![[c58-049.webp|564]]
>
> ![[c58-050.webp|634]]
>
> tool from the Features tab on the CommandManager ribbon.
>
> Select Blind for Direction 1 and set the depth of cut to 0.9in.
>
> ![[c58-051.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-052.webp|466]]
>
> Click to save the part.
>
> **Right-click** on the slant face of the model and click on Sketch from the Mini Toolbar.
>
> ![[c58-053.webp|440]]
>
> ![[c58-054.webp|564]]
>
> Use Smart Dimension tool to set the diameter of the circle and to position it as shown below.
>
> ![[c58-055.webp|577]]
>
> ![[c58-056.webp|564]]
>
> Snap the rectangle’s center to the center of the circle, and the rectangle’s corner to the edge of the part.
>
> ![[c58-057.webp|564]]
>
> Use Smart Dimension tool to set the length of the rectangle to 0.6 in as shown below.
>
> ![[c58-058.webp|564]]
>
> Use Trim Entities tool. Change the trim options to Trim to Closest and trim all the inner line segments and arc segments to get the final sketch as shown below.
>
> ![[c58-059.webp|589]]
>
> Click to exit the sketch.
>
> ![[c58-060.webp|564]]
>
> Select Extruded Cut tool. Select Blind for Direction1 and set the depth of cut to 0.12in.
>
> ![[c58-061.webp|573]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-062.webp|517]]
>
> Click to save the part.
>
> ![[c58-063.webp|567]]
>
> ![[c58-064.webp|564]]
>
> ![[c58-065.webp|495]]
>
> Click to exit the sketch.
>
> ![[c58-066.webp|544]]
>
> Select Extruded Cut tool. Select Blind for Direction1 and set the depth of cut to 0.12in.
>
> ![[c58-067.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-068.webp|564]]
>
> Click to save the part.
>
> Click on Hole Wizard from the Features tab on the CommandManager ribbon.
>
> ![[c58-069.webp|543]]
>
> ![[c58-070.webp|564]]
>
> Under the Hole Type section: Select the Hole to Simple. Set the Standard to ANSI inch. Set the Type to Tap Drills. Under the Hole Specifications: Set the Size to 1/4-20. Under the End conditions: Select Blind. Set the depth to 0.625 in.
>
> Click on Positions tab and select the slant face as shown below.
>
> ![[c58-071.webp|564]]
>
> The view orients perpendicular to the selected face. Place the hole on the face as shown below.
>
> ![[c58-072.webp|550]]
>
> ![[c58-073.webp|564]]
>
> Click here for more details on Hole Wizard feature
>
> ![[c58-074.webp|564]]
>
> ![[c58-075.webp|564]]
>
> Select the edges as indicated below for Direction1 and Direction2. Reverse direction along Direction2. Set the distance to 0.8in in Direction1 and to 1.4in in Direction2. Set 2 instances each in both directions.
>
> ![[c58-076.webp|627]]
>
> ![[c58-077.webp|590]]
>
> Click to save the part.
>
> Click here for more details on Linear pattern
>
> ![[c58-078.webp|564]]
>
> ![[c58-079.webp|564]]
>
> Under the Hole Type section: Select the Hole to Counterbore. Set the Standard to ANSI inch. Set the Type to Hex Bolt. Under the Hole Specifications: Set the Size to 5/16. Check Show custom sizing and: Set the Hole Diameter to 0.3125in. Set the Counter Bore Diameter to 0.5in. Set the Counter Bore Depth to 0.25in. Under the End conditions: Select Up to Next. Click on Positions tab and position the hole on the face as shown below.
>
> ![[c58-080.webp|470]]
>
> ![[c58-081.webp|607]]
>
> Click . Select Linear Pattern from the Features tab.
>
> Select the edge as indicated below for Direction1. Reverse direction along Direction1. Set the distance to 1.3in in Direction1 and set number of instances to 2.
>
> ![[c58-082.webp|564]]
>
> Click . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-083.webp|515]]
>
> Click to save the part.
>
> ![[c58-084.webp|549]]
>
> ![[c58-085.webp|526]]
>
> Under the Hole Type section: Select the Hole to Simple. Set the Standard to ANSI inch. Set the Type to All Drill Sizes. Under the Hole Specifications: Set the Size to 3/8 (0.3750 in). Under the End conditions: Select Blind and set the hole depth to 0.75in.
>
> Click on Positions tab and position the hole on the face as shown below.
>
> ![[c58-086.webp|564]]
>
> Use Smart Dimension tool to set the position of the hole it as shown below.
>
> ![[c58-087.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c58-088.webp|564]]
>
> Click to save the part.
>
> Chapter Summary In this chapter, you modeled a component using parametric sketching and feature-based modeling techniques. The tutorial illustrated how multiple sketches and features can be combined to create functional mechanical components. The exercise also emphasized the importance of design intent, enabling the geometry to be easily modified through parameter changes. The workflow emphasized symmetry, feature reuse, and the application of standardized hole features.
>
> This example demonstrates how complex mechanical components can be constructed efficiently by combining multiple features while maintaining parametric control and design intent.

> [!pagefoot]
> [[58 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
