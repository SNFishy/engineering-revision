---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 64
page: "source"
field: "cad"
title: "64 Helical Compression Spring"
pdf_pages: [398, 422]
tags: ["oc/ch64", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 64"]]})
```

> [!tabs]
> **Source** [[64 Simple Notes|Simple]] [[64 Trainers|Trainers]] [[64 Derivations|Derivs]] [[64 Flashcards|Flashcards]] [[64 Practice Questions|Questions]] [[64 Exam Paper|Paper]] [[64 Definitions|Defs]] [[64 Equations|Eqns]] [[63 Source Notes|◀ 63]] [[65 Source Notes|65 ▶]]

# 64 · Helical Compression Spring

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 64, "strip": true})
```

> [!hero] Chapter 64 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 398–422 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 64, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 64})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]] [[#Chapter Summary|Chapter Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c64-001.webp|592]]
>
> Chapter Learning Outcomes After completing this chapter, students will be able to:
>
> Helix and Curve-Based Geometry
>
> - Create helical curves using the Helix/Spiral feature.
>
> - Define helix geometry using height and pitch parameters.
>
> - Configure variable pitch values to control coil spacing.
>
> - Control helix direction and start angle.
>
> Sketch Relations for 3D Path-Based Modeling
>
> - Create sweep profiles on appropriate reference planes.
>
> - Apply the Pierce relation to connect a sketch profile to a 3D curve.
>
> Sweep Feature Creation
>
> - Generate solid geometry using Swept Boss/Base.
>
> - Select a curve as a sweep path.
>
> - Understand sweep options such as Follow Path and Minimum Twist.
>
> Reference Geometry and Axis Control
>
> - Create reference axes from intersecting planes.
>
> - Use axes as references for revolved features.
>
> Revolved End Features
>
> - Create partial revolved features (e.g., 225°) to form spring ends.
>
> - Control revolve direction and angle for precise end geometry.
>
> Parametric Control and Design Modification
>
> - Modify helix pitch, height, and diameter to observe parametric updates.
>
> - Adjust sweep profile diameter to change spring wire thickness.
>
> - Maintain stable geometry when modifying variable pitch parameters.
>
> Engineering Context
>
> - Relate the modeled geometry to a real compression spring.
>
> - Identify key design parameters such as coil diameter, pitch, and wire diameter.
>
> - Understand how CAD parameters correspond to mechanical spring characteristics.
>
> In this chapter, we will model a helical compression spring using curve-driven and sweepbased features. Unlike previous parts that relied primarily on extrusions and revolved geometry, this component requires three-dimensional path control and parametric curve definition.
>
> The spring geometry will be constructed using a helix to define the coil path, a sweep to generate the wire profile, and revolved features to create the end turns. Throughout the process, attention will be given to maintaining parametric relationships so that the spring can be easily modified.
>
> **Design insight** : In mechanical design, spring performance depends on wire diameter, coil diameter, number of active coils, and material properties. While this chapter focuses on geometry, these parameters directly influence stiffness and load capacity.
>
> ![[c64-002.webp|371]]
>
> ![[c64-003.webp|240]]
>
> ![[c64-004.webp|334]]
>
> Create a New Part File
>
> ![[c64-005.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c64-006.webp|564]]
>
> Select Advanced mode.
>
> ![[c64-007.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c64-008.webp|515]]
>
> ![[c64-009.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c64-010.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c64-011.webp|564]]
>
> ![[c64-012.webp|564]]
>
> ![[c64-013.webp|564]]
>
> ![[c64-014.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c64-015.webp|564]]

## Create the Part

> [!sec]- Read Create the Part
> ![[c64-016.webp|564]]
>
> ![[c64-017.webp|564]]
>
> Snap the center of the circle to the origin as shown below.
>
> ![[c64-018.webp|491]]
>
> ![[c64-019.webp|564]]
>
> ![[c64-020.webp|564]]
>
> **Click** to exit the sketch mode.
>
> ![[c64-021.webp|564]]
>
> ![[c64-022.webp|117]]
>
> ![[c64-023.webp|465]]
>
> Set defined by to Height and Pitch. Set the parameters to Variable pitch. Enter the values in the table as shown below.
>
> Set the Start Angle to 90°. Select Counterclockwise.
>
> ![[c64-024.webp|627]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c64-025.webp|479]]
>
> **Click** to save the part.
>
> ![[c64-026.webp|564]]
>
> Use the Circle Tool from the Sketch tab and draw a circle as shown below.
>
> **NOTE** : Make sure not to snap the circle or its center to any constraint with respect to the origin.
>
> ![[c64-027.webp|564]]
>
> Hold Ctrl to select the centerpoint of the circle and the Helix. Add Pierce relation between them.
>
> ![[c64-028.webp|583]]
>
> Use Smart Dimension tool and set the diameter of the circle to 0.75 in as shown below.
>
> ![[c64-029.webp|553]]
>
> **Click** to exit the sketch.
>
> ![[c64-030.webp|564]]
>
> ![[c64-031.webp|631]]
>
> Select the Helix curve as the Sweep Path. Keep the options at default Follow Path and Minimum Twist.
>
> ![[c64-032.webp|580]]
>
> ![[c64-033.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c64-034.webp|380]]
>
> **Click** to save the part.
>
> Click Reference Geometry from the Features tab again and pick Axis from the dropdown menu.
>
> ![[c64-035.webp|607]]
>
> Expand the Feature Tree and select the Front Plane and Right Plane under Selections.
>
> ![[c64-036.webp|517]]
>
> Rotate and Zoom in to the bottom of the sweep. Right-click on the circular face and click on Sketch .
>
> ![[c64-037.webp|585]]
>
> Select Convert Entities from the Sketch tab.s
>
> ![[c64-038.webp|551]]
>
> Select the circular face as shown below.
>
> ![[c64-039.webp|596]]
>
> **Click** to exit the sketch.
>
> ![[c64-040.webp|505]]
>
> ![[c64-041.webp|609]]
>
> tool from the Features tab on the CommandManager. Select the Axis1 for Axis of Revolution. Select Blind for Direction 1. Enter 225° for Angle 1. Enable Merge Result.
>
> ![[c64-042.webp|615]]
>
> **Click** . Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c64-043.webp|322]]
>
> **Click** to save the part.
>
> Repeat the process for the top end of the Spring.
>
> Rotate and Zoom in to the top of the sweep. Right-click on the circular face and click on Sketch icon.
>
> ![[c64-044.webp|564]]
>
> Use Convert Entities from the Sketch tab and select the circular face to create a profile as shown below.
>
> ![[c64-045.webp|564]]
>
> **Click** to exit the sketch.
>
> ![[c64-046.webp|564]]
>
> Use Revolve Boss/Base tool . Select the Axis1 for Axis of Revolution. Select Blind for Direction 1. Enter 225° for Angle 1. Use Reverse
>
> **Direction** if needed. Enable Merge Result.
>
> ![[c64-047.webp|595]]
>
> ![[c64-048.webp|564]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c64-049.webp|549]]
>
> **Click** to save the part.
>
> THE PART IS NOW COMPLETE.

## Chapter Summary

> [!sec]- Read Chapter Summary
> In this chapter, you modeled a helical compression spring using a combination of curve-based geometry, sweep features, and revolved end features. The workflow demonstrated how 3D paths can define complex geometry that cannot be created using simple extrusions or revolutions.
>
> These techniques are widely used for springs, threads, and other spiral components.

> [!pagefoot]
> [[64 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
