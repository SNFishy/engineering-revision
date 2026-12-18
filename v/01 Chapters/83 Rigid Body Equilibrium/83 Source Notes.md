---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 83
page: "source"
field: "statics"
title: "83 Rigid Body Equilibrium"
pdf_pages: [173, 198]
tags: ["oc/ch83", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 83"]]})
```

> [!tabs]
> **Source** [[83 Simple Notes|Simple]] [[83 Trainers|Trainers]] [[83 Derivations|Derivs]] [[83 Flashcards|Flashcards]] [[83 Practice Questions|Questions]] [[83 Exam Paper|Paper]] [[83 Definitions|Defs]] [[83 Equations|Eqns]] [[82 Source Notes|◀ 82]] [[84 Source Notes|84 ▶]]

# 83 · Rigid Body Equilibrium

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 83, "strip": true})
```

> [!hero] Chapter 83 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 173–198 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 83, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 83})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#5.1 Degree of Freedom|5.1]] [[#5.2 Free-Body Diagrams|5.2]] [[#5.3 Equations of Equilibrium|5.3]] [[#5.4 2D Rigid Body Equilibrium|5.4]] [[#5.5 3D Rigid Body Equilibrium|5.5]] [[#5.6 Stability and Determinacy|5.6]] [[#5.7 Equilibrium Examples|5.7]] [[#5.8 Exercises (Ch. 5)|5.8]]

## Introduction

> [!sec]- Read Introduction
> This chapter will investigate the equilibrium of simple rigid bodies like your book, phone, or pencil. The important difference between rigid bodies and the particles of Chapter 3 is that rigid bodies have the potential to rotate around a point or axis, while particles do not.
>
> For rigid body equilibrium, we need to maintain translational equilibrium with X
>
> F = 0 (5.0.1)
>
> and also maintain a balance of rotational forces and couple-moments with a new equilibrium equation X
>
> M = 0. (5.0.2)

## 5.1 Degree of Freedom

> [!sec]- Read 5.1
> Degrees of freedom refers to the number of independent parameters or values required to specify the state of an object.
>
> The state of a particle is completely specified by its location in space, while the state of a rigid body includes its location in space and also its orientation.
>
> Two-dimensional rigid bodies in the xy plane have three degrees of freedom. Position can be characterized by the x and y coordinates of a point on the object and orientation by angle θz about an axis perpendicular to the plane. The complete movement of the body can be defined by two linear displacements ∆x and ∆y, and one angular displacement ∆θz. Figure 5.1.1 Two-dimensional rigid bodies have three degrees of freedom.
>
> ![[c83-001.webp|245]]
>
> ![[c83-002.webp|244]]
>
> ![[c83-003.webp|245]]
>
> ![[c83-004.webp|244]]
>
> Three-dimensional rigid bodies have six degrees of freedom, which can be specified with three orthogonal coordinates x, y and z, and three angles of rotation, θx, θy and θz. Movement of the body is defined by three translations ∆x, ∆y and ∆z, and three rotations ∆θx, ∆θy and θz.
>
> *Figure 5.1.2 Three-dimensional rigid body have six degrees of freedom - three translations and three rotations. For a body to be in static equilibrium, all possible movements must be adequately restrained. If a degree of freedom is not restrained, the body is in an unstable state, free to move in one or more ways. Stability is highly desirable for reasons of human safety, and bodies are often restrained by redundant restraints so that if one were to fail, the body would still remain stable. If the restraints correctly interpreted, then equal constraints and degrees of freedom create a stable system, and the values of the reaction forces and moments can be determined using equilibrium equations. If the number of restraints exceeds the number of degrees of freedom, the body is in equilibrium but you will need techniques we won’t cover in statics to determine the reactions.*

## 5.2 Free-Body Diagrams

