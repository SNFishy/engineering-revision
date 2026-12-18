---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 82
page: "source"
field: "statics"
title: "82 Moments and Static Equivalence"
pdf_pages: [124, 172]
tags: ["oc/ch82", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 82"]]})
```

> [!tabs]
> **Source** [[82 Simple Notes|Simple]] [[82 Trainers|Trainers]] [[82 Derivations|Derivs]] [[82 Flashcards|Flashcards]] [[82 Practice Questions|Questions]] [[82 Exam Paper|Paper]] [[82 Definitions|Defs]] [[82 Equations|Eqns]] [[81 Source Notes|◀ 81]] [[83 Source Notes|83 ▶]]

# 82 · Moments and Static Equivalence

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 82, "strip": true})
```

> [!hero] Chapter 82 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 124–172 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 82, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 82})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#4.1 Moment of Force|4.1]] [[#4.2 Scalar Addition of Moments|4.2]] [[#4.3 Varignon’s Theorem|4.3]] [[#4.4 3D Moments|4.4]] [[#4.5 Couples|4.5]] [[#4.6 Equivalent Transformations|4.6]] [[#4.7 Statically Equivalent Systems|4.7]] [[#4.8 Exercises (Ch. 4)|4.8]]

## Introduction

> [!sec]- Read Introduction
> When a force acts on a body, it can potentially produce two effects: translation of the body in the direction of the force, and rotation of the body about an axis. For a body in equilibrium, we say that forces have a tendency to produce translation or rotation since no actual acceleration or motion occurs.
>
> The rotational tendency of a force is the subject of this chapter. Engineers refer to this rotational tendency as a moment, short for “moment of a force.” You may remember using the term torque for the same quantity in physics. Physicists use torque specifically for the moment of a force, and moment for the product of any physical quantity with distance. To an engineer, a torque refers specifically to a moment about the long axis of an object that produces twisting and torsional stresses.
>
> A wrench provides a familiar example. A force F applied to the handle of a wrench, as shown in Figure 4.0.1, creates a moment MA about an axis perpendicular to the page through the center of the nut at point A. The M is bold because moments are vector quantities, and the subscript A indicates the axis or center of rotation. The direction of the moment can be either clockwise or counterclockwise, depending on how the force is applied. If the nut is frozen, no actual rotation occurs, but the force still produces a tendency to rotate it, i.e. a moment.
>
> ![[c82-001.webp|508]]
>
> *Figure 4.0.1 A moment MA is created about point A by force F.*

## 4.1 Moment of Force

> [!sec]- Read 4.1
> A moment of force, or torque, is a measure of the tendency of that force to rotate a body about a selected point or axis, called the moment center. This tendency increases with the magnitude of the force, and also with the distance between the line of action of the force and the moment center.
>
> Moments are vector quantities, so they have magnitude and direction and obey all the rules of vector arithmetic, even dot and cross products, described in Chapter 2.
>
> #### 4.1.1 Magnitude of a Moment
>
> The magnitude of a moment describes how hard it turns, in the same way that the magnitude of a force describes how hard it pushes or pulls. When you turn a door knob, the magnitude of the moment is how hard you twist the knob.
>
> The magnitude of a moment is found by multiplying the magnitude of the force by the distance between the line of action of the force and the center of rotation, as illustrated in Figure 4.1.1. This distance called the moment arm or the perpendicular distance, d⊥.
>
> M = Fd⊥. (4.1.1)
>
> Since the moment is the product of the force’s magnitude and the perpendicular distance, the closer the point is to the force’s line of action, the smaller the moment. If the point lies upon the force’s line of action, then the moment arm is zero, making the moment zero as well. But notice that a force may be slid along its line-of-action without changing the moment, because neither the magnitude of the force nor the moment arm changes. The magnitude of a moment is a positive quantity regardless of whether it produces a clockwise or counterclockwise tendency.
>
> Moments are the product of a force with a distance, so they have units of [force] × [distance] such as N-m or ft-lb.
>
> ![[c82-002.webp|508]]
>
> *Figure 4.1.1 Definition of the moment, M = Fd⊥.*
>
> ![[c82-003.webp|508]]
>
> A mobile crane is used to raise a 500 lb load of building materials. Boom AC is 40 ft long and the tension of the boom pendant AB is 1500 lb. Use the definition of the moment (4.1.1) to determine the magnitude and direction of:
>
> ![[c82-004.webp|508]]
>
> By inspection, we see that the tension produces a counterclockwise rotation and the load produces a clockwise rotation. Counterclockwise moment M2 is greater than the clockwise moment M1 because the boom pendant must also support the weight of the boom, which we have not accounted for. As we will see in the next section, counterclockwise moments indicate a positive scalar moment in two dimensions, and a vector that points in the +k direction in three.
>
> ![[c82-005.webp|508]]
>
> The bent column ABC is firmly fixed to the ground at A. Determine the magnitude and direction of the moment about point A produced by the 400 N force applied at C .
>
> ![[c82-006.webp|508]]
>
> #### 4.1.2 Direction of a Moment
>
> In two-dimensional problems, moment vectors are perpendicular to the page and moments simplify to clockwise or counterclockwise rotation about a point, called the point of interest or moment center. The point of interest can be visualized as the point where the axis of rotation pierces the page. Since these moment vectors point into the third dimension, they are usually drawn as circular arrows in the plane of the page.
>
> Consider the two moments acting on a horizontal surface, shown below. To determine the sense of these moments, i.e. whether the vectors point up or down, apply the right-hand rule. Imagine grasping the axis of rotation with your right hand, with your fingers curling in the direction of rotation; your thumb then points in the direction of the moment vector. Using this technique, we observe that counterclockwise moments point upward, or out of the page, while the clockwise moments point downward or into the page. In other words, counterclockwise moment vectors point towards the positive z direction and clockwise moments point in the −z direction.
>
> ![[c82-007.webp|508]]
>
> *Figure 4.1.4 Moments in the plane of the page.*
>
> Pause your reading now to apply the right-hand rule yourself to determine the direction of the two moments in Figure 4.1.4
>
> In three dimensions, moment vectors are more diﬀicult to visualize, because they can point in any direction in 3-D space, however they still point along an axis of rotation with sense determined by the right hand rule.
>
> As discussed in Subsection 2.8.1, there are several alternative methods for applying the right-hand rule, however they all define a direction that is mutually perpendicular to two other vectors. To find the direction of a moment, the first of these vectors is a position vector which points from the point of interest to a point on the force’s line of action, and is designated r. The second vector is the force, F.
>
> With the three-finger method, you align your right-hand index finger with vector r and your middle finger with the force F; your thumb will point in the direction of the moment vector. Alternatively, you can align your thumb with r and your index finger with F; your middle finger will point in the direction of the moment vector.
>
> ![[c82-008.webp|509]]
>
> *Figure 4.1.5 Three-finger right-hand rule for moments.*
>
> With the point-and-curl method, place your right hand flat and point your fingertips in the direction of r. Rotate your hand until the force F is perpendicular to the back of your hand and can rotate your fingers. In this position, your thumb defines the direction of the moment vector and also the axis of rotation.
>
> ![[c82-009.webp|509]]
>
> *Figure 4.1.6 Point-and-curl right-hand rule for moments.*
>
> Any of these techniques may be used to find the direction of a moment. They all produce the same result so you don’t need to learn them all, but make sure you have at least one method you can use accurately and consistently.

