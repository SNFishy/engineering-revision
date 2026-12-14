---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 73
page: "source"
field: "cad"
title: "73 Assembly Drawing and BOM"
pdf_pages: [758, 785]
tags: ["oc/ch73", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 73"]]})
```

> [!tabs]
> **Source** [[73 Simple Notes|Simple]] [[73 Trainers|Trainers]] [[73 Derivations|Derivs]] [[73 Flashcards|Flashcards]] [[73 Practice Questions|Questions]] [[73 Exam Paper|Paper]] [[73 Definitions|Defs]] [[73 Equations|Eqns]] [[72 Source Notes|◀ 72]] [[74 Source Notes|74 ▶]]

# 73 · Assembly Drawing and BOM

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 73, "strip": true})
```

> [!hero] Chapter 73 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 758–785 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 73, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 73})
```

## Contents
[[#Introduction|Introduction]] · [[#Assembly Drawing and Bill of Materials|Assembly Drawing and Bill of Materials]] · [[#Assembly Preparation|Assembly Preparation]] · [[#Drawing Creation from an Assembly|Drawing Creation from an Assembly]] · [[#Balloon Annotation|Balloon Annotation]] · [[#Bill of Materials (BOM)|Bill of Materials (BOM)]] · [[#Sheet Formatting|Sheet Formatting]] · [[#Export and File Management|Export and File Management]] · [[#Engineering Context|Engineering Context]] · [[#Prepare the Assembly for Drawing Start SolidWorks.|Prepare the Assembly for Drawing Start…]] · [[#Create a New Drawing|Create a New Drawing]] · [[#Add Bill of Materials|Add Bill of Materials]] · [[#Modify the Text Size of Dwg No. Roller Assembly|Modify the Text Size of Dwg No. Roller…]] · [[#Export as a PDF file|Export as a PDF file]]

## Introduction

> [!sec]- Read Introduction
> ![[c73-001.webp|649]]

## Assembly Drawing and Bill of Materials

> [!sec]- Read Assembly Drawing and Bill of Materials
> Chapter Learning Objectives After completing this chapter, students will be able to:

## Assembly Preparation

> [!sec]- Read Assembly Preparation
> ● Open and verify assembly files before creating drawings. ● Defining material properties at the part level. ● Link custom properties (such as Material) for use in documentation.

## Drawing Creation from an Assembly

> [!sec]- Read Drawing Creation from an Assembly
> ● Create a new drawing using a predefined sheet template. ● Insert model views. ● Select appropriate orientation. ● Apply correct display styles and sheet scale.

## Balloon Annotation

> [!sec]- Read Balloon Annotation
> ● Use Auto Balloon to label assembly components. ● Interpret item numbers and quantities in balloon text. ● Position balloons correctly. ● Understand the relationship between balloons and the Bill of Materials.

## Bill of Materials (BOM)

> [!sec]- Read Bill of Materials (BOM)
> ● Insert a Bill of Materials table into a drawing. ● Modify BOM columns using custom properties. ● Link custom properties (e.g., material). ● Adjust column widths and formatting.

## Sheet Formatting

> [!sec]- Read Sheet Formatting
> ● Enter and modify title block information. ● Edit sheet format elements. ● Adjust text size and formatting. ● Add notes.

## Export and File Management

> [!sec]- Read Export and File Management
> ● Save drawing files using correct naming conventions. ● Export drawings as PDF files. ● Understand the importance of documentation for manufacturing and communication.

## Engineering Context

> [!sec]- Read Engineering Context
> ● Recognize the purpose of assembly drawings in manufacturing. ● Understand how drawings communicate part relationships. ● Relate balloons and BOM tables to procurement and production workflows.

## Prepare the Assembly for Drawing Start SolidWorks.

> [!sec]- Read Prepare the Assembly for Drawing Start…
> ![[c73-002.webp|564]]
>
> Navigate to the working folder where you saved your files. Pick the Roller Assembly file.
>
> ![[c73-003.webp|563]]
>
> Note that the file type is “.SLDASM”.
>
> **Click** .
>
> Pick Open all referenced documents.
>
> ![[c73-004.webp|442]]
>
> Wait for the Assembly to load completely.
>
> Make sure that all the components have loaded without any errors.
>
> ![[c73-005.webp|564]]
>
> Material Custom Properties Materials for each component have already been defined in the Assembly exercise. For the materials to be included in BOM, the appropriate property link must be set.
>
> ![[c73-006.webp|564]]
>
> Select File menu and then pick Properties.
>
> ![[c73-007.webp|645]]
>
> The Summary Information dialog box appears.
>
> ![[c73-008.webp|563]]
>
> ![[c73-009.webp|564]]
>
> ![[c73-010.webp|564]]
>
> Note that Alloy Steel appears automatically under Evaluated Value as the Material for Base.
>
> ![[c73-011.webp|552]]
>
> Click Save icon or Press Ctrl+S key combination to save the changes.
>
> Then click Cross icon or Press Ctrl+W key combination to close the part file and return to the assembly.
>
> Repeat the above steps to assign the custom material property for other components (Shaft Support, Shaft, Roller, and Bushing) as shown below.
>
> Make sure to Save each part file before Closing.
>
> ![[c73-012.webp|637]]
>
> ![[c73-013.webp|640]]
>
> ![[c73-014.webp|588]]
>
> ![[c73-015.webp|587]]
>
> Save the progress and close the assembly file.
>
> Engineering drawings are the primary communication tool between designers, manufacturers, suppliers, and quality control teams. The Bill of Materials (BOM) ensures that every component required for an assembly is accounted for. Balloon annotations connect each physical component in the drawing to a corresponding entry in the BOM. Together, these elements allow engineers and technicians to build, inspect, and maintain mechanical systems accurately.
>
> As a mechanical engineer, the ability to create clear, accurate documentation is just as important as modeling the geometry itself.

## Create a New Drawing

> [!sec]- Read Create a New Drawing
> ![[c73-016.webp|564]]
>
> SolidWorks has two modes in its New SOLIDWORKS Document dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c73-017.webp|565]]
>
> Select Advanced mode.
>
> Select Drawing under default templates in the dialog box.
>
> ![[c73-018.webp|562]]
>
> The Sheet Format/Size dialog box appears.
>
> ![[c73-019.webp|446]]
>
> Click on Browse.
>
> A new drawing sheet gets created from the selected template.
>
> ![[c73-020.webp|633]]
>
> ![[c73-021.webp|564]]
>
> Navigate to the working folder where you saved your files. Pick the Roller Assembly file.
>
> ![[c73-022.webp|563]]
>
> Note that the file type is “.SLDASM”.
>
> **Click** .
>
> The Drawing View PropertyManager appears.
>
> ![[c73-023.webp|564]]
>
> ![[c73-024.webp|564]]
>
> Click anywhere on the empty space in the Drawing sheet to place the drawing view.
>
> Place the cursor on the dotted boundary around the drawing view and drag to reposition it as required.
>
> ![[c73-025.webp|566]]
>
> ![[c73-026.webp|564]]
>
> ![[c73-027.webp|562]]
>
> Enter ROLLER ASSEMBLY for the file name. Use your initials instead. Click .
>
> Add Balloons Each component in the assembly will be labeled with a unique item number. The item number is placed inside a circle and the circle is called Balloon Text. Each item is listed in a Bill of Materials table.
>
> ![[c73-028.webp|564]]
>
> The Auto Balloon PropertyManager appears.
>
> ![[c73-029.webp|564]]
>
> The Circle Split Line option will split the Balloon Text into two portions, the top portion contains the Item Number, and the bottom portion will contain Quantity. Under Ballon Layout: Keep the Pattern type at default Layout Ballons to Square. Under Balloon Settings: Pick Circular Split Line as the Balloon style. Under Balloon Text: Set Item Number. Under Lower text: Set Quantity.
>
> Click inside the boundary of the drawing view .
>
> The Balloons show up auto-arranged around the drawing view.
>
> ![[c73-030.webp|564]]
>
> Click and drag each balloon to reposition to a desired position as required. Be sure to drag the arrowhead attachment for each Balloon to reposition the arrow on a component edge or a face. Note that the symbol “?” is displayed when the Balloon attachment is not attached to an edge or a face.
>
> ![[c73-031.webp|564]]

## Add Bill of Materials

> [!sec]- Read Add Bill of Materials
> Bill of Materials or BOM gives an overview of the components in an assembly. It is a table in the assembly drawing that contains Item Number, Part Number, Description and Quantity by default.
>
> ![[c73-032.webp|564]]
>
> Click inside the boundary of the drawing view in the graphics area as shown below.
>
> ![[c73-033.webp|564]]
>
> The Bill of Materials PropertyManager appears.
>
> ![[c73-034.webp|564]]
>
> **Click** . The BOM appears at the cursor.
>
> Snap the BOM so that it is aligned to the top edge of the sheet as shown below.
>
> ![[c73-035.webp|564]]
>
> The DESCRIPTION column currently contains Property Links to the description entered in each part file. Hence it is blank because no description was entered.
>
> Move the cursor over the top of the DESCRIPTION column in the BOM. When the column icon appears, left-click it to select the entire column.
>
> ![[c73-036.webp|564]]
>
> Then click on the Column Property icon.
>
> ![[c73-037.webp|564]]
>
> Click anywhere in the graphics area to accept the BOM.
>
> Double-click on the Material note entry in the BOM.
>
> ![[c73-038.webp|564]]
>
> Click on the All Uppercase icon to change the word to all CAPS.
>
> ![[c73-039.webp|564]]
>
> Press Esc key to accept the change.
>
> Move the cursor over the right border of each column in the BOM. When the double-headed arrow icon appears as shown below, double-click to autofit the column width.
>
> ![[c73-040.webp|564]]
>
> Move the cursor to the top left corner of the table. When the four headed arrow icon appears as shown below, drag to move the table and snap it to the top right corner of the drawing sheet.
>
> ![[c73-041.webp|565]]
>
> Repeat the above process for adjusting the heights of each row in the BOM.
>
> ![[c73-042.webp|564]]
>
> Press Esc key to accept the changes.

## Modify the Text Size of Dwg No. Roller Assembly

> [!sec]- Read Modify the Text Size of Dwg No. Roller…
> ![[c73-043.webp|183]]
>
> ![[c73-044.webp|310]]
>
> Double-click the desired text and change the font size and font style as required. Make it All CAPs.
>
> ![[c73-045.webp|564]]
>
> Press Esc key to accept the changes.
>
> Add a Title Note to the drawing sheet.
>
> ![[c73-046.webp|564]]
>
> Double click and type the title for your drawing sheet as required. Use your initials instead.
>
> ![[c73-047.webp|564]]
>
> Press Esc key to add the note.
>
> When done, right-click the graphics area again and select Edit Sheet to get back to the Sheet.
>
> ![[c73-048.webp|563]]
>
> Alternatively, you can click on icon to the top right to exit the sheet format view.
>
> The final drawing sheet should be similar as shown below.
>
> ![[c73-049.webp|564]]
>
> Click Save icon or press Ctrl+S key combination to save the drawing.

## Export as a PDF file

> [!sec]- Read Export as a PDF file
> ![[c73-050.webp|563]]
>
> Click on the arrow against the Save as type: option.
>
> ![[c73-051.webp|499]]
>
> Select Adobe Portable Document Format (\*.pdf) as the file type.
>
> ![[c73-052.webp|500]]
>
> Enter ROLLER ASSEMBLY DRAWING for the file name. Use your initials instead. Click .
>
> The exported pdf file will appear as shown below.
>
> ![[c73-053.webp|564]]
>
> THE DRAWING IS COMPLETE.
>
> **Chapter Summary** In this chapter, you transitioned from modeling geometry to documenting a complete mechanical assembly. By creating an assembly drawing, adding balloons, generating a Bill of Materials, and exporting the final document, you produced a complete technical drawing suitable for manufacturing and communication. Engineering drawings serve as the primary communication tool between designers, manufacturers, and suppliers. Mastery of assembly documentation ensures that design intent, material specifications, and component relationships are clearly communicated before production begins.

> [!pagefoot]
> [[73 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