> [!sec]- Read 5.2
> ![[c83-005.webp|508]]
>
> Free body diagrams are the tool that engineers use to identify the forces and moments that influence an object. They will be used extensively in statics, and you will use them again in other engineering courses so your effort to master them now is worthwhile. Although the concept is simple, students often need help to draw them correctly.
>
> Drawing a correct free-body diagram is the first and most important step in the process of solving an equilibrium problem. It is the basis for all the equilibrium equations you will write; if your free-body diagram is incorrect, your equations, analysis, and solutions will also be wrong.
>
> A quality free-body diagram is neat, clearly drawn, and contains all the information necessary to solve the equilibrium. You should take your time and think carefully about the free-body diagram before you begin to write and solve equations. A straightedge, protractor and colored pencils all can help. You will inevitably make mistakes that will lead to confusion or incorrect answers; you are encouraged to think about these errors and identify any misunderstandings to avoid them in the future.
>
> Every equilibrium problem begins by drawing and labeling a free-body diagram!
>
> **Creating Free Body Diagrams.** The basic process for drawing a free-body diagrams is
>
> 1. Select and isolate an object.
>
> The “free-body” in free-body diagram means that the body to be analyzed must be free from the supports that are physically holding it in place.
>
> Simply sketch a quick outline of the object as if it is floating in space disconnected from everything. Do not draw free-body diagram forces on top of your problem drawing — the body needs to be drawn free of its supports.
>
> 2. Select a reference frame.
>
> Select a right-handed coordinate system to use as a reference for your equilibrium equations. Even if you are using a horizontal x axis and vertical y axis, indicate your coordinate system on your diagram.
>
> Look ahead and select a coordinate system that minimizes the number of unknown force components in your equations. The choice is technically arbitrary, but a good choice will simplify your calculations and reduce your effort. If you and another student pick different reference systems, you should both get the same answer while expressing your work with different components.
>
> 3. Identify all loads.
>
> Add vector arrows representing the applied forces and couple moments of acting on the body. These are often obvious. Include the body’s weight if it is non-negligible. If a vector has a known line of action, draw the arrow in that direction; if its sense is unknown, assume one. Every vector should have a descriptive variable name and a clear arrowhead indicating its direction.
>
> 4. Identify all reactions.
>
> Traverse the perimeter of the object and wherever a support was removed when isolating the body, replace it with the forces and/or couple-moments which it provides. Label each reaction with a descriptive variable name and a clear arrowhead. Again, if a vector’s direction is unknown just assume one.
>
> The reaction forces and moments provided by common two-dimensional supports are shown in Figure 5.2.1 and three dimensional support in Figure 5.2.2. Identifying the correct reaction forces and couple-moments coming from supports is perhaps the most challenging step in the entire equilibrium process.
>
> 5. Label the diagram.
>
> Verify that every dimension, angle, force, and moment is labeled with either a value or a symbolic name if the value is unknown. Supply the information needed for your calculations, but don’t clutter the diagram up with unneeded information. This diagram should be a stand-alone presentation.
>
> Drawing good free-body diagrams is surprisingly tricky and requires practice. Study the examples, think hard about them, do lots of problems, and learn from your errors.
>
> **Two-dimensional Reactions.** Supports supply reaction forces and moment which prevent bodies from moving when loaded. In the most basic terms, forces prevent translation, and moments prevent rotation.
>
> The reactions supplied by a support depend on the nature of the particular support. For example in a top view, a door hinge allows the door to rotate freely but prevents it from translating. We model this as a frictionless pin that supplies a perpendicular pair of reaction forces, but no reaction moment. We can evaluate all the other physical supports in a similar way to come up with the table below. You will notice that some two-dimensional supports only restrain one degree of freedom and others restrain up to three degrees of freedom. The number of degrees of freedom directly correlates to the number of unknowns created by the support.
>
> The table below shows typical two-dimensional support methods and the corresponding reaction forces and moments supplied each.
>
> ![[c83-006.webp|509]]
>
> *Figure 5.2.1 Table of common two-dimensional supports and their representation on free-body diagrams.*
>
> **Three-dimensional Reactions.** The main added complexity with three-dimensional objects is that there are more possible ways the object can move, and also more possible ways to restrain it. The table below show the types of supports which are available and the corresponding reaction forces and moment. As before, your free-body diagrams should show the reactions supplied by the constraints, not the constraints themselves.
>
> ![[c83-007.webp|509]]
>
> *Figure 5.2.2 Table of common three-dimensional supports and their associated reactions.*
>
> One new issue we face in three-dimensional problems is that reaction couples may be available but not engaged.
>
> A support which provides a non-zero reaction is said to be engaged. Picture a crate sitting at rest on a horizontal surface with a cable attached to the top of the crate. If the cable is slack, the reaction of the cable would be available but not engaged. Instead, the floor would be supporting the full weight of the crate. If we were to remove the floor, the cable would be engaged and support the weight of the crate.
>
> ![[c83-008.webp|508]]
>
> *Figure 5.2.3 Available and Engaged reactions.*
>
> To get a feel for how reaction couples engage, pick up your laptop or a heavy book and hold it horizontally with your left hand. Can you feel your hand supplying an upward force to support the weight and a counter-clockwise reaction couple to keep it horizontal? Now add a similar support by gripping with your right hand. How do the forces and couple-moments change? You should have felt the force of your left hand decrease as your right hand picked up half the weight, and also noticed that the reaction couple from your left hand was no longer needed.
>
> ![[c83-009.webp|508]]
>
> *Figure 5.2.4 One hand holding an object versus two hands holding the same object.*
>
> The vertical force in your right hand engaged instead of the couple-moment of your left hand. The reaction couples from both hands are available, but the vertical forces engage first and are suﬀicient for equilibrium. This phenomena is described by the saying “reaction forces engage before reaction couple-moments”.
>
> **Free-Body Diagram Examples.** Given that there several options for representing reaction forces and couple-moments from a support, there are different, equally valid options for drawing free-body diagrams. With experience you will learn which representation to choose to simplify the equilibrium calculations.
>
> Possible free-body diagrams for two common situations are shown in the next two examples.
>
> ![[c83-010.webp|508]]
>
> The cantilevered beam is embedded into a fixed vertical wall at A. Draw a neat, labeled, correct freebody diagram of the beam and identify the knowns and the unknowns.
>
> Begin by drawing a neat rectangle to represent the beam disconnected from its supports, then add all the known forces and couplemoments. Label the magnitudes of the loads and the known dimensions symbolically.
>
> Choose the standard xy coordinate system, since it aligns well with the forces. The wall at A is a fixed support which prevents the beam from translating up, down, left or right, or rotating in the plane of the page. These constraints are represented by two perpendicular forces and a concentrated moment, as shown in Figure 5.2.1. Label these unknowns as well. The knowns in this problem are the magnitudes and directions of moment C, forces B, and D and the dimensions of the beam. The unknowns are the two force components Ax and Ay and the scalar moment MA caused by the fixed connection. If you prefer, you may represent force A as a force of unknown magnitude acting at an unknown direction. Whether you represent it as x and y components or as a magnitude and direction, there are two unknowns associated with force A. The three unknown reactions can be found using the three independent equations of equilibrium we will discuss later in this chapter.
>
> ![[c83-011.webp|508]]
>
> The beam is supported by a frictionless pin at A and a rocker at D. Draw a neat, labeled, correct freebody diagram of the beam and identify the knowns and the unknowns.
>
> **Solution** . In this problem, the knowns are the magnitude and direction of force B and moment C and the dimensions of the beam. The constraints are the frictionless pin at A and the rocker at D. The pin prevents translation but not rotation, which means two it has two unknowns, represented by either magnitude and direction, or by two orthogonal components. The rocker provides a force perpendicular to the surface it rests on, which is 30◦from the horizontal. This means that the line of action of force D is 30◦from the vertical, giving us its direction but not its sense or magnitude
>
> ![[c83-012.webp|508]]
>
> To draw the free-body diagram, start with a neat rectangle to representing the beam disconnected from its supports, then draw and label known force B and moment C and the dimensions.
>
> along that line; don’t break it into components. When it is not obvious which way a reaction force actually points along its lines of action, just make your best guess and place an arrowhead accordingly. Your calculations will confirm or refute your guess later.
>
> As in the previous example, you could alternately represent force A as an unknown magnitude acting in an unknown direction, though there is no particular advantage to doing so in this case.