## 4.2 Scalar Addition of Moments

> [!sec]- Read 4.2
> Since moments are vectors, they add according to the rules of vector addition. In three dimensions this usually involves finding the x, y, and z components of two or more moments and adding them to find the components of the resultant moment.
>
> A simpler and more interactive approach using scalar components is available for moments in two dimensions.
>
> #### 4.2.1 Scalar Components
>
> In Subsection 3.3.2 we saw that vectors can be expressed as the product of a scalar component and a unit vector. For example, a 100 N force acting in the −j direction, i.e. straight down, can be represented by
>
> F = Fy j = −100 N j, where Fy = −100 N is the scalar component and j is the unit vector. The absolute value of Fy determines the magnitude of the force, and unit vector along with the sign of Fy determines its direction. The negative sign here indicates that the direction of F is opposite to the direction of j.
>
> We have previously established two sign conventions for scalar components; we now add a third:
>
> - For forces acting in the x direction, right is positive, corresponding to the direction of i.
>
> - For forces acting in the y direction, up is positive, corresponding to the direction of j.
>
> - For moments acting in the x-y plane, counterclockwise moments are positive, corresponding to the direction of k according to the right-hand rule.
>
> ![[c82-010.webp|508]]
>
> For each scalar component, determine whether the moment is clockwise or counterclockwise, and apply the right-hand rule to determine the direction of the corresponding moment vector.
>
> **Solution** . By the right-hand rule, counterclockwise moments in the xy plane are vectors that point in the +k direction. The corresponding scalar component has a positive sign. Clockwise moments point in the −k direction and have a negative sign.
>
> In three dimensions, moments, like forces, can be resolved into components in the x, y, and z directions.
>
> This means that the three scalar components are required to fully specify a moment in three dimensions, whereas only one is required for moments in a plane.
>
> ![[c82-011.webp|508]]
>
> ![[c82-012.webp|508]]
>
> - Scalar components always have an associated sign convention. It may be implied or specifically indicated. If the sign convention is unstated, assume that counterclockwise moments in the x-y plane are positive.
>
> #### 4.2.2 Addition of Moments
>
> Scalar components are most useful for adding and finding the resultant of several moments. When moments are expressed in terms of scalar components, vector addition reduces to algebraic addition of the scalar components.
>
> To add several moments in a plane using scalar components, simply append a positive sign to the magnitude of counterclockwise moments and a negative sign to clockwise moments to create scalar components, then add the scalar components normally.
>
> The resulting algebraic sum of the scalar components will be either positive, negative, or zero, and this sign indicates the direction of the resultant moment. If the result is positive, the resultant acts in the direction of the positive unit vector, and in the opposite direction if it is negative.
>
> ![[c82-013.webp|508]]
>
> ![[c82-014.webp|508]]

## 4.3 Varignon’s Theorem

