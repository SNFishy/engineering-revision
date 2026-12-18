---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 85
page: "source"
field: "statics"
title: "85 Centroids and Centers of Gravity"
pdf_pages: [232, 291]
tags: ["oc/ch85", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 85"]]})
```

> [!tabs]
> **Source** [[85 Simple Notes|Simple]] [[85 Trainers|Trainers]] [[85 Derivations|Derivs]] [[85 Flashcards|Flashcards]] [[85 Practice Questions|Questions]] [[85 Exam Paper|Paper]] [[85 Definitions|Defs]] [[85 Equations|Eqns]] [[84 Source Notes|◀ 84]] [[86 Source Notes|86 ▶]]

# 85 · Centroids and Centers of Gravity

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 85, "strip": true})
```

> [!hero] Chapter 85 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 232–291 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 85, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 85})
```

> [!toc]- Contents · 12 sections
> [[#Introduction|Introduction]] [[#7.1 Weighted Averages|7.1]] [[#7.2 Center of Gravity|7.2]] [[#7.3 Center of Mass|7.3]] [[#7.4 Centroids|7.4]] [[#7.5 Centroids using Composite Parts|7.5]] [[#7.6 Average Value of a Function|7.6]] [[#7.7 Centroids using Integration|7.7]] [[#7.8 Distributed Loads|7.8]] [[#Distributed loads|Distributed loads]] [[#7.9 Fluid Statics|7.9]] [[#7.10 Exercises (Ch. 7)|7.10]]

## Introduction

> [!sec]- Read Introduction
> A centroid is the geometric center of a geometric object: a one-dimensional curve, a two-dimensional area or a three-dimensional volume. Centroids are useful for many situations in Statics and subsequent courses, including the analysis of distributed forces, beam bending, and shaft torsion.
>
> Two related concepts are the center of gravity, which is the average location of an object’s weight, and the center of mass which is the average location of an object’s mass. In many engineering situations, the centroid, center of mass, and center of gravity are all coincident. Because of this, these three terms are often used interchangeably without regard to their precise meanings.
>
> We consciously and subconsciously use centroids for many things in life and engineering, including:
>
> Keeping your body’s balance: Try standing up with your feet together and leaning your head and hips in front of your feet. You have just moved your body’s center of gravity out of line with the support of your feet.
>
> Computing the stability of objects in motion like cars, airplanes, and boats: By understanding how the center of gravity interacts with the accelerations caused by motion, we can compute safe speeds for sharp curves on a highway.
>
> Designing the structural support to balance the structure’s own weight and applied loadings on buildings, bridges, and dams: We design most large infrastructure not to move. To keep it from moving, we must understand how the structure’s weight, people, vehicles, wind, earth pressure, and water pressure balance with the structural supports.
>
> You probably have already developed a good intuition about centroids and centers of gravity based upon your life experience, and can roughly estimate their location when you look at an object or diagram. In this chapter you will learn to locate them precisely using two techniques: integration 7.7 and the method of composite parts 7.5.

## 7.1 Weighted Averages

> [!sec]- Read 7.1
> You certainly know how to find the average of several numbers by adding them up and dividing by the number of values, so for example the average of the first four positive integers is
>
> 1 + 2 + 3 + 4 4 = 2.5
>
> More formally, if a is a set with n elements then the average, or mean, value is n . (7.1.1)
>
> ![[c85-001.webp|211]]
>
> This average is also called the arithmetic mean. When calculating an arithmetic mean, each number is equally important when evaluating the average. The overbar symbol is often used to indicate that a quantity is a mean value.
>
> In situations where some values are more important than others, we use a weighted average. A familiar example is your grade point average. Your GPA is calculated by weighting your grade for each class by the credits for that class, then dividing by the total credits you have taken. The credit values are called the weighting factors.
>
> In general terms a weighted average is
>
> ![[c85-002.webp|73]]
>
> Where ai are the values we are averaging and wi are the corresponding weighting factors. The weighting factors may be different for each item being averaged, so wi is the weighting factor for value ai. In this book we will not write the limits on the sums, and understand that the intent is always to sum over all the values. Notice that if the weighting factors are all identical, they can be factored out of the sums so the weighted average and the arithmetic mean will be the same.
>
> Weighted averaging is used to find centroids, centers of gravity and centers of mass, the subject of this chapter. All three are points located at the “center” the object, but the meaning of “center” depends on the weighting factors. Area or volume are the factors used for centroids, weight for center of gravity, and mass for center of mass.
>
> ![[c85-003.webp|508]]
>
> The mechanics syllabus says that there are two exams worth 25% each, homework is 10%, and the final is worth 40%. You have a 40 on the first exam, a 80 on the second exam, and your homework grade is 90. What do you have to earn on the final exam to get a 70 in the class?
>
> ![[c85-004.webp|508]]

## 7.2 Center of Gravity

> [!sec]- Read 7.2
> So far in this book we have always taken the weight of an object to act at a point at its center. This is the center of gravity: the point where all of an object’s weight may be concentrated and still have the same external effect on the body. In this chapter we will learn to actually locate this point.
>
> We will indicate the center of gravity with a circle with black and white quadrants, and call its coordinates (¯x, ¯y) or (¯x, ¯y, ¯z). This point represents the average location of all the particles which make up the body.
>
> ![[c85-005.webp|509]]
>
> The center of gravity of a body is fixed with respect to the body, but the coordinates depend on the choice of coordinate system. For example, in Figure 7.2.1 the center of gravity of the block is at its geometric center meaning that ¯x and ¯y are positive, but if the block is moved to the left of the y axis, or the coordinate system is translated to the right of the block, ¯x would then become negative.
>
> *Figure 7.2.1 Location of the centroid, measured from the origin.*
>
> Lets explore the center of gravity of a familiar object. Take a pencil and try to balance it on your finger. How do you decide where to place it? You likely supported it roughly in the middle, then adjusted it until it balanced. You found the point where the moments of the weights on either side of your finger were in equilibrium.
>
> Let’s develop this balanced moment idea mathematically. Assume that the two halves of the pencil have known weights acting at points 1 and 2. How could we replace the two weights with a single statically equivalent force? Recall from Section 4.7 that statically equivalent systems produce the same external effect on the object —the net force on the object, and the net moment about any point don’t change. An upward force at this point will support the pencil without tipping.
>
> To be equivalent, the total weight must equal the total weight of the parts. W = W1 + W2. Common sense also tells us that W will act somewhere between W1 and W2.
>
> ![[c85-006.webp|511]]
>
> *Figure 7.2.2 (a) Side view of a pencil representing each half as a particle. (b) A force diagram showing the weights of the two particles. (c) An equivalent system consisting of a single weight acting at the pencil’s center of gravity.*
>
> Next, let’s do the mathematical equivalent of sliding your finger back and forth until a balance point is located. Pick any point O to be the origin, then calculate the total moment about O due to the two weights.
>
> The sum of moments around point O can be written as:
>
> ![[c85-007.webp|164]]
>
> Notice that the moment of both forces are clockwise around point O, so the signs are negative according to the right-hand rule. We want a single equivalent force acting at the (unknown) center of gravity. Call the distance from the origin to the center of gravity ¯x.
>
> ¯x represents the mean distance of the weight, mass, or area depending on the context of the problem. We are evaluating weights in this problem, so ¯x represents the distance from O to the center of gravity.
>
> The sum of moments around point O for the equivalent system can be written as: X
>
> The moment of total weight W is also clockwise around point O, so the sign of moment will also be negative according to the right-hand rule. Since the two representation are equivalent we can equate them and solve for ¯x.
>
> ![[c85-008.webp|152]]
>
> This result is exactly in the form of (7.1.2) where the value being averaged is distance x and the weighting factor is the weight of part Wi and the result is the mean distance ¯x.
>
> The pencil was made up of two halves, but this equation can easily be extended n discrete parts. The resulting general definition of the centroidal coordinate ¯x is:
>
> ![[c85-009.webp|77]]
>
> Wi is the weight of part i,
>
> ¯xi is the x coordinate of the center of gravity of element i, and
>
> P is understood to mean “sum all parts” so there is no need to write
>
> The numerator is the first moment of force which is literally a moment of force as we defined it in Chapter 3. The denominator is the sum of the weights of the pieces, which is the weight of the whole object. We will soon also see first moments of mass and first moments of area and in Chapter 10, we will introduce second moments, which are the integral of some quantity like area, multiplied by a distance squared.
>
> We treated the pencil as a one-dimensional object, so this discussion focused on ¯x. There are similar formula for the other dimensions as well
>
> ![[c85-010.webp|77]]
>
> ![[c85-011.webp|75]]
>
> ![[c85-012.webp|75]]
>
> . (7.2.2)
>
> In words, these equations say distance to CG = sum of first moments of weight
>
> They apply to any object which can be divided into discrete parts, and they produce the coordinates of the object’s center of gravity.
>
> ![[c85-013.webp|508]]
>
> Can you explain why the center of gravity of a symmetrical object will always fall on the axis of symmetry? Answer. If the object is symmetrical, every subpart on the positive side of the axis of symmetry will be balanced by an identical part on the negative side. The first moment for the entire shape about the axis will sum to zero, meaning that
>
> ![[c85-014.webp|508]]
>
> ![[c85-015.webp|508]]
>
> **Solution** . The center of gravity of the system is the point where the total weight can be considered to act. The total weight is W = ΣWi = 90 N, and it acts at the point where it produces the same total moment as the individual weights. In other words, it is an equivalent system. The moment comparison may be taken about any point, so for convenience we choose the origin. Let xi represent the x-coordinates of the individual weights, and ¯x represent the x-coordinate of the center of gravity. For both systems to be equivalent:
>
> If the origin was moved to the right-hand box, the center of gravity would not change; however, the coordinate of the center of gravity would be different. The distance to the center of gravity from the new origin would be:

## 7.3 Center of Mass

> [!sec]- Read 7.3
> The center of mass is the mean location of the mass of an object, and is related to the center of gravity by Newton’s Second Law because where g is the local strength of the gravitational field. In this course you may take g = 9.81 m/s2 in the SI system, or g = 32.2 ft/s2 in the US customary system as reasonable approximations for objects on the surface of the earth.
>
> Substituting mi gi = Wi in (7.2.2) gives the equations for the center of mass.
>
> ![[c85-016.webp|97]]
>
> ![[c85-017.webp|95]]
>
> ![[c85-018.webp|192]]
>
> By our assumption that g is constant on the surface of the earth, gi can be factored out of the sums and drops out of the equation completely.
>
> ![[c85-019.webp|76]]
>
> ![[c85-020.webp|74]]
>
> ![[c85-021.webp|74]]
>
> . (7.3.2)
>
> These equations give the coordinates of the center of mass. The numerator contains the first moment of mass, and the denominator contains the total mass of the object. As long as the assumption that g is constant is valid, the center of mass and the center of gravity are identical points and the two terms may be used interchangeably.

## 7.4 Centroids

> [!sec]- Read 7.4
> ![[c85-022.webp|508]]
>
> A centroid is a weighted average like the center of gravity, but weighted with a geometric property like area or volume, and not a physical property like weight or mass. This means that centroids are properties of pure shapes, not physical objects. They represent the coordinates of the “middle” of the shape.
>
> The defining equations for centroids are similar to the equations for Centers of Gravity (7.2.2) but with volume used as the weighting factor for threedimensional shapes
>
> ![[c85-023.webp|72]]
>
> ![[c85-024.webp|70]]
>
> ![[c85-025.webp|70]]
>
> , (7.4.1)
>
> and area for two-dimensional shapes
>
> ![[c85-026.webp|73]]
>
> ![[c85-027.webp|74]]
>
> . (7.4.2)
>
> We will see how to use these equations on complex shapes later in this chapter, but centroids of some simple shapes can be easily found using symmetry.
>
> If the shape has an axis of symmetry, every point on one side of the axis is mirrored by another point equidistant on the other side. One has a positive distance from the axis, and the other is the same distance away in the negative direction. These two points will add to zero the numerator, as will every other point making up the shape, and the first moment will be zero. This means that the centroid must lie along the line of symmetry if there is one. If a shape has multiple symmetry lines, then the centroid must exist at their intersection.
>
> ![[c85-028.webp|508]]
>
> *Figure 7.4.1 Centroids lie upon axes of symmetry.*
>
> Since rectangles, circles, cubes, spheres, etc. have multiple lines of symmetry, their centroids must be exactly in the center as we would expect.
>
> ![[c85-029.webp|508]]
>
> ![[c85-030.webp|508]]
>
> **Solution** . The cross section is symmetrical about both a vertical and horizontal centerline. The centroid is at the intersection, in the middle. The coordinates are measured from the origin, in the bottom left of the diagram.
>
> #### 7.4.1 Properties of Common Shapes
>
> We will learn how to find centroids of other shapes in Section 7.7 using inte- gration, but in the mean time several common shapes are recorded in the table below. This information in this table will be needed in the next section.
>
> ![[c85-031.webp|509]]
>
> In this table, all centroids are measured from the indicated origin. You must make the appropriate adjustments when the origin of your coordinate system is located elsewhere.
>
> #### 7.4.2 Relations between Centroids and Center of Gravity
>
> The equations we have been discussing (7.2.2), (7.3.1), (7.4.1) and (7.4.2) are all variations on the general weighted average formula (7.1.2).
>
> ![[c85-032.webp|73]]
>
> Here ai represents the distance in one of the coordinate directions such as x, ¯a is the mean distance in the a direction to the ‘middle’ of the whole object, and w is the weighting factor. The only difference between them is the choice of weighting factor. For center of gravity, the weighting factor is the weight, for center of mass, it is the mass, for three dimensional centroids it is the volume, and for two dimensional centroids it is area.
>
> ![[c85-033.webp|513]]
>
> *Figure 7.4.5 Plate with variable thickness t, divided into many volume elements Vi.*
>
> In the most general case, all of these terms might depend on the position of the part, but if any are constant they can be factored out and simplify the formulas.
>
> For a homogeneous flat plate with uniform thickness, like a piece of plywood, the density, thickness and g are all constant so
>
> ![[c85-034.webp|455]]
>
> The two dimensional centroid equations are suﬀicient to find the center of gravity of a three dimensional object.

## 7.5 Centroids using Composite Parts

> [!sec]- Read 7.5
> ![[c85-035.webp|508]]
>
> In this section we will discuss how to find centroids of two-dimensional shapes by first dividing them into pieces with known properties, and then combining the pieces to find the centroid of the original shape. This method will work when the geometric properties of all the sub-shapes are known or can be easily determined. If the shape can’t be decomposed this way, perhaps because it has a curved boundary, you will need to use integration to find the centroid. Integration will be covered in Section 7.7.
>
> For convenience, the properties of several common shapes can be found here.
>
> #### 7.5.1 Composite Parts Method
>
> The equations we will use for this approach are
>
> ![[c85-036.webp|79]]
>
> ![[c85-037.webp|77]]
>
> ¯x, and ¯y are the coordinates of the centroid of the entire shape.
>
> Ai is the area of composite part i.
>
> ¯xi, and ¯yi are the coordinates of the centroid of composite part i.
>
> The steps to finding a centroid using the composite parts method are:
>
> 1. Break the overall shape into simpler parts.
>
> 2. Collect the areas and centroid coordinates, and
>
> 3. Apply (7.5.1) to combine to find the coordinates of the centroid of the original shape.
>
> ![[c85-038.webp|496]]
>
> The centroid of the whole shape is found by applying (7.5.1)
>
> ![[c85-039.webp|79]]
>
> ![[c85-040.webp|77]]
>
> P(5)(18) + (1)(14)
>
> ¯x = (1.5)(18) + (3.5)(14)
>
> 18 + 14 ¯y =
>
> 18 + 14 ¯x = 2.375 in ¯y = 3.25 in
>
> For more complex shapes, the usual practice is to set up a table to organize the information needed to calculate the centroid, as we will now show. The process can be broken into three steps.
>
> 1. Break the overall shape into simpler parts.
>
> We begin with a sketch of the shape and establish a coordinate system. It is critical that all measurements are made from a common origin, and the results will be measured from this origin as well. A careful choice of origin can simplify the problem, so give it some thought.
>
> Then divide the shape into several simpler shapes. The sub-shapes may include holes, which are treated as negative areas. You must know how to calculate the area and locate the centroid of any sub-shape you use.
>
> Consider the complex shape below.
>
> ![[c85-041.webp|242]]
>
> There are often several ways to divide a shape, but it’s best to use as few parts as possible to minimize your computations and opportunities for error. For example, you could choose to break this shape into either a 5 cm × 4 cm rectangle, a 6 cm × 4 cm right triangle, and an r = 1.5 cm circular hole, or a large 11 cm × 4 cm rectangle, an r = 1.5 cm circular hole, and a 6 cm × 4 cm right triangle subtracted from the large rectangle.
>
> ![[c85-042.webp|330]]
>
> ![[c85-043.webp|330]]
>
> Both options will give the same results, and in this case there is no particular advantage to one choice over the other. However, it would be silly and unnecessary to break this into more than three parts, and it would not be a good idea to divide this into a trapezoid minus a hole, unless you know geometric properties of a trapezoid, which are not available in Subsection 7.4.1. Be sure your sub-shapes don’t overlap and don’t get counted more than once.
>
> 2. Collect the areas and centroid coordinates.
>
> Once the complex shape has been divided into parts, the next step is to determine the area and centroidal coordinates for each part. You can use the properties in Subsection 7.4.1 for rectangles, triangles, circles, semicircles and quarter circles but you will need to use integration if other shapes are involved. Any holes or removed shapes should be treated as negative areas.
>
> Record the information you gather in a table like the one below. The table should include a row containing column headings and units, one row for each part, and a summary row. The first column identifies the part — by number or sketch, the second contains the areas, and the third and fourth contains the centroidal coordinates of the parts.
>
> ![[c85-044.webp|85]]
>
> Ai¯yi [cm3] 1 20 2.5 2 50 40 2 12 7 4/3 84 16 3 −2.25 π 3 2 -6.75 π -4.5π Σ 24.93 — — 112.8 41.86
>
> The last two columns of the table contain the first moments of area Qx = Ai¯yi and Qy = Ai¯xi, and are easily filled in by multiplying the values in columns two to four. Be sure to attend to positive and negative signs when multiplying. Note that the moment of area with respect to the x axis uses the distance from the x axis, which is ¯yi, and vice-versa.
>
> The final row of the table are total values, calculated by summing the entries for Ai, Qx and Qy, so for example the total area of the shape is
>
> ![[c85-045.webp|195]]
>
> Don’t sum columns three or four, since P ¯xi and P ¯yi are meaningless.
>
> 3. Combine the pieces to find the overall centroid.
>
> After you have filled in the whole table, you can find the coordinates of the centroid by applying (7.5.1) with the summary values from the last row.
>
> A = 112.8
>
> ![[c85-046.webp|111]]
>
> A = 41.86
>
> Finally, plot the centroid (¯x, ¯y) on the diagram. If you have made a calculation error it will usually be obvious, because the centroid location won’t “feel right.”
>
> The next interactive shows a composite shape consisting of a large rectangle with a smaller rectangle subtracted. You can change the location and size of the rectangles by moving the red points. Use this to visualize how the centroids of the whole is related to the centroid of the parts. Note that for objects divided into two pieces, the centroid of the whole always falls on the line connecting the centroids of the parts.
>
> ![[c85-047.webp|546]]
>
> *Figure 7.5.1 Centroid of Composite Rectangles*
>
> ![[c85-048.webp|536]]
>
> *Figure 7.5.2 Centroid of a body consisting of a rectangle, triangle and a circular hole.*
>
> #### 7.5.2 Centroids of 3D objects
>
> ![[c85-049.webp|508]]
>
> The centroid of a three-dimensional volume is found similarly to two-dimensional centroids, but with volume used instead of area for the weighting factor. The centroid of a volume and the center of mass or gravity for a homogenous solid are identical.
>
> ![[c85-050.webp|75]]
>
> ![[c85-051.webp|74]]
>
> ![[c85-052.webp|123]]
>
> ¯x, ¯y, and ¯z are the coordinates of the centroid of the overall volume. Vi is the volume of composite part i.
>
> ¯xi, ¯yi, and ¯yi is the coordinates of the centroid of composite part i.
>
> Many three-dimensional shapes are just prismatic extrusions of the shapes. The volume of a prism is the product of the cross-sectional area and the length of the prism and is easily calculated. For example, the volume of a circular cylinder with radius r and length l is V = π r2 l.
>
> If the density varies for each part of a composite solid, we can find the center of mass by dividing the first moment of mass by the total mass. You can also compute the center of gravity by replacing the mass terms in the equations below with weight terms.
>
> ![[c85-053.webp|81]]
>
> ![[c85-054.webp|79]]
>
> ![[c85-055.webp|79]]
>
> Here mi is the mass of composite part i.
>
> You must always use the same weighting factor (area, volume, mass, weight, etc) in both the numerator and denominator of the center of area/volume/mass/ weight equations.
>
> ![[c85-056.webp|508]]
>
> A composite solid consists of a rectangular block of lightweight concrete and a triangular wedge of steel with dimensions as shown. The rectangular block has a 2 ft radius circular hole, centered and drilled through its full depth, perpendicular to the front and back faces.
>
> Wi ¯zi [ ft·lb] block 216 125 27000 -3 2 4.5 -81000 54000 121500 hole -50.27 125 -6283 -3 2 6 18850 -12566 -37699 wedge 12 493 5916 -4 4.67 1 -23664 27608 5916 26633 -85814 69042 89717

## 7.6 Average Value of a Function

> [!sec]- Read 7.6
> The weighted average technique discussed in (7.1.2) are a fine for averaging several discrete values, but what do we do if we need to find the average of an infinite number of values or values which change continuously?
>
> Consider a function y = f(x) over some interval from a to b. How can we find the average value ¯y of the function over that interval? To understand what is meant by the average value of a function, look at the interactive below. There, the function f(x) is the red curve, and which you can change if you like. The blue dots a and b mark the beginning and end of the interval and are also adjustable.
>
> The area under this curve between a and b is shaded with gray, and we can find it using a definite integral
>
> ![[c85-057.webp|71]]
>
> The blue hatched rectangle has the same area as the gray shaded region, and because the areas are the same, the height of the rectangle ¯y, is the average value of f(x).
>
> ![[c85-058.webp|573]]
>
> *Figure 7.6.1 The average value of a function between a and b.*
>
> With this in mind, we can calculate the average value of f(x) by equating the area under the curve with the area of the rectangle and solving for ¯y.
>
> ![[c85-059.webp|140]]
>
> ![[c85-060.webp|101]]
>
> (b −a) and since
>
> This is a weighted average like (7.1.2) but instead of summing n discrete values, we integrate of an infinite number of infinitesimal values. f(x) is the value being averaged and the weighting function is dx.
>
> This approach is true for any choice of weighting function. To find ¯x for a two dimensional area, the value to be averaged is x and the weighting function is dA, so replacing dx with dA and xi with x,
>
> ![[c85-061.webp|169]]
>
> ![[c85-062.webp|74]]
>
> In other words, to transform a discrete summation to an equivalent continuous integral form you:
>
> 1. Replace the summation with integration, Σ ⇒∫.
>
> 2. Replace the discrete weighting factor with the corresponding differential element,    
>
> ![[c85-063.webp|142]]
>
> 3. Rename the value being averaged to eliminate the index i. We often use el as a subscript when referring to a differential element.
>
> The two-dimensional centroid equations (7.5.1) become,
>
> ![[c85-064.webp|379]]
>
> , and in the same way the center of gravity equations become
>
> ![[c85-065.webp|508]]
>
> How far is it from the earth to the sun? Answer. 92,958,412 miles Solution. Siri says that “The average distance from the earth to the sun is 92,958,412 miles.” That’s a pretty exact answer. What does it mean, exactly? From what point on the earth to what point on the sun? If the earth and sun were perfect spheres, we could use the distance between their centroids. With more information about shape and density, we could find their centers of mass and measure between those points.
>
> ![[c85-066.webp|508]]
>
> The bigger problem is that this distance changes continuously as the earth revolves around the sun. How can we find an average value for something which is continuously changing? We need to use the methods described here, integrating the distance as a

## 7.7 Centroids using Integration

> [!sec]- Read 7.7
> ![[c85-067.webp|508]]
>
> In this section we will use the integral form of (7.4.2) to find the centroids of non-homogenous objects or shapes with curved boundaries.
>
> ![[c85-068.webp|356]]
>
> dA (7.7.1)
>
> With the integral equations we are mathematically breaking up a shape into an infinite number of infinitesimally small pieces and adding them together by integrating. This powerful method is conceptually identical to the discrete sums we introduced first.
>
> #### 7.7.1 Integration Process
>
> Determining the centroid of a area using integration involves finding weighted average values ¯x and ¯y, by evaluating these three integrals,
>
> ![[c85-069.webp|315]]
>
> ¯xel dA (7.7.2)
>
> - dA is a differential bit of area called the element.
>
> - A is the total area enclosed by the shape, and is found by evaluating the first integral.
>
> - ¯xel and ¯yel are the coordinates of the centroid of the element. These are frequently functions of x or y, not constant values.
>
> - Qx and Qy are the First moments of Area with respect to the x and y axis.
>
> The procedure for finding centroids with integration can be broken into three steps:
>
> 1. Set up the integrals.
>
> Usually this is the hardest step.
>
> You should always begin by drawing a sketch of the problem and reviewing the given information.
>
> You will need to understand the boundaries of the shape, which may be lines or functions. You may need to know some math facts, like the definition of slope, or the equation of a line or parabola. A bounding function may be given as a function of x, but you want it as a function of y, or vice-versa or it may have a constant which you will need to determine.
>
> You will need to choose an element of area dA. There are several choices available, including vertical strips, horizontal strips, or square elements; or in polar coordinates, rings, wedges or squares. There really is no right or wrong choice; they will all work, but one may make the integration easier than another. The best choice depends on the nature of the problem, and it takes some experience to predict which it will be.
>
> ![[c85-070.webp|471]]
>
> *Figure 7.7.1 Differential Elements of Area*
>
> The two most common choices for differential elements are:
>
> - Square elements and double integrals. If you choose an infinitesimal square element dA = dx dy, you must integrate twice, over x and over y between the appropriate integration limits. The position of the element typically designated (x, y).
>
> - Rectangular elements and single integrals. If you choose rectangular strips you eliminate the need to integrate twice. You may select a vertical element with a different width dx, and a height extending from the lower to the upper bound, or a horizontal strip with a differential height dy and a width extending from the left to the right boundaries. Either way, you only integrate once to cover the enclosed area.
>
> When finding the area enclosed by a single function y = f(x), and the x and y axes (x, y) represents a point on the function and dA = y dx for vertical strips, or dA = x dy for horizontal strips.
>
> You must find expressions for the area dA and centroid of the element (¯xel, ¯yel) in terms of the bounding functions. This is how we turn an integral over an area into a definite integral which can be integrated.
>
> When you have established all these items, you can substitute them into
>
> (7.7.2) and proceed to the integration step.
>
> 2. Solve the integrals.
>
> This step is pure mathematics.
>
> Here are some tips if you are doing integration “by hand”. Be neat, work carefully, and check your work as you go along. Use proper mathematics notation: don’t lose the differential dx or dy before the integration step, and don’t include it afterwords. Don’t forget to use equals signs between steps. Simplify as you go and don’t substitute numbers or other constants too soon. Pay attention to units: Area A should have units of [length]2 and the first moments of area Qx and Qy should have units of [length]3. If your units aren’t consistent, then you have made a mistake.
>
> 3. Evaluate the centroid.
>
> After you have evaluated the integrals you will have expressions or values for A, Qx, and Qy. All that remains is to substitute these into the defining equations for ¯x and ¯y and simplify. Notice the Qx goes into the ¯y equation, and vice-versa.
>
> ![[c85-071.webp|219]]
>
> Finally, plot the centroid at (¯x, ¯y) on your sketch and decide if your answer makes sense for area.
>
> ![[c85-072.webp|508]]
>
> dA is just an area, but an extremely tiny one! It’s an example of an differential quantity—also called an infinitesimal. A differential quantity is a value which is as close to zero as it can possibly be without actually being zero. You can think of its value as 1 ∞. Integration is the process of adding up an infinite number of infinitesimal quantities. Some other differential quantities we will see in statics are dx, dy and dz, which are infinitesimal increments of distance; dV , which is a differential volume; dW, a differential weight; dm, a differential mass, and so on. Any product involving a differential quantity is itself a differential quantity, so if the area of a vertical strip is given by dA = y dx then, even though height y is a real number, the area is a differential because dx is differential. If you like, you can pronounce the d as “the little bit of” so dA = y dx reads “The little bit of area is the height y times a little bit of x.” and A =
>
> ![[c85-073.webp|508]]
>
> #### 7.7.2 Area of a General Spandrel
>
> In this section we will use the integration process describe above to calculate the area of the general spandrel shown in Figure 7.7.3. A spandrel is the area between a curve and a rectangular frame. This is a general spandrel because the curve is defined by the function y = kxn, where n is not specified. If n = 0 the function is constant, if n = 1 then it is a straight line, n = 2 it’s a parabola, etc. You can change the slider in the interactive below to see the effect of different values of n.
>
> ![[c85-074.webp|520]]
>
> *Figure 7.7.3 A general spandrel of the form y = kxn.*
>
> Begin by identifying the bounding functions. From the diagram, we see that the boundaries are the function, the x axis and, the vertical line x = b. The function y = kxn has a constant k which has not been specified, but which is not arbitrary. The diagram indicates that the function passes through the origin and point (a, b), and there is only one value of k which will cause this. We can find k by substituting a and b into the function for x and y then solving for it.
>
> ![[c85-075.webp|50]]
>
> Next, choose a differential area. For this problem a vertical strip works well. A vertical strip has a width dx, and extends from the bottom boundary to the top boundary. Any point on the curve is (x, y) and a point directly below it on the x axis is (x, 0). This means that the height of the strip is (y −0) = y and the area of the strip is (base × height), so
>
> The limits on the integral are from x = 0 on the left to x = a on the right since we are integrating with respect to x.
>
> With these details established, the next step is to set up and evaluate the integral A =
>
> ![[c85-076.webp|66]]
>
> 0 y dx. This is the familiar formula from calculus for the area under a curve. Proceeding with the integration
>
> ![[c85-077.webp|301]]
>
> A = ab n + 1 (result)
>
> This result is not a number, but a general formula for the area under a curve in terms of a, b, and n. Explore with the interactive, and notice for instance that when n = 0, the shape is a rectangle and A = ab; when n = 1 the shape is a triangle and the A = ab/2; when n = 2 the shape is a parabola and A = ab/3 etc. This single formula gives the equation for the area under a whole family of curves.
>
> ![[c85-078.webp|508]]
>
> ¯xel dA is the distance weighted area as measured from a desired axis. The distance term ¯xel is the distance from the desired axis to the centroid of each differential element of area, dA.
>
> ![[c85-079.webp|508]]
>
> The interactive below compares horizontal and vertical strips for a shape bounded by the parabola y2 = x and the diagonal line y = x −2. Horizontal strips are a better choice in this case, because the left and right boundaries are easy to express as functions of y. If vertical strips are chosen, the parabola must be expressed as two different functions of x, and two integrals are needed to cover the area, the first from x = 0 to x = 1, and the second from x = 1 to x = 4.
>
> ![[c85-080.webp|526]]
>
> *Figure 7.7.5 Function demonstrating good and bad choices of differential elements.*
>
> #### 7.7.3 Examples
>
> This section contains several examples of finding centroids by integration, starting with very simple shapes and getting progressively more diﬀicult. All the examples include interactive diagrams to help you visualize the integration process, and to see how dA is related to x or y.
>
> The first two examples are a rectangle and a triangle evaluated three different ways: with vertical strips, horizontal strips, and using double integration. The different approaches produce identical results, as you would expect. You should try to decide which method is easiest for a particular situation.
>
> ![[c85-081.webp|508]]
>
> *Figure 7.7.7*
>
> ![[c85-082.webp|508]]
>
> **Solution 1** . This solution demonstrates solving integrals using vertical rectangular strips. Set the slider on the diagram to h dx to see a representative element.
>
> x run from x = 0 at the left to x = b on the right. For a rectangle, both 0 and h are constants, but in other situations, ¯yel and the left or right limits may be functions of x.
>
> Unsurprisingly, we learn that the area of a rectangle is base times height. Since the area formula is well known, it was not really necessary to solve the first integral. Note that A has units of [length]2, and Qx and Qy have units of [length]3.
>
> ![[c85-083.webp|508]]
>
> **Solution 2** . This solution demonstrates solving integrals using horizontal rectangular strips. Set the slider on the diagram to b dy to see a representative element.
>
> ![[c85-084.webp|508]]
>
> **Solution 3** . This solution demonstrates solving integrals using square elements and double integrals. Set the slider on the diagram to dx dy to see a representative element.
>
> to x. The limits on the first integral are y = 0 to h and x = 0 to b on the second. For a rectangle, both b and h are constants. In other situations, the upper or lower limits may be functions of x or y.
>
> ![[c85-085.webp|508]]
>
> ![[c85-086.webp|508]]
>
> ![[c85-087.webp|508]]
>
> *Figure 7.7.9*
>
> **Solution 1** . This solution demonstrates finding the centroid of the triangle using vertical strips dA = y dx. Set the slider on the diagram to y dx to see a representative element.
>
> Substitute dA, ¯xel, and ¯yel into (7.7.2) and integrate. In contrast to the rectangle example both dA and ¯yel are functions of x, and will have to be integrated accordingly.
>
> ![[c85-088.webp|508]]
>
> Since the area formula is well known, it would have been more efficient to skip the first integral. Note that A has units of [length]2, and Qx and Qy have units of [length]3.
>
> **Solution 2** . This solution demonstrates solving integrals using horizontal rectangular strips. Set the slider on the diagram to (b −x) dy to see a representative element.
>
> ![[c85-089.webp|508]]
>
> A common student mistake is to use dA = x dy, and ¯xel = x/2. These would be correct if you were looking for the properties of the area to the left of the curve.
>
> Substitute dA, ¯xel, and ¯yel into the definitions of Qx and Qy and integrate. The results are the same as we found using vertical strips. There in no need to evaluate A =
>
> It makes solving these integrals easier if you avoid prematurely substituting in the function for x and if you factor out constants whenever possible. Here it x = g(y) was not substituted until the fourth line.
>
> ![[c85-090.webp|508]]
>
> **Solution 3** . This solution demonstrates solving integrals using square elements and double integrals. Set the slider on the diagram to dx dy or dy dx to see a representative element.
>
> correctly, since the limits on the inside integral are functions of the variable of integration of the outside integral. The inside integral essentially stacks the elements into strips and the outside integral adds all the strips to cover the area.
>
> Choosing to express dA as dy dx means that the integral over y will be conducted first. The limits on the inside integral are from y = 0 to y = f(x). Then, the limits on the outside integral are from x = 0 to x = b.
>
> Using dA = dx dy would reverse the order of integration, so the inside integral’s limits would be from x = g(y) to x = b, and the limits on the outside integral would be y = 0 to y = h. Either choice will give the same results —if you don’t make any errors!
>
> ![[c85-091.webp|508]]
>
> The next two examples involve areas with functions for both boundaries,
>
> ![[c85-092.webp|508]]
>
> Find the coordinates of the centroid of a parabolic spandrel bounded by the y axis, a horizontal line passing through the point (a, b), and a parabola with a vertex at the origin and passing through the same point. a and b
>
> ![[c85-093.webp|508]]
>
> *Figure 7.7.11*
>
> Determining the bounding functions and setting up the integrals is usually the most diﬀicult part of problems like this. Begin by drawing and labeling a sketch of the situation.
>
> example we choose to use vertical strips, which you can see if you tick show strips in the interactive above. Horizontal strips dA = x dy would give the same result, but you would need to define the equation for the parabola in terms of y.
>
> Determining the equation of the parabola and expressing it in terms of x and any known constants is a critical step. You should remember from algebra that the general equation of parabola with a vertex at the origin is y = kx2, where k is a constant which determines the shape of the parabola. If k > 0, the parabola opens upward and if k < 0, the parabola opens downward.
>
> ![[c85-094.webp|535]]
>
> To perform the integrations, express the area and centroidal coordinates of the element in terms of the points at the top and bottom of the strip. The area of the strip is its height times its base, so
>
> For vertical strips, the bottom is at (x, y) on the parabola, and the top is directly above at (x, b). The strip has a differential width dx. The centroid of the strip is located at its midpoint and the coordinates are found by averaging the x and y coordinates of the points at the top and bottom.
>
> ![[c85-095.webp|538]]
>
> ![[c85-096.webp|508]]
>
> ![[c85-097.webp|508]]
>
> *Figure 7.7.13*
>
> **Solution 1** . This solution demonstrates finding the centroid of the area between two functions using vertical strips dA = y dx. Set the slider on the diagram to h dx to see a representative element.
>
> Substitute dA, ¯xel, and ¯yel into (7.7.2) and integrate. In contrast to the rectangle example both dA and ¯yel are functions of x, and will have to be integrated accordingly.
>
> ![[c85-098.webp|508]]
>
> **Solution 2** . This solution demonstrates finding the centroid of the area between two functions using vertical strips dA = y dx. Set the slider on the diagram to h dx to see a representative element.
>
> ![[c85-099.webp|508]]
>
> Substitute dA, ¯xel, and ¯yel into (7.7.2) and integrate. In contrast to the rectangle example both dA and ¯yel are functions of x, and will have to be integrated accordingly.
>
> ![[c85-100.webp|531]]
>
> *Figure 7.7.15*
>
> ![[c85-101.webp|508]]
>
> Normally this involves evaluating three integrals but as you will see, we can take some shortcuts in this problem. Otherwise we will follow the same procedure as before.
>
> Divide the semi-circle into ”rectangular” differential elements of area dA, as shown in the interactive when you select Show element. This shape is not really a rectangle, but in the limit as dρ and dθ approach zero, it doesn’t make any difference.
>
> This is because each element of area to the right of the y axis is balanced by a corresponding element the same distance the left which cancel each other out in the sum.
>
> ![[c85-102.webp|508]]

## 7.8 Distributed Loads

> [!sec]- Read 7.8
> ![[c85-103.webp|508]]

## Distributed loads

> [!sec]- Read Distributed loads
> are forces which are spread out over a length, area, or volume. Most real-world loads are distributed, including the weight of building materials and the force of wind, water, or earth pushing on a surface. Pressure, load, weight density and stress are all names commonly used for distributed loads. Distributed load is a force per unit length or force per unit area depicted with a series of force vectors joined together at the top, and will be designated as w(x) to indicate that the distributed loading is a function of x.
>
> For example, although a shelf of books could be treated as a collection of individual forces, it is more common and convenient to represent the weight of the books as a uniformly distributed load. A uniformly distributed load is a load which has the same value everywhere, i.e.w(x) = C, a constant.
>
> ![[c85-104.webp|508]]
>
> *Figure 7.8.1 A shelf of books with various weights.*
>
> *Figure 7.8.2 Each book represented as an individual weight*
>
> ![[c85-105.webp|508]]
>
> *Figure 7.8.3 All the books represented as a distributed load.*
>
> We can use the computational tools discussed in the previous chapters to handle distributed loads if we first convert them to equivalent point forces. This equivalent replacement must be the resultant of the distributed loading, as discussed in Section 4.7. Recall that this resultant force has the same external effect on the object as the original system of forces did.
>
> To be equivalent, the point force must have a:
>
> - Magnitude equal to the area or volume under the distributed load function.
>
> - Line of action that passes through the centroid of the distributed load distribution.
>
> The next two sections will explore how to find the magnitude and location of the equivalent point force for a distributed load.
>
> #### 7.8.1 Equivalent Magnitude
>
> The magnitude of the distributed load of the books is the total weight of the books divided by the length of the shelf
>
> ![[c85-106.webp|85]]
>
> It represents the average book weight per unit length. Similarly, the total weight of the books is equal to the value of the distributed load times the length of the shelf or total weight = weight length × length of shelf
>
> This total load is simply the area under the curve w(x), and has units of force. If the loading function is not uniform, integration may be necessary to find the area.
>
> ![[c85-107.webp|508]]
>
> ![[c85-108.webp|508]]
>
> The total weight is the area under the load intensity diagram, which in this case is a rectangle. So, a 6 m bookshelf covered with paperbacks would have to support
>
> #### 7.8.2 Equivalent Location
>
> To use a distributed load in an equilibrium problem, you must know the equivalent magnitude to sum the forces, and also know the position or line of action to sum the moments.
>
> The line of action of the equivalent force acts through the centroid of area under the load intensity curve. For a rectangular loading, the centroid is in the center. We know the vertical and horizontal coordinates of this centroid, but since the equivalent point force’s line of action is vertical and we can slide a force along its line of action, the vertical coordinate of the centroid is not important in this context.
>
> Similarly, for a triangular distributed load — also called a uniformly varying load— the magnitude of the equivalent force is the area of the triangle, bh/2 and the line of action passes through the centroid of the triangle. The horizontal distance from the larger end of the triangle to the centroid is ¯x = b/3.
>
> Essentially, we’re finding the balance point so that the moment of the force to the left of the centroid is the same as the moment of the force to the right.
>
> The examples below will illustrate how you can combine the computation of both the magnitude and location of the equivalent point force for a series of distributed loads.
>
> ![[c85-109.webp|508]]
>
> **Solution** . The equivalent load is the ‘area’ under the triangular load intensity curve and it acts straight down at the centroid of the triangle. This triangular loading has a 6 ft base and a10 lb/ft height so
>
> Distributed loads may be any geometric shape or defined by a mathematical function. If the load is a combination of common shapes, use the properties of the shapes to find the magnitude and location of the equivalent point force using the methods of Section 7.5. If the distributed load is defined by a mathematical function, integrate to find their area using the methods of Section 7.7.
>
> A few things to note:
>
> - You can include the distributed load or the equivalent point force on your free-body diagram, but not both!
>
> - Since you’re calculating an area, you can divide the area up into any shapes you find convenient. So, if you don’t recall the area of a trapezoid off the top of your head, break it up into a rectangle and a triangle.
>
> #### 7.8.3 Distributed Load Applications
>
> Once you convert distributed loads to the resultant point force, you can solve problem in the same manner that you have other problems in previous chapters of this book. Note that while the resultant forces are externally equivalent to the distributed loads, they are not internally equivalent, as will be shown Chapter 8.
>
> ![[c85-110.webp|508]]
>
> ![[c85-111.webp|508]]
>
> ![[c85-112.webp|508]]
>
> **Solution** . Start by drawing a free-body diagram of the beam with the two distributed loads replaced with equivalent concentrated loads. The two distributed loads are (10 in)(12 lb/in) = 120 lb each.

## 7.9 Fluid Statics

> [!sec]- Read 7.9
> ![[c85-113.webp|508]]
>
> Pressure is the term used for a force distributed over an area
>
> A. (7.9.1)
>
> We will consider the effect of fluid pressure on underwater surfaces, including slanted or curved objects. In all cases we will simply ask the question: what is the pressure at each point and how does it change along the surface?
>
> Pressure can be measured in two different ways
>
> - Absolute pressure is the pressure measured above an absolute or perfect vacuum. The absolute pressure of the surrounding atmosphere is approximately 101.3 kPa or 14.7 lb/in2, and a perfect vacuum is 0 psi or 0 kPa.
>
> - Gage pressure is the pressure indicated by a standard pressure gage. The gage reads zero when exposed directly to the atmosphere, positive when the pressure is higher than atmospheric pressure, and negative pressure indicates a vacuum. In effect, pressure gages ignores the pressure of the atmosphere which surrounds us.
>
> We will use gage pressure for the remainder of the chapter. Commonly used pressure units include:
>
> - 1 pascals (Pa) = 1 N/m2
>
> - 1 kilopascal (kPa) = 1000 N/m2
>
> - 1 pound per square inch (psi) = lb/in2
>
> - 1 kip per square inch (ksi) = 1000 lb/in2
>
> - 1 pound per square foot (psf) = 1 lb/ft2
>
> #### 7.9.1 Principles of Fluid Statics
>
> A fluid, like water or air exerts a pressure on its surroundings. This pressure applies a distributed load on surfaces surrounding the fluid, like the face of a dam, an irrigation control gate, a teakettle, or the drum of a steam boiler.
>
> When you dive underwater, the pressure you feel in your ears increases with depth. At the surface, the gage pressure is zero no matter which unit system you use. As you descend, the fluid pressure P increases with depth according to the equation
>
> P = ρgh, (7.9.2)
>
> - ρ is the density of a fluid,
>
> - g is gravitational acceleration, and
>
> - h is the height of fluid above the point of interest.
>
> Since fluid pressure increases linearly with depth, it behaves as a distributed load which increases linearly from 0 at the surface to ρgh at depth h, acting normal to the surface. The pressure can be replaced with an equivalent force acting through the centroid of the triangular loading, with a magnitude equal to the triangular area. The pressure on horizontal surfaces is constant, and it is normal to all surfaces.
>
> ![[c85-114.webp|510]]
>
> *Figure 7.9.1 Pressure on submerged surfaces.*
>
> Some points to remember when solving fluid pressure problems.
>
> 1. The pressure due to the fluid always acts perpendicular the surface.
>
> 2. A particle underwater will feel the same pressure from all directions.
>
> 3. Pressure increases linearly with depth. P = ρgh
>
> 4. P = ρgh assumes a constant density and thus is valid only for incompressible fluids like water or oil, but not for compressible fluids like air.
>
> 5. In English units, specific weight γ is often used instead of density ρ to describe fluids. Specific weight is the weight per unit volume of a substance, while density is its mass per unit volume. The two properties are related by γ = ρg. The specific weight of freshwater at room temperature is about 62.4 lb/ft3.
>
> 6. Gage pressure is the pressure above the surrounding atmospheric pressure. Atmospheric pressure is approximately 14.7 lb/in2 or 101.3 kPa, but since this pressure acts on everything equally and from all directions, the pressure scale can be offset to make the pressure of the surroundings 0 lb/in2, gage.
>
> ![[c85-115.webp|508]]
>
> Does fluid pressure depend on the surface area of the container? For instance, is the pressure below the Atlantic Ocean less than the pressure below the Pacific Ocean since the Pacific is larger? Answer. No. Fluid pressure is a function of density and depth only, so the surface area of an ocean or tank is insignificant.
>
> ![[c85-116.webp|508]]
>
> #### 7.9.2 Fluid Statics Applications
>
> ![[c85-117.webp|508]]
>
> An aquarium tank has a 3 m × 1.5 m window AB for viewing the inhabitants. The tank contains water with density ρ = 1000 kg/m3. Find the force of the water on the window, and the location of the equivalent point load.
>
> ![[c85-118.webp|508]]
>
> This force may also be visualized as the volume of a trapezoidal prism with a 1.5 m depth into the page. The line of action of the equivalent force passes through the centroid of the trapezoid, which may be calculated using composite areas, see Section 7.5. Dividing the trapezoid into a triangle and a rectangle and measuring down from the surface of the tank, the distance to the equivalent force is
>
> ![[c85-119.webp|508]]
>
> **Solution** . Begin by drawing free-body diagram of the wall, showing the forces acting on it: the weight of the concrete Wc, acting at the center of gravity of the rectangular wall, the horizontal force F due to the mud, and the reaction components at A. Define symbol Dz for the unspecified length of the wall into the page.
>
> ![[c85-120.webp|508]]
>
> The horizontal force is caused by the hydraulic pressure of the mud on the submerged face of the wall. The pressure is a distributed load that increases linearly from zero at the surface to Pmax = ρm g h at depth h. Since the loading is triangular, the average pressure is one-half the maximum pressure, and the resulting force is:
>
> The wall will tip if the counter-clockwise moment due to F is greater than the clockwise moment caused by the concrete’s weight. By taking moments about point A, we can find the maximum allowable height of the mud, h. Note that the length of the dam and g appear on both sides and cancel out.
>
> ![[c85-121.webp|508]]
>
> **Solution** . For the gate to tip, the equivalent force of the water must act at or above A. That happens when the centroid of the load intensity diagram of the water is at or above A, so
>
> ![[c85-122.webp|508]]
>
> A gate at the end of a freshwater channel is fabricated from three 125 kg, 0.6 m×1 m rectangular steel plates. The gate is hinged at A and rests against a frictionless support at D. The depth of the water d is 0.75 m.
>
> **Solution** . A free-body diagram of a cross section of the gate is shown. For simplicity the thickness of the steel plates has been ignored. You should ensure that suﬀicient distances are provided to locate the loads. The easiest way to solve this is to apply the principle of transmissibility: slide the lower trapezoid left until it aligns with the upper triangle and makes a triangular loading with h = m(0.75).
>
> ![[c85-123.webp|508]]
>
> ![[c85-124.webp|508]]

## 7.10 Exercises (Ch. 7)

> [!sec]- Read 7.10
> ![[c85-125.webp|239]]
>
> ![[c85-126.webp|107]]

> [!pagefoot]
> [[85 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