## 5.3 Equations of Equilibrium

> [!sec]- Read 5.3
> ![[c83-013.webp|508]]
>
> In statics, our focus is on systems where both linear acceleration a and angular acceleration α are zero. These systems are frequently stationary, but could be moving with constant velocity.
>
> Under these conditions Newton’s Second Law for translation reduces to X
>
> F = 0, (5.3.1)
>
> and, Newton’s second law for rotation gives the similar equation
>
> M = 0. (5.3.2)
>
> The first of these equations requires that all forces acting on an object balance and cancel each other out, and the second requires that all moments balance as well. Together, these two equations are the mathematical basis of this course and are suﬀicient to evaluate equilibrium for systems with up to six degrees of freedom.
>
> These are vector equations; hidden within each are three independent scalar equations, one for each coordinate direction.
>
> ![[c83-014.webp|178]]
>
> ![[c83-015.webp|188]]
>
> Working with these scalar equations is often easier than using their vector equiv- alents, particularly in two-dimensional problems.
>
> In many cases we do not need all six equations. We saw in Chapter 3 that particle equilibrium problems can be solved using the force equilibrium equation alone, because particles have, at most, three degrees of freedom and are not subject to any rotation.
>
> To analyze rigid bodies, which can rotate as well as translate, the moment equations are needed to address the additional degrees of freedom. Twodimensional rigid bodies have only one degree of rotational freedom, so they can be solved using just one moment equilibrium equation, but to solve threedimensional rigid bodies, which have six degrees of freedom, all three moment equations and all three force equations are required.