> [!sec]- Read 4.3
> Varignon’s Theorem is a method to calculate moments developed in 1687 by French mathematician Pierre Varignon (1654 – 1722). It states that
>
> The sum of the moments of several concurrent forces about a point is equal to the moment of the resultant of those forces, or alternately, the moment of a force about a point equals the sum of the moments of its components.
>
> This means you can find the moment of a force by first breaking it into components, evaluating the moments of the individual components, and finally summing them to find the net moment about the point.
>
> This may sound like more work than just finding the moment of the original force, but in practice, it is often easier.
>
> When applying Varignon’s Theorem, you are free to select components in any direction, but the two most convenient choices are discussed below.
>
> #### 4.3.1 Parallel and Perpendicular Components
>
> The first common way to apply Varignon’s Theorem is to break the force creating the moment into two components, one parallel with the line segment connecting the moment center with the point of application of the force, and the other perpendicular to it.
>
> Consider the wrench in the interactive diagram below. Assume that the length of the handle is d, the magnitude of the force is F, and the angle between the force and the handle is θ. The components parallel to the wrench handle and perpendicular to it are
>
> By Varignon’s theorem and the definition of the moment, (4.1.1), the sum of the moments of the components simplifies to:
>
> M = F⊥d, (4.3.1)
>
> because the contribution of the parallel component is zero since its line of action passes through the moment center A.
>
> ![[c82-015.webp|508]]
>
> *Figure 4.3.1 Varignon’s Theorem: Perpendicular Component*
>
> This result agrees with our intuitive understanding of how a wrench works; the greatest torque is developed when the force is applied at a right angle to the handle.
>
> Equations (4.1.1) and (4.3.1) not only produce the same result, they are completely identical. If the length of the handle is d and the angle between the force F and the handle is θ, then d⊥= d sin θ, and F⊥= F sin θ. Using either equation to calculate the moment gives
>
> ![[c82-016.webp|193]]
>
> = Fd sin θ. (4.3.2)
>
> ![[c82-017.webp|508]]
>
> Find the moment created about axle A when she applies a vertical 30 lb force at B by resolving force F into components parallel and perpendicular to the handle.
>
> ![[c82-018.webp|508]]
>
> #### 4.3.2 Horizontal and Vertical Components
>
> Varignon’s theorem is particularly convenient in situations where horizontal and vertical dimensions are provided, as is often the case. If you decompose the forces into horizontal and vertical components, you can find the moments of the components without diﬀiculty. The resultant moment is the sum of the moments of the components.
>
> Varignon’s Equation is (4.3.3) and Figure 4.3.3 is the corresponding diagram for the moment of force F about point A. Notice that the horizontal component is multiplied by the vertical distance, and the vertical component is multiplied by the horizontal distance since these are the perpendiculars, and that the signs on the terms can be either positive or negative, depending on the direction of the component moments.
>
> ![[c82-019.webp|508]]
>
> *Figure 4.3.3 Varignon’s Theorem Horizontal and Vertical Components*
>
> When applying Varignon’s Theorem (4.3.3), take care to assign the correct sign to the individual moment terms; counterclockwise moments are positive, and clockwise negative are negative according to the right-hand rule, regardless of whether Fx acts left or right, or whether Fy acts up or down.
>
> ![[c82-020.webp|508]]
>
> A 750 lb force is applied to the frame as shown. Determine the moment this force makes about point A by resolving the force into horizontal and vertical components and applying Varignon’s Theorem.
>
> ![[c82-021.webp|508]]
>
> #### 4.3.3 Moment Cross Products
>
> The most robust and general method to find a moment of a force is to use the vector cross product
>
> M = r × F, (4.3.4)
>
> where F is the force creating the moment, and r is a position vector from the moment center to any point on the line of action of the force, as shown in Figure 4.3.5. The cross product is a vector multiplication operation, and the result is a vector perpendicular to the two vectors being multiplied.
>
> ![[c82-022.webp|508]]
>
> *Figure 4.3.5 Moment cross product. M = r × F*
>
> The cross product method is most often used to find moments in three dimensions, as will be discussed in Section 4.4, but it can also be applied in two-dimensional problems.
>
> The next example demonstrates the technique and compares it to the other methods we have already discussed. You will see that the cross product method is mathematically identical to applying Varignon’s theorem.
>
> ![[c82-023.webp|508]]
>
> This problem demonstrates four different ways you can find the moment of a force about a point. The first two methods use vector algebra; the second two take a scalar approach that uses geometry and right-triangle trigonometry. All four methods are mathematically identical.
>
> ![[c82-024.webp|508]]
>
> Force F has a magnitude of 500 lbf and acts on point B in the direction shown. Find the moment caused by force F around point A = (−4, −3) ft using different methods and verify that they give the same result.
>
> **Solution** . Varignon’s Theorem states that the moment of a force is the sum of the moments of its components. In this example, we will determine the vertical and horizontal components of r and F, then add the cross products of the two perpendicular pairs.
>
> ![[c82-025.webp|508]]
>
> - When finding the moment of two-dimensional vectors in component form, this is often the preferred method, as it is quick and most find the process intuitive.
>
> - The first cross product, rx × Fy, has a positive value because i×j = +k, not because you are simply multiplying two positive components.
>
> ![[c82-026.webp|508]]
>
> - The second cross product, ry × Fx, results in a negative value because j × i = −k.
>
> - All moments have units of force times distance, in this case [ft · lbf].
>
> - The overall sign of MA determines the final direction. A positive value corresponds to a counterclockwise moment – right thumb out of the page – and a negative value indicates a clockwise moment. See Figure 4.1.6 for the hand diagram.
>
> **Solution** . We can also solve for the moment MA using the vector determinant method of Subsection 2.8.3. We can use the values of θ, r, and F computed in part (a) above.
>
> ![[c82-027.webp|508]]
>
> - Determinants are a robust way to compute two-dimensional cross products, but take a bit more effort than Varignon’s Theorem. The math is exactly the same either way, which means that Varignon’s Theorem is just a shortcut to working through a two-dimensional vector determinant.
>
> - The signs on the cross-product terms rx × Fy and ry × Fx still come from the right-hand rule, and conveniently the process of multiplying diagonals in the determinant takes care of the signs.
>
> - Recognize that the reason we multiply diagonals in a determinant is that we only want to multiply the perpendicular components.
>
> **Solution** . This solution requires you to find the perpendicular distance d⊥between the point A and line-of-action of F. One way to find this distance is shown below.
>
> ![[c82-028.webp|508]]
>
> fusion has been created by small, inaccurately-drawn diagrams. Include a right triangle whose hypotenuse connects the moment center A with a convenient point on the line of action of F. We have chosen point C = (0, −3), although point B would work as well. Can you prove that C is on the line of action?
>
> ![[c82-029.webp|508]]
>
> **Solution** . This solution requires you to find the rectangular component of force F perpendicular to segment d connecting the moment center A with a point on the line of action of F.
>
> tances and angles in this problem. Draw a line through point A and the point where F acts, or to any other convenient point on its line of action. Then draw a rectangle aligned with this line, indicating the parallel and perpendicular components of F. This rectangle consists of two congruent right triangles, having the force as their common hypotenuse. You will need to find an angle inside the triangle to find the components.
>
> ![[c82-030.webp|508]]
>
> We have discussed several different approaches for finding the moment of a force about a point in the preceding sections. While all of these methods produce the same result, you will frequently find that one method is computationally simpler to apply than another. The simplest method generally depends on what is known and unknown in a given situation, so we recommend that you become familiar with all these methods.
>
> The interactive diagram below will help you visualize the different approaches for finding moments that were covered.
>
> ![[c82-031.webp|595]]
>
> *Figure 4.3.7 Four equivalent approaches to finding a moment about a point.*

