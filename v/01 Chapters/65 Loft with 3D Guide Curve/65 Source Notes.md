---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 65
page: "source"
field: "cad"
title: "65 Loft with 3D Guide Curve"
pdf_pages: [423, 460]
tags: ["oc/ch65", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 65"]]})
```

> [!tabs]
> **Source** [[65 Simple Notes|Simple]] [[65 Trainers|Trainers]] [[65 Derivations|Derivs]] [[65 Flashcards|Flashcards]] [[65 Practice Questions|Questions]] [[65 Exam Paper|Paper]] [[65 Definitions|Defs]] [[65 Equations|Eqns]] [[64 Source Notes|◀ 64]] [[66 Source Notes|66 ▶]]

# 65 · Loft with 3D Guide Curve

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 65, "strip": true})
```

> [!hero] Chapter 65 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 423–460 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 65, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 65})
```

> [!toc]- Contents · 7 sections
> [[#Introduction|Introduction]] [[#Lofted Solid with 3D Guide Curve|Lofted Solid with 3D Guide Curve]] [[#Create a New Part: Loft Example|Create a New Part: Loft Example]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]] [[#Create the Part|Create the Part]] [[#Conclusion|Conclusion]]

## Introduction

> [!sec]- Read Introduction
> ![[c65-001.webp|585]]

## Lofted Solid with 3D Guide Curve

> [!sec]- Read Lofted Solid with 3D Guide Curve
> Chapter Learning Objectives After completing this chapter, students will be able to:
>
> 3D Sketch Fundamentals
>
> - Create a 3D sketch using multiple reference planes.
>
> - Construct multi-directional guide curves.
>
> - Apply dimensions to fully define a 3D sketch.
>
> - Apply Sketch Fillet in a 3D sketch
>
> - Create planes using a point and edge reference.
>
> - Generate multiple offset planes along a 3D path.
>
> - Use reference planes for profile sketches.
>
> - Hide reference geometry to maintain modeling clarity.
>
> - Create rectangle, circle, and ellipse profiles on separate planes.
>
> - Avoid unintended sketch constraints.
>
> - Dimension profiles parametrically.
>
> - Apply Pierce relations between profiles and guide curves.
>
> - Understand how Pierce controls profile alignment.
>
> - Ensure consistent geometry transitions.
>
> - Create a Lofted Boss/Base using multiple profiles.
>
> - Use a centerline as a loft control parameter.
>
> - Adjust loft connectors for smooth transitions.
>
> - Apply the Shell feature to hollow a lofted solid.
>
> - Understand how shelling affects complex geometry.
>
> - Recognize applications of loft features in industrial design.
>
> - Understand how profile variation influences shape evolution.

## Create a New Part: Loft Example

> [!sec]- Read Create a New Part: Loft Example
> ![[c65-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c65-003.webp|567]]
>
> Select Advanced mode.
>
> ![[c65-004.webp|564]]
>
> Note that Part is selected under default templates in the dialog box. Click .
>
> ![[c65-005.webp|521]]
>
> Close the sketch window.
>
> ![[c65-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c65-007.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c65-008.webp|594]]
>
> .
>
> ![[c65-009.webp|564]]
>
> ![[c65-010.webp|564]]
>
> ![[c65-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c65-012.webp|544]]

## Create the Part

> [!sec]- Read Create the Part
> Click on the Sketch tab on the Command Manager ribbon.
>
> ![[c65-013.webp|550]]
>
> ![[c65-014.webp|184]]
>
> ![[c65-015.webp|350]]
>
> **Sketch** from the mini toolbar. 3D Sketch can be used to create 3 dimensional profiles.
>
> ![[c65-016.webp|564]]
>
> In a 3D sketch, the cursor shows letters (XY/YZ/ZX) to indicate on which plane the sketch entity is being created. Use Tab key to cycle between the sketching planes at any instance.
>
> ![[c65-017.webp|498]]
>
> Note that the respective axes are highlighted at the origin.
>
> By default, XY is the sketching plane. Snap the first point to the origin as shown below.
>
> ![[c65-018.webp|588]]
>
> Note that the cursor indicates XY as the sketching plane.
>
> Move the cursor to align and snap the second point on the X-axis as shown below.
>
> ![[c65-019.webp|594]]
>
> Move the cursor to align and snap the next point to the Y axis as shown below.
>
> ![[c65-020.webp|598]]
>
> Press the Tab key to change the sketching plane to YZ. Move the cursor to align and snap the next point to along Z axis as shown below.
>
> ![[c65-021.webp|596]]
>
> Note that the cursor indicates YZ as the sketching plane.
>
> Next move the cursor down to align and snap the next point to the Y axis as shown below.
>
> ![[c65-022.webp|591]]
>
> Press the Tab key to change the sketching plane to ZX. Move the cursor to align and snap the next point to the X axis as shown below.
>
> ![[c65-023.webp|620]]
>
> Note that the cursor indicates ZX as the sketching plane.
>
> Press Esc key to exit the line tool.
>
> ![[c65-024.webp|585]]
>
> This completes the basic Sweep Path. Fillets are to be added to the sketch to complete it.
>
> ![[c65-025.webp|564]]
>
> Select the four corners as indicated below. Set the Fillet radius to 1in.
>
> ![[c65-026.webp|639]]
>
> ![[c65-027.webp|545]]
>
> Click to exit the sketch mode.
>
> Click Reference Geometry from the Features tab and pick Plane from the dropdown menu.
>
> ![[c65-028.webp|597]]
>
> Select the endpoint and edge of the 3DSketch1 shown below as the First and Second References.
>
> ![[c65-029.webp|604]]
>
> ![[c65-030.webp|564]]
>
> ![[c65-031.webp|564]]
>
> Make sure not to snap the edges of the rectangle or its center to any constraint with respect to origin.
>
> ![[c65-032.webp|414]]
>
> ![[c65-033.webp|564]]
>
> ![[c65-034.webp|564]]
>
> Rotate to view the 3DSketch1 curve clearly. Hold Ctrl to select the centerpoint of the rectangle and the
>
> **edge** of the 3DSketch1. Add a Pierce relation between them.
>
> ![[c65-035.webp|584]]
>
> ![[c65-036.webp|429]]
>
> Click to exit the sketch mode.
>
> Create another reference plane using the Plane from Reference Geometry from the Features tab.
>
> Select the point and edge of the 3DSketch1 shown below as the First and Second References.
>
> ![[c65-037.webp|564]]
>
> ![[c65-038.webp|557]]
>
> ![[c65-039.webp|564]]
>
> Draw a circle as shown below. Make sure not to snap the circle or its center to any constraint with respect to the origin.
>
> ![[c65-040.webp|468]]
>
> ![[c65-041.webp|564]]
>
> Enable Midpoint Line and draw the lines from center to divide the circle into four equal parts as shown.
>
> ![[c65-042.webp|430]]
>
> Hold Ctrl key to select both the centerlines and add a Perpendicular relation between them.
>
> ![[c65-043.webp|564]]
>
> Draw a reference line from the center and snap it horizontally to the circle.
>
> ![[c65-044.webp|564]]
>
> Use Smart Dimension tool and set the dimensions as shown below.
>
> ![[c65-045.webp|555]]
>
> Rotate to view the 3DSketch1 curve clearly. Hold Ctrl to select the centerpoint of the circle and the edge of the 3DSketch1. Add a Pierce relation between them.
>
> ![[c65-046.webp|611]]
>
> ![[c65-047.webp|488]]
>
> Click to exit the sketch.
>
> Create another reference plane using the Plane from Reference Geometry from the Features tab. Select the point and edge of the 3DSketch1 shown below as the First and Second References.
>
> ![[c65-048.webp|511]]
>
> ![[c65-049.webp|564]]
>
> ![[c65-050.webp|564]]
>
> Draw an ellipse as shown below. Make sure not to snap the center of the ellipse to the origin.
>
> ![[c65-051.webp|440]]
>
> Use the Centerline Tool and enable midpoint line to draw the reference lines from the center of the ellipse to divide it into four parts as shown below.
>
> ![[c65-052.webp|564]]
>
> Draw a reference line from the center and snap it horizontally to the ellipse as shown below.
>
> ![[c65-053.webp|564]]
>
> Use Smart Dimension tool and set the dimensions of the ellipse as shown below.
>
> ![[c65-054.webp|599]]
>
> Hold Ctrl key to select both the centerlines and add a Perpendicular relation between them.
>
> ![[c65-055.webp|634]]
>
> Rotate to view the 3DSketch1 curve clearly. Hold Ctrl to select the centerpoint of the ellipse and the edge of the 3DSketch1. Add a Pierce relation between them.
>
> ![[c65-056.webp|564]]
>
> ![[c65-057.webp|564]]
>
> Click to exit the sketch.
>
> Create another reference plane using the Plane from Reference Geometry from the Features tab. Select the point and edge of the 3DSketch1 shown below as the First and Second References.
>
> ![[c65-058.webp|564]]
>
> ![[c65-059.webp|564]]
>
> Use Center Rectangle tool to draw a rectangle as shown below. Make sure not to snap the edges of the rectangle or its center to any constraint with respect to origin.
>
> ![[c65-060.webp|492]]
>
> Use the Circle Tool to draw a circle as shown below. Snap the center of the circle to the center of the rectangle and then its edge to any of the four corners of the rectangle.
>
> ![[c65-061.webp|564]]
>
> ![[c65-062.webp|564]]
>
> Change the trim options to Trim to Closest and trim the line segments and arc segments to get the final sketch as shown below.
>
> ![[c65-063.webp|417]]
>
> Use Smart Dimension tool and set the dimensions as shown below.
>
> ![[c65-064.webp|434]]
>
> Rotate to view the 3DSketch1 curve clearly. Hold Ctrl to select the Centerpoint of the profile and the
>
> **edge** of the 3DSketch1. Add a Pierce relation between them.
>
> ![[c65-065.webp|564]]
>
> ![[c65-066.webp|450]]
>
> Click to exit the sketch.
>
> ![[c65-067.webp|564]]
>
> ![[c65-068.webp|564]]
>
> **What Is a Loft?** A loft creates a solid by smoothly transitioning between multiple cross-sectional profiles. Unlike extrude or revolve features, lofted geometry can vary in size and shape as it follows a curved path in three dimensions.
>
> Lofting is commonly used to model turbine blades, duct transitions, automotive body components, and consumer product housings. The quality of a loft depends on profile alignment, guide curve control, and smooth transitions between sections.
>
> In this chapter, the centerline acts as a guide curve, controlling how the shape evolves along the path.
>
> ![[c65-069.webp|576]]
>
> Select the 3DSketch1 as the Centerline Parameters. Move the Green dots (curve handles) on each profile to get a valid preview of the resulting geometry. To see the connectors, right-click and choose Show All Connectors for the options
>
> Click here for more details on loft command
>
> ![[c65-070.webp|568]]
>
> Align the dots to match the divisions on each sketch profile to get precise geometry.
>
> ![[c65-071.webp|363]]
>
> ![[c65-072.webp|518]]
>
> Click to save the part.
>
> ![[c65-073.webp|564]]
>
> Rotate the model and select the end faces as shown below. Set the shell thickness to 0.1in.
>
> ![[c65-074.webp|564]]
>
> Click here for more details on Shell command
>
> ![[c65-075.webp|502]]
>
> Click to save the part.

## Conclusion

> [!sec]- Read Conclusion
> In this chapter, you created a multi-section loft controlled by a 3D guide curve. By combining guide curve filleting, multiple profile sketches, Pierce relations, and connector alignment, a smooth parametric solid was generated. The application of the Shell feature further transformed the geometry into a lightweight hollow component. Loft modeling extends CAD beyond simple prismatic shapes and introduces controlled freeform geometry. Loft modeling is widely used in applications such as aerodynamic components, automotive components, advanced mechanical parts, and product design.

> [!pagefoot]
> [[65 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