## 5.4 2D Rigid Body Equilibrium

> [!sec]- Read 5.4
> Two-dimensional rigid bodies have three degrees of freedom, so they only require three independent equilibrium equations to solve. The six scalar equations of (5.3.3) can easily be reduced to three by eliminating the equations which refer to the unused z dimension. For objects in the xy plane there are no forces acting in the z direction to create moments about the x or y axes, so the reduced set of three equations is where the subscript z has been replaced with a letter to indicate an arbitrary moment center in the xy plane instead of a perpendicular z axis.
>
> ![[c83-016.webp|133]]
>
> This is not the only possible set of equilibrium equations. Either force equation can be replaced with a linearly independent moment equation about a point of your choosing 1, so the other possible sets are
>
> ![[c83-017.webp|134]]
>
> ![[c83-018.webp|134]]
>
> ![[c83-019.webp|134]]
>
> For set four, moment centers A, B, and C must form a triangle to ensure the three equations are linearly independent.
>
> You have a lot of flexibility when solving rigid-body equilibrium problems. In addition to choosing which set of equations to use, you are also free to rotate the coordinate system to any orientation you like, pick different points for moment centers, and solve the equations in any order or simultaneously.
>
> This freedom raises several questions. Which equation set should you choose? Is one choice ‘better’ than another? Why bother rotating coordinate systems? How do you select moment centers? Students want to know “how to solve the problem,” when in reality there are many ways to do it.
>
> The actual task is to choose an eﬀicient approach and carry it out. An eﬀicient solution is one which avoids mathematical complications and makes the problem easy to solve. Complications include unpleasant geometries, unnecessary algebra, and particularly simultaneous equations, which are algebra intensive and error prone.
>
> So how do you set up an eﬀicient approach? First, stop, think, and look for opportunities to make the solution more eﬀicient. Here are some recommendations.
>
> 1. Equation set one is usually a good choice and should be considered first.
>
> 2. Inspect your free-body diagram and identify the unknown values in the problem. These may be magnitudes, directions, angles or dimensions.
>
> 3. Align the coordinate system with at least one unknown force.
>
> 4. Take moments about the point where the lines of action of two unknown forces intersect, which eliminates them from the equation.
>
> 5. Solve equations with one unknown first.
>
> ![[c83-020.webp|508]]
>
> ![[c83-021.webp|508]]
>
> The L-shaped body is supported by a roller at B and a frictionless pin at A. The body supports a 250 lb vertical force at C and a 500 ft·lb couple-moment at D. Determine the reactions at A and B.
>
> Solutions always start with a free-body diagram, showing all forces and moments acting on the object. Here, the known loads C = 250 lb (down) and D = 500 ft·lb (CCW) are red, and the unknown reactions Ax, Ay and B are blue.
>
> The force at B is drawn along its known line-of-action perpendicular to the roller surface, and drawn pointing up and right because that will oppose the rotation of the frame about A caused by load C and moment D. The force at A is represented by unknown components Ax and Ay. The sense of these components is unknown, so we have arbitrarily assigned the arrowheads pointing left and up. We have chosen the standard coordinate system with positive x to the right and positive y pointing up, and resolved force A into components in the x and y directions. The magnitude of force B is unknown but its direction is known, so the x and y components of B can be expressed as
>
> ![[c83-022.webp|508]]
>
> Of these three equations only the third can be evaluated immediately, because we know C and D. In equations (1) and (2) unknowns Ax and Ay can’t be found until B is known. Inserting the known values into (3) and solving for B gives
>
> The positive signs on these values indicate that the directions assumed on the free-body diagram were correct. The magnitude and direction of force A can be found from the scalar components Ax and Ay using a rectangular to polar conversion.
>
> ![[c83-023.webp|508]]
>
> This solution demonstrates a fairly standard approach appropriate for many statics problems which should be considered whenever the free-body diagram contains a frictionless pin. Start by taking moments there. Solution 2.
>
> There is no particular advantage to this approach over the first one, but with two unknown forces aligned with the x′ direction, Ay′ can be found directly after breaking force C into components.
>
> ![[c83-024.webp|508]]
>
> The negative sign on this result indicates that our assumed direction for Ax′ was incorrect, and that force actually points 180◦to the assumed direction. Resolving the Ax′ and Ay′ gives the magnitude and direction of force A.
>
> This approach was slightly more diﬀicult than solution one because of the additional trigonometry involved to find components in the rotated coordinate system. Solution 3.
>
> ![[c83-025.webp|508]]
>
> , the same result as before. Substituting B into (3) gives Ax = 213.0 lb, and substituting this into (1) gives Ay = 127.0 lb, again the same result as before. An alternate approach is to set these three equations up for a matrix solution and use technology to do the algebra, as done here with Sage.
>
> ![[c83-026.webp|508]]
>
> (213.020662512299 , 127.008855362414 , 245.982289275172) This is a good example of an ineﬀicient solution because of all the algebra involved. The issue here was the poor choice of B, C and D as moment centers. Whenever possible you should take moments about a point where the line of action of two unknowns intersect as was done in solution one. This gives a moment equation which can be solved immediately for the third unknown.