## 4.4 3D Moments

> [!sec]- Read 4.4
> ![[c82-032.webp|508]]
>
> The circular arrows we used to represent vectors in two dimensions are unclear in three dimensions, so instead, moments are represented as arrows with x, y, and z components, like force and position vectors. You will sometimes see moments indicated with double arrowheads to differentiate them from force vectors.
>
> In three dimensions, it is usually not convenient to use geometry to find the moment arm for equation (4.1.1), so instead we will use the vector cross product method, which is easier to apply but less intuitive.
>
> #### 4.4.1 3D Cross Products
>
> The mathematics of cross products was discussed in Section 2.8, and equation (2.8.1) provides one method to calculate a moment cross products
>
> M = |r||F| sin θ ˆu (4.4.1)
>
> . Here, θ is the angle between the two vectors as shown in Figure 4.3.5 above, and ˆu is the unit vector perpendicular to both r and F with the direction coming from the right-hand rule. This equation is useful if you know or can find the magnitudes of r and F and the angle θ between them. This equation is the vector equivalent of (4.3.2).
>
> Alternatively, if you know or can find the components of the position r and force F vectors, it’s typically easiest to evaluate the moment cross product using the determinant form discussed in Subsection 2.8.3.
>
> ![[c82-033.webp|455]]
>
> Here, rx, ry, and rz are components of the vector describing the distance from the point of interest to the force. Fx, Fy, and Fz are components of the force. The resulting moment has three components.
>
> ![[c82-034.webp|138]]
>
> These represent the component moments acting around each of the three coordinate axes. Note the negative sign in front of My, which ensures that the cross products maintain the correct signs. The magnitude of the resultant moment can be calculated using the three-dimensional Pythagorean Theorem.
>
> ![[c82-035.webp|359]]
>
> It is important to avoid three common mistakes when setting up the cross product.
>
> - The order must always be r × F, never F × r. The moment arm r appears in the middle line of the determinant and the force F on the bottom line.
>
> - The moment arm r must always be measured from the moment center to the line of action of the force. Never from the force to the point.
>
> - The signs of the components of r and F must follow those of a right-hand coordinate system.
>
> In two dimensions, rz and Fz are zero, so (4.4.2) reduces to
>
> ![[c82-036.webp|304]]
>
> . This is just the vector equivalent of Varignon’s Theorem in two dimensions, with the correct signs automatically determined from the signs on the scalar components of F and r.
>
> #### 4.4.2 Moment about a Point
>
> The next two interactives should help you visualize moments in three dimensions.
>
> The first shows the force vector, position vector, and the resulting moment all placed at the origin for simplicity. The moment is perpendicular to the plane containing F and r and has a magnitude equal to the ‘area’ of the parallelogram with F and r for sides.
>
> ![[c82-037.webp|508]]
>
> *Figure 4.4.1 Moment about the origin.*
>
> The second interactive shows a more realistic situation. The moment center is at an arbitrary point A, and the line of action of force F passes through arbitrary points P1 and P2. The position vector r is the vector from A to a point on the line of action, and the force F can be slid anywhere along that line.
>
> ![[c82-038.webp|508]]
>
> *Figure 4.4.2 Moment about an arbitrary point.*
>
> ![[c82-039.webp|508]]
>
> A thin plate OABC sits in the xy plane. Cable BD pulls with a tension of 2 kN through a frictionless ring at point D. Find the moment caused by the tension force around point O.
>
> 1. Find the position vector BD: Find position vectors by either subtracting the start-point coordinates from the end-point coordinates or focusing on the changes in the position components from B to D.
>
> ![[c82-040.webp|508]]
>
> Next, find the moment arm from point O to the line of action of the force. There are two obvious options for moment arms, either rOB or rOD. To demonstrate how both moment arms give the same answer, solutions for both moment arms will be shown. Option 1: Moment using rOB
>
> ![[c82-041.webp|508]]
>
> It is worth your effort to compute moments both ways for this example, or another problem, to prove to yourself that the answers work out exactly the same with different moment arms. You can actually select a moment arm from O to any point on line BD and get the same result, but B and D are points on that line that we already know.
>
> ![[c82-042.webp|508]]
>
> Drawing MO, demonstrates that a moment vector direction is both 1) the axis of rotation caused by TBD around point O, with the moment aligning to your thumb and the moment rotating around your fingers from the righthand rule and 2) that MO is perpendicular to the plane formed by TBD and TBD. Recall that all cross products result in vectors perpendicular to the two crossed vectors.
>
> #### 4.4.3 Moment about a Line
>
> In three dimensions, the moment of a force about a point can be resolved into components about the x, y and z axes. The moment produces a rotational tendency about all three axes simultaneously, but only a portion of the total moment acts about any particular axis.
>
> We are often interested in finding the effect of a moment about a specific line or axis. For example, consider the moment created by a push on a door handle. Unless you push with a force exactly perpendicular to the hinge, only a portion of the total moment you produce will act around the hinge axis and be effective to open the door. The moment we are looking for is the vector projection of the moment onto the axis of interest. Vector projections were first discussed in Subsection 2.7.4.
>
> ![[c82-043.webp|508]]
>
> *Figure 4.4.4 Moment on a hinge.*
>
> The axis of interest does not need to be a coordinate axis. This interactive shows the projection of moment M on a line passing through points A and B.
>
> ![[c82-044.webp|508]]
>
> *Figure 4.4.5 Moment of a force about a line*
>
> To find the moment of a force about a line, three vectors are required:
>
> - ˆu, a unit vector pointing in the direction of the line or axis of interest.
>
> - r, a position vector from any point on the line of interest to any point on the line of action of the force.
>
> - F, the force vector. If you have multiple concurrent forces, you can treat them individually or add them together first and find the moment of the resultant.
>
> Using these three vectors, we can compute the magnitude of the moment about a line in two related, but unique ways.
>
> **Two-Step Method** : Separates the cross and dot products into two distinct steps.
>
> - First, compute the moment of a the force about any point on the line of interest using the cross product, (4.3.4).
>
> - Next, find the scalar projection of the moment onto the line of interest using a dot product, (2.7.10).
>
> **Scalar Triple Product** : Combines the cross and dot product into the determinant of a 3 × 3 matrix formed from the three vectors above.
>
> - The scalar triple product consists of taking the determinant of a matrix consisting of the components of the line’s unit vector ˆu in the top row, the components of a position vector r in the middle row, and the components of the F in the bottom row. The determiant can be computed in multiple ways, but we suggest using the augmented determinant method Figure 2.8.6 or computing it directly in a calculator which allows 3 × 3 matrix computations.
>
> - Here are the computations:
>
> ![[c82-045.webp|492]]
>
> - Note that the above determinant does not contain any unit vectors, like the i, j, and k vectors that show up in the top of cross-product determinants. Therefore, you are just multiplying the numbers in the diagonals and adding them up to a scalar value.
>
> A positive value indicates that the moment vector points in the ˆu direction, while a negative value indicates the moment points in the opposite direction.
>
> Finally if you need to find the vector components of this moment about a line, multiplying the scalar projection by the line’s unit vector will add direction to your scalar moment value, (2.7.11)
>
> Mline = Mˆu = ∥proju M∥ˆu. (4.4.5)
>
> ![[c82-046.webp|508]]
>
> A thin plate OABC sits in the xy plane. Cable BD pulls with a tension of 2 kN through a frictionless ring at point D. Find the moment caused by the tension force around point O.
>
> ![[c82-047.webp|508]]
>
> A 2 ft per side square box is attached to fixed pipe BG by two frictionless hinges B and G. There are two forces applied to the box, P1 = 30 lbf and P2 = 25 lbf. For this two part example, first find the rotational moment from P1 about line BG and then find the moment of and P2 about line BG.
>
> **Solution** . The key observation to find the moment of P1 about line BG is that the line of action of P1 goes directly through line BG, thus force P1 produces no moment about line BG. Force P1 still pulls on the box and line BG, but causes no rotation about line BG. While you could set up a two-step or mixed triple to compute this
>
> **Solution** . Keep in mind that to compute the magnitude of a moment about a line, we need to compute a vector moment about a point on the line and then dot this vector moment onto the line’s unit vector. There are two options for this computation:
>
> ![[c82-048.webp|508]]
>
> - Top row: Unit vector for the line of interest d BG
>
> - Middle row: Moment arm from line of interest to force vector. We’ll use rHG as it has the most zeros, which will simplify the
>
> Next, the middle row of the scalar triple product is one of the moment arms from BG to the force P2. There are four options that will all result in the same answer after you compute the scalar triple product.
>
> ![[c82-049.webp|508]]
>
> Hence, the magnitude of the moment caused by force P2 about line BG is 35.355 ft·lbf. As we found a positive answer, this confirms that the rotation caused by P2 is in the same direction as the vector BG, which is reinforced by the right-hand rule thumb direction in the diagram.
>
> Given that the MG ˆk moment and line BG lie in a 2-D plane, you could even use a 45◦right triangle instead of a dot product to find the component of MG which lies along line BG.
>
> ![[c82-050.webp|508]]
>
> Not all problems have simple geometry where you can form a right triangle to perform a dot product, but this process demonstrates the two-step combination of a cross and a dot product to find a moment about a line.