## 5.5 3D Rigid Body Equilibrium

> [!sec]- Read 5.5
> ![[c83-027.webp|508]]
>
> Three-dimensional systems are closer to reality than two-dimensional systems and the basic principles to solving both are the same, however they are generally harder solve because of the additional degrees of freedom involved and the diﬀiculty visualizing and determining distances, forces and moments in three dimensions.
>
> Three-dimensional problems are usually solved using vector algebra rather than the scalar approach used in the last section. The main differences are that directions are described with unit vectors rather than with angles, and moments are determined using the vector cross product rather scalar methods. Because they have more possible unknowns it is harder to find eﬀicient equations to solve by hand. A problem might involve solving a system of up to six equations and six unknowns, in which case it is best solved using linear algebra and technology.
>
> **Resolving Forces and Moments into Components.** To break two-dimensional forces into components, you likely used right-triangle trigonometry, sine and cosine. However, three-dimensional forces will likely need to be broken into components using Section 2.5.
>
> When summing moments, make sure to consider both the r × F moments and also the couple-moments with the following guidance:
>
> 1. First, choose any point in the system to sum moments around.
>
> 2. There are two general methods for summing the r × F moments. Both techniques will give you the same set of equations.
>
> (a) Sum moments around each axis.
>
> For relatively simple systems with few position and force vector components, you can find the cross product for each non-parallel position and force pair. Using this method requires you to resolve the direction of each cross product pair using the right-hand rule as covered in Chapter 4. Recall that there are up to six pairs of non-parallel components that you need to consider.
>
> (b) Sum all moments around a point using vector determinants.
>
> Choose a point in the system which is on the line of action of as many forces as possible, then set up each cross product as a determinant. After computing the components coming from each determinant, combine the x, y, and z terms into each of the ΣMx = 0, ΣMy = 0, and ΣMz = 0 equations.
>
> 3. Finally, add the components of any couple-moments into the corresponding ΣMx = 0, ΣMy = 0, and ΣMz = 0 equations.
>
> **Solving for unknown values in equilibrium equations.** Once you have formulated ΣF = 0 and ΣM = 0 equations in each of the x, y and z directions, you could be facing up to six equations and six unknown values.
>
> Frequently these simultaneous equation sets can be solved with substitution, but it is often be easier to solve large equation sets with linear algebra. Note that the adjective “linear” specifies that the unknown values must be linear terms, which means that each unknown variable cannot be raised to a exponent, be an exponent, or buried inside of a sin or cos function. Luckily, most unknowns in equilibrium are linear terms, except for unknown angles. If you are not familiar with the use of linear algebra matrices to solve simultaneously equations, search the internet for Solving Systems of Equations Using Linear Algebra and you will find plenty of resources.
>
> No matter how you choose to solve for the unknown values, any numeric values which come out to be negative indicate that your initial hypothesis of that vector’s sense was incorrect.
>
> Three-dimensional Equilibrium Examples.
>
> ![[c83-028.webp|508]]
>
> The bent bar shown is held in a horizontal plane by a fixed connection at C while cable AB exerts a 500 lb force on point A. Given A = (4, 4, 5)B = (6, 0, 4) and C = (0, 4, 0).
>
> ![[c83-029.webp|508]]
>
> ![[c83-030.webp|508]]