## 4.5 Couples

> [!sec]- Read 4.5
> ![[c82-051.webp|508]]
>
> The moments we have considered so far were all caused by single forces producing rotation about a moment center. In this section, we will consider another type of moment, called a couple.
>
> A couple consists of two parallel forces, equal in magnitude, opposite in direction, and non-coincident. Couples are special because the pair of forces always cancel each other, which means that a couple produces a rotational effect but never translation. For this reason, couples are sometimes referred to as “pure moments.” The strength of the rotational effect is called the moment of the couple or the couple-moment.
>
> When a single force causes a moment about a point, the magnitude depends on the magnitude of the force and the location of the point. In contrast, the moment of a couple is the same at every point and only depends on the magnitude of the opposite forces and the distance between them.
>
> For example, consider the interactive where two equal and opposite forces with different lines of action form a couple. The moment of this couple is found by summing the moments of the two forces about an arbitrary moment center A, applying positive or negative signs for each term according to the right-hand rule. The moment of the couple is always
>
> M = Fd⊥ (4.5.1)
>
> where d⊥is the perpendicular distance between the lines of action of the forces.
>
> ![[c82-052.webp|508]]
>
> *Figure 4.5.1 Moment of a couple.*
>
> In two dimensions, couples are represented by a curved arrow indicating the direction of the rotational effect. Following the right-hand rule, the value will be positive if the moment is counterclockwise and negative if it is clockwise. In three dimensions, a couple is represented by a normal vector arrow.
>
> When adding moments to find the total or resultant moment, you must include couple-moments as well the r × F moments. In equation form, we could express this as:
>
> ΣMP = Σ(r × F) + Σ(Mcouple)
>
> ![[c82-053.webp|508]]
>
> In this section, we have shown that couples produce the same moment at every point on the body. This means that the external effect of couples is location independent. Because the moment of a couple is location independent, the moment vector is not bound to any particular point and for this reason is a free vector. We will learn in Chapter 8 that moving a couple around on a rigid body