## 5.6 Stability and Determinacy

> [!sec]- Read 5.6
> ![[c83-031.webp|508]]
>
> **Determinate vs. Indeterminate.** A static system is determinate if it is possible to find the unknown reactions using the methods of statics, that is, by using equilibrium equations, otherwise it is indeterminate.
>
> In order for a system to be determinate the number of unknown force and moment reaction components must be less than or equal to the number of independent equations of equilibrium available. Each equilibrium equation derives from a degree of freedom of the system, so there may be no more unknowns than degrees of freedom. This means that we can determine no more than three unknown reaction components in two-dimensional systems and no more than six in three-dimensional systems.
>
> An indeterminate system with fewer reaction components than degrees of freedom is under-constrained and therefore unstable. On the other hand, if there are more reaction components than degrees of freedom, the system is both over-constrained and indeterminate. In terms of force and moment equations, there are more unknowns than equilibrium equations so they can’t all be determined. This is not to say that it is impossible to find all reaction force on an over-constrained system, just that you will not learn how to find them in this course.
>
> **Stable vs. Unstable.** A body in equilibrium is held in position by its supports, which restrict the body’s motion and counteract the applied loads. When there are suﬀicient supports to restrain a body from moving, we say that the body is stable. A stable body is prevented from translating and rotating in all directions. A body which can move is unstable even if it is not currently moving, because the slightest change in load may take it out of equilibrium and initiate motion. Stability is loading independent i.e. a stable body is stable for any loading condition.
>
> **Rules to Validate a Stable and Determinate System.** There are three rules to determine if a system is both stable and determinate. While, the rules below can technically be checked in any order, they have been sorted from the quickest to the most time consuming to speed up your analysis.
>
> ![[c83-032.webp|178]]
>
> ![[c83-033.webp|305]]
>
> ![[c83-034.webp|178]]
>
> ![[c83-035.webp|305]]

## 5.7 Equilibrium Examples

> [!sec]- Read 5.7
> You can use these interactives to explore how the reactions supporting rigid bodies are affected by the loads applied. You can use the equations of equilibrium to solve for the unknown reactions, and check your work.
>
> ![[c83-036.webp|508]]
>
> *Figure 5.7.1 Rigid body Equilibrium*
>
> ![[c83-037.webp|508]]
>
> *Figure 5.7.2 Cantilever beam*
>
> *Figure 5.7.3 Beam with concentrated load*
>
> *Figure 5.7.4 Beam with concentrated force and couple moment*

## 5.8 Exercises (Ch. 5)

> [!sec]- Read 5.8
> ![[c83-038.webp|239]]
>
> ![[c83-039.webp|107]]

> [!pagefoot]
> [[83 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