## 4.6 Equivalent Transformations

> [!sec]- Read 4.6
> ![[c82-054.webp|508]]
>
> An equivalent transformation occurs when a loading on an object is replaced with another loading that has the same external effect on the object. By external effect, we mean the response of the body that we can see from the outside, with no consideration of what happens to it internally. If the object is a free body, the external effect would be translation and rotation. In statics, since objects are not accelerating, the external effect really means the reactions at the supports required to maintain equilibrium. The external effects will be exactly the same before and after an equivalent transformation.
>
> Equivalent transformation permits us to swap out one set of forces with another one without changing the fundamental physics of the situation. This is usually done to simplify or clarify the situation, or to give you an alternate way to think about, understand, and solve a mechanics problem.
>
> You already know several equivalent transformations, although we have not used this terminology before. Here are some transformations you applied before.
>
> **Vector Addition.** When you add forces together using the rules of vector addition, you are performing an equivalent transformation. You can swap out two or more components and replace them with a single equivalent resultant force.
>
> Any number of concurrent forces can be added together to produce a single resultant force. By definition, the lines of action of concurrent forces all intersect at a common point. The resultant must be placed at this intersection point for the replacement to be equivalent. This is because before and after the replacement, the moment about the intersection point is zero. If the resultant was placed somewhere else, that would not be true.
>
> **Replacing a Force with its Component.** Resolving forces into components is also an equivalent transformation, as it is the inverse operation of vector addition. The components are usually orthogonal and in the coordinate directions, or in a given plane and perpendicular to it, but any combination of force components that add to the original force is equivalent.
>
> ![[c82-055.webp|508]]
>
> *Figure 4.6.1 Equivalent transformations of vectors*
>
> F = F1 + F2 = (F; θ) = ⟨F cos θ, F sin θ⟩.
>
> The effects of the force in the x, y, and (in three dimensions the z) directions remain the same, and by Varignon’s theorem, we know that the moment these forces make about any point will also be the same.
>
> An interesting special case occurs when two forces are equal and opposite and have the same line of action. When these are added together, they cancel out, so replacing these two forces with nothing is an equivalent transformation. The opposite is true as well, so you can make two equal and opposite forces spontaneously appear at a point if you wish.
>
> ![[c82-056.webp|508]]
>
> external effect on the body. This implies that there may be some other effects that are not the same. As you will see in Chapter 8, we sometimes need to consider internal forces and moments. These are the forces inside a body that hold all the parts of the object to each other, otherwise, it would break apart and fail. Although the external effects are the same for all equivalent systems, the internal forces depend on the specifics of how the loads are applied.
>
> Let’s imagine that you have gone off-roading and have managed to get your Jeep stuck in the mud. You have two basic options to get it out: you can pull it out using the winch on the front bumper, or you can ask your friend to push you out with his truck. Both methods (assuming that they apply forces with the same magnitude, direction, and line of action) are statically equivalent, and both will equally move your vehicle forward.
>
> The difference is what might happen to your vehicle. With one method, there’s a danger that you will rip your front bumper off, with the other you might damage your rear bumper. These are the internal effects, and they depend on where the equivalent force is applied. These forces are necessary to maintain rigidity and hold the parts of the body together.
>
> **Sliding a force along its line of action.** Sliding a force along its line of action is an equivalent transformation because sliding a force does not change its magnitude, direction or the perpendicular distance from the line of action to any point, so the moments it creates do not change either. This transformation is called the “Principle of Transmissibility”.
>
> ![[c82-057.webp|508]]
>
> *Figure 4.6.3 Sliding a vector along its line of action*
>
> **Replacing a couple with couple-moment or vice-versa.** A couple, defined as “two equal and opposite forces with different lines of action,” produces a pure turning action that is equivalent to a concentrated moment, called the couple-moment. Couples and couple-moments have no translational effect. Couple-moments are free vectors, which means that they are not bound to any point. Their external effect is on the entire body and is the same regardless of where it is applied.
>
> This means that you are free to swap out a couple for its couple-moment, or swap a couple-moment for a couple that has the same moment, and you may put the replacement anywhere on you please and it will still be equivalent.
>
> The diagram shows a series of equivalent transformations of a couple.
>
> ![[c82-058.webp|508]]
>
> *Figure 4.6.4 Equivalent transformations of couples*
>
> Concentrated moments are free vectors, which you may draw the circular arrow anywhere you like on the body. In other words, moving a concentrated moment from one point to another is an equivalent transformation. Remember, this equivalence only applies to the external effects. What happens inside the body definitely does depend on the specific point where the moment is applied.
>
> **Adding moments to produce a resultant moment.** If more than one couple-moment or concentrated moment acts on an object, the situation may be simplified by adding them together to produce one resultant moment,MR. The standard rules of vector addition apply.
>
> In two-dimensional problems, moments are either clockwise or counterclockwise, so they may be considered scalar values and added algebraically. Give counterclockwise moments a positive sign and clockwise moments a negative sign according to the right-hand rule sign convention. If this is done, the sign of the resultant moment will indicate the direction of the net moment. You can use the right-hand rule to establish the direction of the moment vector, which will point into or out of the page.
>
> ![[c82-059.webp|508]]
>
> By observation, this is a counterclockwise moment, as is M2. M1 is clockwise. Summing the scalar magnitudes gives the resultant moment. The signs of the terms are assigned according to the sign convention: positive if counterclockwise, negative if clockwise.
>
> **Resolving a moment into components.** For three-dimensional moment vectors, another potential equivalent transformation is to resolve a moment vector into components. These may be orthogonal components in the x, y, and z directions, or components in a plane and perpendicular to it, or components in some other rotated coordinate system.

## 4.7 Statically Equivalent Systems

> [!sec]- Read 4.7
> ![[c82-060.webp|508]]
>
> A loading system is a combination of load forces and moments that act on an object. It can be as simple as a single force, or as complex as a three-dimensional combination of many force and moment vectors.
>
> You will see that any loading systems may be replaced with a simpler statically equivalent system consisting of one resultant force at a specific point and one resultant moment by performing a series of equivalent transformations. Force system resultants provide a convenient representation for complex force interactions at engineering connections that we will rely on later in a variety of contexts. For now, we will focus on the details of reducing a system to a single force and couple.
>
> Depending on the original loading system, the resultant force, the resultant moment, or both may be zero. If they are both zero, it indicates that the object is in equilibrium under this load condition. If they are non-zero, the supports will need to provide an equal and opposite reaction to put the object into equilibrium.
>
> The resultant force acting on a system, R, can be found from adding the individual forces, Fi, such that
>
> ![[c82-061.webp|199]]
>
> The resultant moment, MO, about a point O, can be found from adding all of the moments M, about that point, including both r × F moments and concentrated moments.
>
> ![[c82-062.webp|229]]
>
> It is often more convenient to work with the scalar components of the resultant vectors since they separate the effects in the three coordinate directions.
>
> ![[c82-063.webp|265]]
>
> ![[c82-064.webp|508]]
>
> *Figure 4.7.1 Statically equivalent systems*
>
> **Force-Couple Systems.** One transformation you might want to make is to move a force to another location. While sliding a force along its line of action is fine, moving a force to another point changes its line of action and thus its rotational effect on the object, so moving a force to a new line of action is not an equivalent transformation.
>
> Consider the cantilever beam below. In diagram (a), the load P is at the end of the beam, and in (b) it has been moved to the center. The external effects are shown in (c) and (d). Although the vertical reaction force is the P in both cases, the reaction moment at point O is 2Pℓin the first case and Pℓin the second.
>
> ![[c82-065.webp|508]]
>
> *Figure 4.7.2 Moving a force is not an equivalent transformation*
>
> You can move a force to a new line of action in an equivalent fashion if you add a “compensatory couple” to undo the effect of changing the line of action.
>
> This can be accomplished with a series of individual equivalent transformations as shown in the diagram below. To move P to another location, first add two equal and opposite forces where you want the force to be, as in (b). Then recognize the couple you have formed (c), and replace it with an equivalent couple-moment. The result of this process is the equivalent force-couple system shown in diagram (d), which is statically equivalent to the original situation in (a).
>
> ![[c82-066.webp|508]]
>
> *Figure 4.7.3 Equivalent Force-couple system*
>
> Evaluating the moment at point O was an arbitrary choice. Any other point would give the same result. For example, in the original situation (a) force P makes a clockwise moment M = Pℓabout the midpoint. When the force is moved to the center P creates no moment there, so a clockwise compensatory couple with a magnitude of Pℓmust be added to maintain equivalence. This is the same result as we found previously (d). The compensatory couple has been drawn centered around the midpoint, but this too is arbitrary because concentrated moments are free vectors and can be placed at any location.
>
> **Reduction of a complex system.** Any loading system can be reduced to a statically equivalent system consisting of single force and a single moment at a specified point with the following procedure:
>
> 1. Determine the resultant moment about the specified point by considering all forces and concentrated moments on the original system.
>
> 2. Determine the resultant force by adding all forces acting on the original system.
>
> 3. Determine the resultant moment about a point in the original system
>
> 4. Create the statically equivalent system by replacing all loads with the resultant force and the resultant moment at the selected point.
>
> ![[c82-067.webp|508]]
>
> ![[c82-068.webp|508]]
>
> *Figure 4.7.6*
>
> ![[c82-069.webp|508]]
>
> To create the equivalent system (b), the resultant force and resultant moment are placed at point A. The system in (b) can be further simplified to eliminate the moment at MA, by performing the process in reverse. In (c) we place the resultant force R a distance d away from point A such that the resultant moment around point A remains the same. This distance can be found using M = Fd.
>
> In this example, we started with two forces. We have found two different statically equivalent systems; one with a force and a couple, the other with a single force. This latter system is simpler than the original system.
>
> It is important to note that static equivalence applies to external effects only. When determining internal forces, such as the shear and bending moment discussed in Section 8.4 or when considering non-rigid bodies, the original loading system must be used.
>
> **Determining Equivalence.** Two complex loading systems are equivalent if they reduce to the same resultant force and the same resultant moment about any arbitrary point.
>
> Two loading systems are statically equivalent if
>
> - The resultant forces are the equal
>
> - The resultant moments about some point are equal
>
> This process is illustrated in the following example.
>
> ![[c82-070.webp|508]]
>
> ![[c82-071.webp|508]]
>
> *Figure 4.7.8*
>
> Evaluate the resultant force and resultant moment for each case and compare. We choose to evaluate the resultant moment about point A, though any other point would work.
>
> Systems (a) and (c) are statically equivalent since R and MA are the same in both cases. System (b) is not as its resultant moment is different than the other two.
>
> Any load system can be simplified to its resultant force R, and resultant couple M, acting at any arbitrary point O. There are four common special cases, which are worth highlighting individually.
>
> **Concurrent forces.** When all forces in a system are concurrent, the resultant moment about their common intersection point will always be zero. We then need only find the resultant force and place it at the point of intersection. The resultant moment about any other point is the moment of the resultant force R about that point.
>
> **Parallel forces.** When all forces in a system are parallel, the resultant force will act in this direction with a magnitude equal to the sum of the individual magnitudes. There will be no moment created about this axis, but we need to find the resultant moment about the other two rectangular axes. That is, if all forces act in the x direction, we need only find the resultant force in the x direction and the resultant moment about the y and z axes.
>
> **Coplanar forces.** When all forces in a system are coplanar we need only find the resultant force in this plane and the resultant moment about the axis perpendicular to this plane. That is, if all forces exist in the x-y plane, we need only to sum components in the x and y directions to find resultant force R, and use these to determine the resultant moment about the z axis. All two-dimensional problems fall into this category.
>
> **Wrench resultant.** A wrench resultant is a special case where the resultant moment acts around the axis of the resultant force. The directions of the resultant force vector and the resultant moment vector are the same.
>
> For example, if the resultant force is only in the x direction and the resultant moment acts only around the x axis, this is an example of a wrench resultant. An everyday example is a screwdriver, where both the resultant force and axis of rotation are in-line with the screwdriver. A wrench resultant is considered positive if the couple vector and force vector point in the same direction, and negative if they point in opposite directions.
>
> ![[c82-072.webp|509]]
>
> *Figure 4.7.9 Wrench Resultant*
>
> Any three-dimensional force-couple system may be reduced to an equivalent wrench resultant even if the resultant force and resultant moment do not initially form a wrench resultant.
>
> To find the equivalent wrench resultant:
>
> 1. First, find the resultant force R and resultant moment M at an arbitrary at arbitrary point, O. These need not act along the same axis.
>
> 2. Resolve the resultant moment into scalar components M∥and M⊥, parallel and perpendicular to the axis of the resultant force.
>
> 3. Eliminate M⊥by moving the resultant force away from point O by distance d = M⊥/R
>
> The simplified system consists of moment M∥and force R and acting distance d away from point O. Since R and M∥act along the same axis, the system has been reduced to a wrench resultant. Wrench resultants are the most general way to represent a complex force-couple system, but their utility is limited.

## 4.8 Exercises (Ch. 4)

> [!sec]- Read 4.8
> ![[c82-073.webp|239]]
>
> ![[c82-074.webp|107]]

> [!pagefoot]
> [[82 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
