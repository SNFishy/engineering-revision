---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 88
page: "source"
field: "statics"
title: "88 Moments of Inertia"
pdf_pages: [370, 417]
tags: ["oc/ch88", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 88"]]})
```

> [!tabs]
> **Source** [[88 Simple Notes|Simple]] [[88 Trainers|Trainers]] [[88 Derivations|Derivs]] [[88 Flashcards|Flashcards]] [[88 Practice Questions|Questions]] [[88 Exam Paper|Paper]] [[88 Definitions|Defs]] [[88 Equations|Eqns]] [[87 Source Notes|◀ 87]] [[89 Source Notes|89 ▶]]

# 88 · Moments of Inertia

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 88, "strip": true})
```

> [!hero] Chapter 88 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 370–417 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 88, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 88})
```

> [!toc]- Contents · 10 sections
> [[#Introduction|Introduction]] [[#10.1 Integral Properties of Shapes|10.1]] [[#10.2 Moments of Inertia of Common Shapes|10.2]] [[#10.3 Parallel Axis Theorem|10.3]] [[#10.4 Composite Shapes|10.4]] [[#10.5 Polar Moment of Inertia|10.5]] [[#10.6 Radius of Gyration|10.6]] [[#10.7 Products of Inertia|10.7]] [[#10.8 Mass Moment of Inertia|10.8]] [[#10.9 Exercises (Ch. 10)|10.9]]

## Introduction

> [!sec]- Read Introduction
> Area moments of inertia are a measure of the distribution of a two-dimensional area around a particular axis. Fundamentally, the portions of a shape which are located farther from the axis have a greater affect than the parts which are closer. The primary application is in structural engineering and machine design where they are used to determine a structural member’s stiffness. Another application is in Fluid Mechanics where they are used to determine the effect of pressure on a submerged surface. We will use the symbol I for this property, along with a subscript to indicate the specific axis, so for example, Ix would indicate the “Area moment of inertia with respect to the x axis.”
>
> ![[c88-001.webp|508]]
>
> The mass moment of inertia you learned about in Physics is not the same as the area moment of inertia in Statics! This can be confusing since both are commonly shortened to “moment of inertia” and both use the same symbol, I. They have different units however, and the intended moment of inertia can easily be determined from context or with a unit analysis.

## 10.1 Integral Properties of Shapes

> [!sec]- Read 10.1
> ![[c88-002.webp|508]]
>
> As you know, two dimensional shapes like rectangles and circles have properties such as area, perimeter, and centroid. These are purely geometric properties since they belong to the shape alone, in contrast to physical properties like weight and mass which belong to real physical objects.
>
> In this section we introduce several new geometric properties useful in engineering including the Area Moment of Inertia.
>
> The integral properties of shapes, along with the names and symbols commonly used to represent them are given in the table below. You are already familiar with area from Geometry and the first moment of area from Chapter 7. The remaining properties are the subject of this chapter. They all have a similar form, and can be evaluated using similar integration techniques.
>
> ![[c88-003.webp|636]]
>
> *Figure 10.1.1 Definitions for area properties*
>
> This interactive diagram defines the terms which apply to all of the property definitions below. It shows a generic plane area A, divided into differential elements dA = dx dy. The differential element dA is an infinitesimally tiny rectangle centered about point (x, y), which can range over the entire area. The distances to the element from the y axis, the x axis and the origin are designated x, y, and r respectively. The centroid of the entire area is located at (¯x, ¯y).
>
> Definition Name More Information dA Area Subsection 7.7.2 y dA First Moment of Area (with respect to the x axis) Chapter 7
>
> ![[c88-004.webp|54]]
>
> ![[c88-005.webp|53]]
>
> x dA First Moment of Area (with respect to the y axis) Chapter 7
>
> Second Moment of Area, or Moment of Inertia (with respect to the x axis)
>
> ![[c88-006.webp|89]]
>
> Second Moment of Area, or Moment of Inertia (with respect to the y axis)
>
> ![[c88-007.webp|89]]
>
> ![[c88-008.webp|52]]
>
> r2 dA Polar Moment of Inertia Section 10.5 x y dA Product of Inertia Section 10.7
>
> ![[c88-009.webp|54]]
>
> All of these properties are defined as integrals over an area A. These integrals may be evaluated by double-integrating over x and y in Cartesian coordinates or r and θ in polar coordinates. They can also be evaluated using single integration using the methods demonstrated in Subsection 10.2.2.
>
> None of these integrals can be evaluated until a specific shape is chosen. When shape has been specified, the bounding functions and integration limits can be determined and only then may the integral be solved using appropriate integration techniques. If the shape is specified in general terms, say a rectangle with base b and height h, then the result of the integration will be a formula for the property applicable to all similar shapes.
>
> #### 10.1.1 Area
>
> The total area of a shape is found by integrating the differential elements of area over the entire shape.
>
> dA. (10.1.1)
>
> The limit on this integral is indicated with an A to indicate that the integration is carried out over the entire area. The resulting value will have units of [length]2 and does not depend on the position of the shape on the coordinate plane.
>
> Since the area formulas for common shapes are well known, you only need to use integration in uncommon situations.
>
> #### 10.1.2 First Moment of Area
>
> The first moment of area, which was introduced in Chapter 7, is defined by these two equations.
>
> ![[c88-010.webp|252]]
>
> x dA (10.1.2)
>
> and has units of [length]3.
>
> The first moment of area with respect to an axis is a measure of the distribution of the shape about an axis. It depends on the shape and also its location on the coordinate plain. Portions of area on the negative side of the selected axis make the first moment smaller, while areas on the positive side make it larger. If the shape’s centroid is located exactly on the axis, the integral will sum to zero because the contributions of area above and below the axis cancel each other.
>
> The average value of the first moment of area is found by is found by dividing the first moment by the area of the shape, and the result indicates the distance from the axis to centroid of the shape.
>
> ![[c88-011.webp|79]]
>
> ![[c88-012.webp|74]]
>
> #### 10.1.3 Moment of Inertia
>
> The area moment of inertia, the subject of this chapter, is defined by these two equations.
>
> ![[c88-013.webp|247]]
>
> x2 dA (10.1.3)
>
> and has units of [length]4.
>
> As you can see, these equations are similar to the equations for the first moment of area (10.1.2), except that the distance terms x and y are now squared. In recognition of the similarity, the area moments of inertia are also known as the second moments of area. We will use the terms moment of inertia and second moment interchangeably. These two quantities are sometimes designated as rectangular moments of inertia to distinguish them from the polar moment of inertia described in the next section.
>
> Like the first moment, the second moment of area provides a measure of the distribution of area around an axis, but in this case the distance to each element is squared. This gives increased importance to portions of the area which are far from the axis. Squaring the distance means that identical elements on opposite sides of the axis both contribute to the sum rather than cancel each other out as they do in the first moment. As a result, the moment of inertia is always a positive quantity.
>
> Two identical shapes can have completely different moments of inertia, depending on how the shape is distributed around the axis. A shape with most of its area close to the axis has a smaller moment of inertia than the same shape would if its area was distributed farther from the axis. This is a non-linear effect, because when the distance term is doubled, the contribution of that element to the sum increases fourfold.
>
> ![[c88-014.webp|508]]
>
> **Answer** . From smallest to largest: IB < IA < IC. Solution. Although the areas of all three triangles are the same, triangle B has area on both sides of the y axis and relatively close to it, and so has the smallest moment of inertia, while triangle C has the most of its area far from the y axis which makes its moment of inertia largest. For parallel axes, the minimum moment of inertia will be about an axis passing through the centroid, and when axis B is centroidal IC = 3IA = 9IB.
>
> Moving a shape away from the axis (or moving the axis away from the shape) increases its moment of inertia, and moving it closer to the axis decreases it, until it crosses to the other side of the axis, and then its moment of inertia will begin to increase again.
>
> The minimum moment of inertia occurs when the centroid of the shape falls on the axis. When this occurs, the moment of inertia is called the centroidal moment of inertia. A bar over the symbol I is used to indicate that a moment of inertia is centroidal. So for example, ¯Ix and ¯Iy represent the “centroidal moment of inertia with respect to the x axis” and the “the centroidal moment of inertia with respect to the y axis.” The bar in this case does not mean that moment of inertia is a vector quantity. Note that a shape can have multiple centroidal moments of inertia, because more than one axis can pass through the centroid of a shape. In this text, we will only the vertical and horizontal axes, but they are not the only possibilities.
>
> The centroidal moment of inertia is particularly important. We will see in (10.3.1) that if we know a shape’s centroidal moment of inertia for some axis direction, it is a simple process to calculate the moment of inertia of the shape about any other parallel axis. The moment of inertia is used in Mechanics of Materials to find stress and deflection in beams and to determine the load which will cause a column to buckle.
>
> We stated earlier that the centroidal moment of inertia is the minimum moment of inertia, but by this we mean, the minimum moment of inertia for a particular axis direction, for example horizontal. Other centroidal axes may have a different moment of inertia, either larger or smaller than the moment of inertia about a horizontal centroidal axis. The centroidal axes which have the absolute minimum and maximum moment of inertia are called the principle axes. The principle axes are not necessarily horizontal and vertical.
>
> ![[c88-015.webp|508]]
>
> To get a feel for how moment of inertia affects engineering design, find a ruler, a yardstick, or something similar: long with a rectangular cross section. Try to bend the ruler both when it’s flat and also when it’s turned on edge. You will find that bending the ruler around the x axis while it’s flat is easy compared to bending it the other way, around the z axis. Why is it easier to bend the ruler one way than the other? It’s the same object, made of the same material either way. The answer has to due with the moment of inertia, and how it relates to the bending axis.
>
> ![[c88-016.webp|508]]
>
> *Figure 10.1.4 Bending a ruler.*
>
> As engineers we are not satisfied with merely knowing that it’s harder to bend a ruler one way than the other, we’d like to know how much harder? For a 1/8 in thick ruler that is 1 in tall, the bending resistance about the z axis is over 20 times more than the bending resistance the other way, about the x axis. To further see how the moment of inertia comes into play, consider the curvature caused by applying opposing moments to the ends of a beam such as your ruler. You will cause it to bend into an arc of a circle of some radius. A curious engineer would like to know how the curvature of the beam is related to the applied moment, the geometry, and the physical properties of the beam.
>
> *Figure 10.1.5 Beam of length L which is being bent by opposing couplemoments to an arc with angle θ.*
>
> ![[c88-017.webp|508]]
>
> Since E and I are in the numerator and L is in the denominator, a longer beam is more flexible and larger values of E or I make the beam stiffer. With those properties fixed, angle θ is directly proportional to the moment
>
> M. The sag, or deflection, of a beam when supporting a load is also related to these factors, and the placement of the load as well. For example, if a beam is loaded with a concentrated force P at its center its maximum deflection δmax will occur at the midpoint, with
>
> #### 10.1.4 Polar Moment of Inertia
>
> The polar moment of inertia is defined as r2 dA (10.1.5)
>
> ![[c88-018.webp|52]]
>
> and has units of [length]4.
>
> The polar moment of inertia is a another measure of the distribution of an area but, in this case, about a point at the origin rather than about an axis. One important application of this value is to quantify the resistance of a shaft to torsion or twisting due to the shape of its cross-section.
>
> ![[c88-019.webp|508]]
>
> The squared distance in the polar moment of inertia formula is the distance from the z axis, so it would seem reasonable to name the polar moment Iz to be consistent with Ix and Iy, which use distances from the x and y axes. Instead engineers use the letter J to represent this quantity. Why?
>
> ![[c88-020.webp|508]]
>
> *Figure 10.1.7 In-plane and out-of-plane rotation of element dA about the x, y and z axes.*
>
> If areas only existed in the x-y plane, this would be fine, but the real world is three-dimensional, so Iz must be reserved to use with areas in the x-z or y-z plane. As shown in the interactive, the rectangular moment of inertia I involves rotating element dA about out-of-plane around an in-plain axis, and the polar moment J involves rotating the element in-plane around a perpendicular axis. The two quantities represent fundamentally different things.
>
> #### 10.1.5 Product of Inertia
>
> The final property of interest is the product of inertia and it is defined as xy dA (10.1.6)
>
> ![[c88-021.webp|54]]
>
> where x and y are defined as in Figure 10.1.1. Like the others, the units associated with this quantity are [length]4. The name was chosen because the distance squared term in the integral is the product of the element’s coordinates. In contrast to the other area moments, which are always positive, the product of inertia can be a positive, negative or zero.

## 10.2 Moments of Inertia of Common Shapes

> [!sec]- Read 10.2
> In following sections we will use the integral definitions of moment of inertia (10.1.3) to find the moments of inertia of five common shapes: rectangle, triangle, circle, semi-circle, and quarter-circle with respect to a specified axis. The integration techniques demonstrated can be used to find the moment of inertia of any two-dimensional shape about any desired axis.
>
> Moments of inertia depend on both the shape, and the axis. Pay attention to the placement of the axis with respect to the shape, because if the axis is located elsewhere or oriented differently, the results will be different.
>
> We will begin with the simplest case: the moment of inertia of a rectangle about a horizontal axis located at its base. This case arises frequently and is especially simple because the boundaries of the shape are all constants.
>
> #### 10.2.1 Moment of Inertia of a Rectangle
>
> Consider the (b×h) rectangle shown. This rectangle is oriented with its bottomleft corner at the origin and its upper-right corner at the point (b, h), where b and h are constants.
>
> What is the moment of inertia of this rectangle with respect to the x axis? To find the moment of inertia, divide the area into square differential elements dA at (x, y) where x and y can range over the entire rectangle and then evaluate the integral using double integration.
>
> The differential element dA has width dx and height dy, so
>
> ![[c88-022.webp|508]]
>
> *Figure 10.2.1 Rectangle divided into vertical and horizontal differential strips*
>
> It would seem like this is an insignificant difference, but the order of dx and dy in this expression determines the order of integration of the double integral. We will try both ways and see that the result is identical.
>
> First, we will evaluate (10.1.3) using dA = dx dy.
>
> If you are not familiar with double integration, briefly you can think of a double integral as two normal single integrals, one ‘inside’ and the other ‘outside,’ which are evaluated one at a time from the inside out. Our integral becomes
>
> ![[c88-023.webp|112]]
>
> ![[c88-024.webp|163]]
>
> The limits on double integrals are usually functions of x or y, but for this rectangle the limits are all constants. The bottom and top limits are y = 0 and y = h; the left and right limits are x = 0 and x = b. Note that the y2 term can be taken out of the inside integral, because in terms of x, it is constant.
>
> Inserting dx dy for dA and the limits into (10.1.3), and integrating starting with the inside integral gives
>
> ![[c88-025.webp|320]]
>
> Evaluating the limit gives the result
>
> ![[c88-026.webp|54]]
>
> 3 . (10.2.2)
>
> This is the formula for the moment of inertia of a rectangle about an axis passing through its base, and is worth remembering.
>
> ![[c88-027.webp|509]]
>
> This result means that the moment of inertia of the rectangle depends only on the dimensions of the base and height and has units [length]4. The height term is cubed and the base is not, which is unsurprising because the moment of inertia gives more importance to parts of the shape which are farther away from the axis. Doubling the width of the rectangle will double Ix but doubling the height will increase Ix eightfold. In all moment of inertia formulas, the dimension perpendicular to the axis is always cubed.
>
> ![[c88-028.webp|508]]
>
> Now, we will evaluate (10.1.3) using dA = dy dx which reverses the order of integration and means that the integral over y gets conducted first. Since the distance-squared term y2 is a function of y it remains inside the inside integral this time and the result of the inside integral is not an area as it was previously.
>
> Inserting dy dx for dA and the limits into (10.1.3), and integrating gives
>
> ![[c88-029.webp|133]]
>
> As before, the result is the moment of inertia of a rectangle with base b and height h, about an axis passing through its base. We have found that the moment of inertia of a rectangle about an axis through its base is (10.2.2), the same as before.
>
> The boxed quantity is the result of the inside integral times dx, and can be interpreted as the differential moment of inertia of a vertical strip about the x axis. This
>
> ![[c88-030.webp|496]]
>
> We will use these results to set up problems as a single integral which sum the moments of inertia of the differential strips which cover the area in Subsection 10.2.3.
>
> ![[c88-031.webp|508]]
>
> **Solution 1** . Following the same procedure as before, we divide the rectangle into square differential elements dA = dx dy and evaluate the double integral for Iy from (10.1.3) first by integrating over x, and then over y.
>
> The formula for Iy is the same as the formula as we found previously for Ix except that the base and height terms have reversed roles. Here, the horizontal dimension is cubed and the vertical dimension is the linear term. In all moment of inertia formulas, the dimension perpendicular to the axis is cubed. Solution 2. This solution demonstrates that the result is the same when the order of integration is reversed. This time we evaluate Iy by dividing
>
> ![[c88-032.webp|508]]
>
> Centroidal Moment of Inertia
>
> As discussed in Subsection 10.1.3, a moment of inertia about an axis passing through the area’s centroid is a Centroidal Moment of Inertia. The convention is to place a bar over the symbol I when the axis is centroidal.
>
> The following example finds the centroidal moment of inertia for a rectangle using integration.
>
> ![[c88-033.webp|508]]
>
> ![[c88-034.webp|508]]
>
> Notice that the centroidal moment of inertia of the rectangle is smaller than the corresponding moment of inertia about the baseline. The solution for ¯Iy′ is similar.
>
> ![[c88-035.webp|508]]
>
> To provide some context for area moments of inertia, let’s examine the internal forces in a elastic beam. Assume that some external load is causing an external bending moment which is opposed by the internal forces exposed at a cut. When an elastic beam is loaded from above, it will sag. Fibers on the top surface will compress and fibers on the bottom surface will stretch, while somewhere in between the fibers will neither stretch or compress. The points where the fibers are not deformed defines a transverse axis, called the neutral axis. The neutral axis passes through the centroid of the beam’s cross section. The change in length of the fibers are caused by internal compression and tension forces which increase linearly with distance from the neutral axis. The internal forces sum to zero in the horizontal direction, but they produce a net couple-moment which resists the external bending moment.
>
> *Figure 10.2.6 Internal forces in a beam caused by an external load.*
>
> Think about summing the internal moments about the neutral axis on the beam cut face. This moment at a point on the face increases with the square of the distance y of the point from the neutral axis because both the internal force and the moment arm are proportional to this distance.
>
> ![[c88-036.webp|508]]
>
> The appearance of y2 in this relationship is what connects a bending beam to the area moment of inertia. The shape of the beam’s cross-section determines how easily the beam bends. A beam with more material farther from the neutral axis will have a larger moment of inertia and be stiffer. Of course, the material of which the beam is made is also a factor, but it is independent of this geometrical factor.
>
> #### 10.2.2 Moment of Inertia of a Triangle
>
> We saw in the last section that when solving (10.1.3) the double integration could be conducted in either order, and that the result of completing the inside integral was a single integral. We will use these observations to optimize the process of finding moments of inertia for other shapes by avoiding double integration.
>
> The most straightforward approach is to use the definitions of the moment of inertia (10.1.3) along with strips parallel to the designated axis, i.e. horizontal strips when you want to find the moment of inertia about the x axis and vertical strips for the moment of inertia about the y axis.
>
> ![[c88-037.webp|508]]
>
> This approach only works if the bounding function can be described as a function of y and as a function of x, to enable integration with respect to x for the vertical strip, and with respect to y for the horizontal strip.
>
> ![[c88-038.webp|508]]
>
> ![[c88-039.webp|508]]
>
> By inspection we see that the a vertical strip extends from the x axis to the function so dA = y dx. Since vertical strips are parallel to the y axis we can find Iy by evaluating this integral with dA = y dx, and substituting h
>
> ![[c88-040.webp|508]]
>
> This is the moment of inertia of a right triangle about an axis passing through its base. By reversing the roles of b and h, we also now have the moment of inertia of a right triangle about an axis passing through its vertical side.
>
> #### 10.2.3 Moment of Inertia of a Differential Strip
>
> We saw in Subsection 10.2.2 that a straightforward way to find the moment of inertia using a single integration is to use strips which are parallel to the axis of interest, so use vertical strips to find Iy and horizontal strips to find Ix.
>
> This method requires expressing the bounding function both as a function of x and as a function of y: y = f(x) and x = g(y). There are many functions where converting from one form to the other is not easy.
>
> As an example, lets try finding Ix and Iy for the spandrel bounded by y = f(x) = x3 + x, the x axis, and x = 1.
>
> ![[c88-041.webp|508]]
>
> Finding Ix using horizontal strips is anything but easy. In fact, the integral that needs to be solved is this monstrosity
>
> ![[c88-042.webp|360]]
>
> . . . and then a miracle occurs
>
> ![[c88-043.webp|56]]
>
> Clearly, a better approach would be helpful. When using strips which are parallel to the axis of interest is impractical mathematically, the alternative is to use strips which are perpendicular to the axis.
>
> Applying our previous result (10.2.2) to a vertical strip with height h and infinitesimal width dx gives the strip’s differential moment of inertia. In most cases, h will be a function of x.
>
> ![[c88-044.webp|287]]
>
> 3 dx (10.2.5)
>
> . This is the same result that we saw previously (10.2.3) after integrating the inside integral for the moment of inertia of a rectangle.
>
> This result makes it much easier to find Ix for the spandrel that was nearly impossible to find with horizontal strips.
>
> ![[c88-045.webp|597]]
>
> The expression for dIx assumes that the vertical strip has a lower bound on the x axis. If this is not the case, then find the dIx for the area between the bounds by subtracting dIx for the rectangular element below the lower bound from dIx for the element from the x axis to the upper bound. A similar procedure can be used for horizontal strips.
>
> ![[c88-046.webp|508]]
>
> ![[c88-047.webp|508]]
>
> For vertical strips, which are perpendicular to the x axis, we will take subtract the moment of inertia of the area below y1 from the moment of inertia of the area below y2.
>
> #### 10.2.4 Circles, Semicircles, and Quarter-circles
>
> In this section, we will use polar coordinates and symmetry to find the moments of inertia of circles, semi-circles and quarter-circles.
>
> We will start by finding the polar moment of inertia of a circle with radius r, centered at the origin. You will recall from Subsection 10.1.4 that the polar moment of inertia is similar to the ordinary moment of inertia, except the distance squared term is the distance from the element to a point in the plane rather than the perpendicular distance to an axis, and it uses the symbol J with a subscript indicating the point.
>
> To take advantage of the geometry of a circle, we’ll divide the area into thin rings, as shown in the diagram, and define the distance from the origin to a point on the ring as ρ. The reason for using thin rings for dA is the same reason we used strips parallel to the axis of interest to find Ix and Iy; all points on the differential ring are the same distance from the origin, so we can find the moment of inertia using single integration.
>
> ![[c88-048.webp|508]]
>
> *Figure 10.2.9 Circle divided into differential rings*
>
> The differential area of a circular ring is the circumference of a circle of radius ρ times the thickness dρ.
>
> Adapting the basic formula for the polar moment of inertia (10.1.5) to our labels, and noting that limits of integration are from ρ = 0 to ρ = r, we get
>
> ![[c88-049.webp|452]]
>
> Proceeding with the integration,
>
> ![[c88-050.webp|121]]
>
> 2 (10.2.8)
>
> This is the polar moment of inertia of a circle about a point at its center. With this result, we can find the rectangular moments of inertia of circles, semi-circles and quarter circle simply. Noting that the polar moment of inertia of a shape is the sum of its rectangular moments of inertia Ix and Iy, these are equal to each other for a circle due to its symmetry. Therefore, by (10.5.2), which is easily proven,
>
> ![[c88-051.webp|508]]
>
> This is the moment of inertia of a circle about a vertical or horizontal axis passing through its center.
>
> A circle consists of two semi-circles above and below the x axis, so the moment of inertia of a semi-circle about a diameter on the x axis is just half of the moment of inertia of a whole circle. The moment of inertia about the vertical centerline is the same.
>
> ![[c88-052.webp|508]]
>
> Similarly, the moment of inertia of a quarter circle is half the moment of inertia of a semi-circle, so
>
> ![[c88-053.webp|508]]
>
> In these diagrams, the centroidal axes are red, and moments of inertia about centroidal axes are indicated by the overbar. We will see how to use the parallel axis theorem to find the centroidal moments of inertia for semi- and quartercircles in Section 10.3.
>
> #### 10.2.5 Summary of Integration Techniques
>
> Here is a summary of the alternate approaches to finding the moment of inertia of a shape using integration.
>
> You may choose to divide the shape into square differential elements to com- pute the moment of inertia using the fundamental definitions. The disadvantage of this approach is that you need to set up and compute a double integral. Identifying the correct limits on the integrals is often diﬀicult.
>
> If you would like to avoid double integration, you may use vertical or horizontal strips, but you must take care to apply the correct integral. If you use vertical strips to find Iy or horizontal strips to find Ix, then you can still use (10.1.3), but skip the double integration. When the entire strip is the same distance from the designated axis, integrating with a parallel strip is equivalent to performing the inside integration of (10.1.3).
>
> As we have seen, it can be diﬀicult to solve the bounding functions properly in terms of x or y to use parallel strips. In this case, you can use vertical strips to find Ix or horizontal strips to find Iy by integrating the differential moment of inertia of the strip as discussed in Subsection 10.2.3.
>
> ![[c88-054.webp|508]]

## 10.3 Parallel Axis Theorem

> [!sec]- Read 10.3
> The parallel axis theorem relates the moment of inertia of a shape about an arbitrary axis to its moment of inertia about a parallel centroidal axis.
>
> This theorem is particularly useful because if we know the centroidal moment of inertia of a shape, we can calculate its moment of inertia about any parallel axis by adding an appropriate correction factor. Alternately, if we know the moment of inertia about an axis, we can find the associated centroidal moment of inertia by subtracting the same factor.
>
> The centroidal moment of inertia of common shapes are well known, and readily available in tables of properties of shapes such as Subsection 10.3.2.
>
> #### 10.3.1 Derivation
>
> ![[c88-055.webp|204]]
>
> ![[c88-056.webp|280]]
>
> The diagram shows an arbitrary shape, and two parallel axes: the x′ axis, drawn in red, passes through the centroid of the shape at C, and the x axis, which is parallel and separated by a distance, d. The shape has area A, which is divided into square differential elements dA. The distance from the x axis to the element dA is y, and the distance from the x′ axis is y′.
>
> *Figure 10.3.1 Definitions for the parallel axis theorem.*
>
> The first is the value we are looking for, and the second is the centroidal moment of inertia of the shape. These two are related through the distance d, because y = d + y′. Substituting that relation into the first equation and expanding the binomial gives
>
> ![[c88-057.webp|253]]
>
> You should recognize these three integrals. The first is the centroidal moment of inertia of the shape ¯Ix′, and the third is the total area of the shape, A. The middle integral is Qx′, the first moment of area (10.1.2) with respect to the centroidal axis x′. So we have,
>
> ![[c88-058.webp|150]]
>
> Furthermore, Qx′ is exactly zero because the x′ axis passes through the centroid, meaning that elements of area above and below the centroidal axis exactly balance and cancel each other out. After dropping the middle term we get the version of the parallel axis theorem which you should remember,
>
> I = ¯I + Ad2. (10.3.1)
>
> The subscripts designating the x and x′ axes have been dropped because this equation is applicable to any direction of parallel axes, not specifically horizontal axes.
>
> This equation says that you find the moment of inertia of a shape about any axis by adding Ad2 to the parallel centroidal moment of inertia. You can consider the Ad2 term as ‘correction factor’ to account for the distance of the axis from the centroid. This term is always positive, so the centroidal moment of inertia is always the minimum moment of inertia for a particular axis direction.
>
> The next example show how the parallel axis theorem is typically used to find the moment of inertia of a shape about an axis, by using then centroidal moment of inertia formulas found in Subsection 10.3.2.
>
> ![[c88-059.webp|508]]
>
> The area of the ring is found by subtracting the area of the inner circle from the area of the outer circle. The centroidal moment of inertia is calculated similarly using (10.2.9). The distance between the y and y′ axis is available from the diagram. Inserting these values into the parallel axis theorem gives,
>
> ![[c88-060.webp|508]]
>
> It is interesting that the ‘correction factor’ is more than 20 times greater than the centroidal moment of inertia of the ring. This indicates the importance of the distance squared term on the moment of inertia of a shape.
>
> You may feel like the answer to this problem is “too big”. Large answers are normal in problems like this because the moment of inertia involves raising lengths the fourth power.
>
> If it really bothers you, you can convert the results from mm4 to m4, but then the number will probably feel “too small” to you. It’s best not to worry about it.
>
> The parallel axis theorem can also be used to find a centroidal moment of inertia when you already know the moment of inertia of a shape about another axis, by using the theorem ‘backwards’,
>
> ![[c88-061.webp|508]]
>
> ![[c88-062.webp|508]]
>
> ![[c88-063.webp|508]]
>
> ![[c88-064.webp|508]]
>
> This interactive allows you to change the location and size of the grey rectangle. Try to compute both the centroidal area moment of inertia ¯Ix′ and ¯Iy′ and the area moment of inertia about the system axes Ix and Iy
>
> ![[c88-065.webp|636]]
>
> *Figure 10.3.6 Moment of Inertia of a Rectangle*
>
> Use this interactive to practice computing the area moments of inertia of the semi-circle about the centroidal x′ axis, the bottom edge x′′, and the system x axis. You can change the location and size of the semicircle by moving the red points..
>
> *Figure 10.3.8 Moment of Inertia of a Semi-Circle*
>
> #### 10.3.2 Moments of Inertia Table
>
> This table summarizes the properties of the common shapes discussed previously.
>
> ![[c88-066.webp|508]]

## 10.4 Composite Shapes

> [!sec]- Read 10.4
> ![[c88-067.webp|508]]
>
> ![[c88-068.webp|508]]
>
> In this section we will find the moment of inertia of shapes formed by combining simple shapes like rectangles, triangles and circles much the same way we did to find centroids in Section 7.5.
>
> The procedure is to divide the complex shape into its sub shapes and then use the centroidal moment of inertia formulas from Subsection 10.3.2, along with the parallel axis theorem (10.3.1) to calculate the moments of inertia of parts, and finally combine them to find the moment of inertia of the original shape.
>
> #### 10.4.1 Composite Area Method
>
> For a composite shape made up of n subparts, the moment of inertia of the whole shape is the sum of the moments of inertia of the individual parts, however the moment of inertia of any holes are subtracted from the total of the positive areas.
>
> Moments of inertia are always calculated relative to a specific axis, so the moments of inertia of all the sub shapes must be calculated with respect to this same axis, which will usually involve applying the parallel axis theorem.
>
> ![[c88-069.webp|184]]
>
> i (10.4.1)
>
> The method is demonstrated in the following examples.
>
> ![[c88-070.webp|508]]
>
> You have three 24 ft long wooden 2×6’s and you want to nail them together them to make the stiffest possible beam. The stiffness of a beam is proportional to the moment of inertia of the beam’s cross-section about a horizontal axis passing through its centroid. The actual dimensions of nominal 2×6 lumber are 1.5 in by 5.5 in.
>
> ![[c88-071.webp|508]]
>
> This value is the same as the moment of inertia of a (4.5 in × 5.5 in) rectangle about its centroid. In case 2, the parallel axis theorem must be used for the upper and lower rectangles, since their centroids are not on the x axis.
>
> ![[c88-072.webp|508]]
>
> ![[c88-073.webp|581]]
>
> ![[c88-074.webp|508]]
>
> ![[c88-075.webp|555]]
>
> Then set up a table and apply the parallel axis theorem (10.3.1) as in the previous example. Since the quarter-circle is removed, subtract its moment of inertia from total of the other shapes.
>
> 1 b = 9, h = 3 bh3/12 = 20.25 27 1.5 60.75 81 2 b = 6, h = 3 bh3/12 = 13.5 18 4.5 364.5 378 3 b = 3, h = 4 bh3/12 = 16 12 8 768 784 4 r = 3 0.0549 r4 = 4.45 7.07 4.727 158.0 162.4
>
> ![[c88-076.webp|508]]
>
> The cross section of a concrete pipe casing composed of a rectangular block, a triangular wedge, and a circular pipe formed through the middle of the block is shown below. As the pipe casing will be subject to various loads, find the area moment of inertia of the cross section about the x and y axes.
>
> Organize all the necessary information into a table, then total the moments of inertia of the parts to get the moment of inertia of the whole shape. Remember that the hole is removed from the shape, so its contribution to the total moment of inertia is negative.
>
> ![[c88-077.webp|508]]
>
> ![[c88-078.webp|508]]
>
> This interactive shows a composite shape consisting of a large rectangle with a smaller rectangle subtracted. You can change the location and size of the rectangles by moving the red and blue points. Use the interactive to see how changes to the rectangles affects the moments of inertia of this shape about the system x axis. Notice that for two-part shapes like this, the centroid of the composite shape is on the line connecting the centroids of the two parts. For calculations, it is convenient to collect all the needed information in a table as is done here.
>
> *Figure 10.4.6 Moment of Inertia of a Rectangle about the x axis.*
>
> #### 10.4.2 Structural Steel Sections
>
> Steel is a strong, versatile, and durable material commonly used for girders, beams, and columns in steel structures such as buildings, bridges, and ships. When possible designers prefer to use prefabricated Standardized Structural Steel to minimize material cost.
>
> Structural steel is available in a variety of shapes called sections, shown below. These include universal beams and columns (W, S), structural channels (C), equal and unequal angle sections (L), Tee shapes (T), rectangular, square and round hollow structural sections (HSS), bar, rod, and plate. All are available in a range of sizes from small to huge. Steel sections are manufactured by hot or cold rolling or fabricated by welding flat or curved steel plates together.
>
> ![[c88-079.webp|508]]
>
> *Figure 10.4.7 AISC Standard Sections: Left to right -- Wide-Flange (W), American Standard (S), Channel (C), Equal Angle (L), Unequal Angle (L), Structural Tee (T), Rectangle (HSS), Square (HSS), Round (HSS).*
>
> Designers and engineers must select the most appropriate and economical section which can support the potential tension, compression, shear, torsion and bending loads. Tables of properties of Standard Steel Sections are published by the American Institute of Steel Construction, and are used to simplify the process. The tables contain important properties of the sections, including dimensions, cross sectional area, weight per foot, and moment of inertia about vertical and horizontal axes. An abbreviated subset of the AISC tables are available in Appendix D.
>
> In this section we will use the information in the AISC tables to find the moments of inertia of standard sections and also of composite shapes incorporating standard sections.
>
> The top and bottom pieces of an I-beam are called flanges. The middle portion is referred to as the web. The flanges take most of the internal compression and tension forces as they are located the furthest from the neutral axis, and the web mainly acts to support any shear forces and hold the two flanges apart. The transverse axis through the centroid of the cross section is called the neutral axis, and cutting plane through the beam at the neutral axis is called the neutral plane, or neutral surface. This surface does not lengthen or shorten during bending.
>
> ![[c88-080.webp|496]]
>
> *Figure 10.4.8 Beam Nomenclature*
>
> ![[c88-081.webp|508]]
>
> ![[c88-082.webp|508]]

## 10.5 Polar Moment of Inertia

> [!sec]- Read 10.5
> ![[c88-083.webp|508]]
>
> ![[c88-084.webp|496]]
>
> The polar moment of inertia describes the distribution of the area of a body with respect to a point in the plane of the body. Alternately, the point can be considered to be where a perpendicular axis crosses the plane of the body. The subscript on the symbol j indicates the point or axis.
>
> There is a particularly simple relationship between the polar moment of inertia and the rectangular moments of inertia. Referring to the figure, apply the Pythagorean theorem r2 = x2 + y2 to the definition of polar moment of inertia to get
>
> ![[c88-085.webp|158]]
>
> JO = Ix + Iy (10.5.2)
>
> ![[c88-086.webp|508]]
>
> The polar moment of inertia is an important factor in the design of drive shafts. When a shaft is subjected to torsion, it experiences internal distributed shearing forces throughout its cross-section which counteract the external torsional load. This distributed shearing force is called shear stress, and is usually given the symbol tau, τ. Shear stress is zero at the shaft centerline, called the neutral axis, and increases linearly with r to a maximum value, τmax at
>
> ![[c88-087.webp|508]]
>
> *Figure 10.5.2 Section cut through a shaft, showing the shearing stresses developed to withstand an external torsion, T.*
>
> The force at any point is dF = τ dA, and the moment dM exerted at any point is dF times the moment arm, r. The total moment is the integral of this quantity over the area of the cross section, and is proportional to the polar moment of inertia.

## 10.6 Radius of Gyration

> [!sec]- Read 10.6
> The radius of gyration is an alternate way of expressing the distribution of area away from an axis which combines the effects of the moments of inertia and cross sectional area.
>
> The radius of gyration can be thought of as the radial distance to a thin strip which has the same area and the same moment of inertia around a specific axis as the original shape. Compared to the moment of inertia, the radius of gyration is easier to visualize since it’s a distance, rather than a distance to the fourth power.
>
> The radius of gyration, k and the corresponding moment of inertia I are related, and both must refer to the same axis. If one is known, the other is easily found.
>
> The radius of gyration with respect to the x and y axes and the origin are given by these formulas
>
> ![[c88-088.webp|326]]
>
> A (10.6.1)
>
> In engineering design, the radius of gyration is used to determine the stiffness of structural columns and estimate the critical load which will initiate column buckling.
>
> ![[c88-089.webp|508]]
>
> ![[c88-090.webp|508]]
>
> ![[c88-091.webp|508]]

## 10.7 Products of Inertia

> [!sec]- Read 10.7
> ![[c88-092.webp|508]]
>
> Unlike the rectangular moments of inertia, which are always positive, the product of inertia may be either positive, negative, or zero, depending on the object’s shape and the orientation of the coordinate axes. The product of inertia will be zero for symmetrical objects when a coordinate axis is also an axis of symmetry.
>
> If the product of inertia is not zero it is always possible to rotate the coordinate system until it is, in which case the new coordinate axes are called the principle axes. When the coordinate axes are oriented in the principle directions, the centroidal moments of inertia are maximum about one axis and minimum about the other, but neither is necessarily zero. The principle directions determine the best way to orient a beam to for maximum stiffness, and how much asymmetrical beams, like channels and angles, will twist when a load is applied.

## 10.8 Mass Moment of Inertia

> [!sec]- Read 10.8
> You may recall from physics the relationship
>
> This formula is the rotational analog of Newton’s second law F = ma. Here, the I represents the mass moment of inertia, which is the three-dimensional measure of a rigid body’s resistance to angular acceleration around an axis. Mass moment of inertia plays the same role for rotational acceleration as mass does for linear acceleration.
>
> Mass moment of inertia is defined by an integral equation identical to (10.1.3), except that the differential area dA is replaced with a differential element of mass, dm. The integration is conducted over a three dimensional physical object instead of a two dimensional massless area.
>
> The units of mass moment of inertia are [mass][length]2, in contrast to area moment of inertia’s units of [length]4.
>
> Mass moments of inertia are covered in more detail and used extensively in the study of rigid body kinetics in Engineering Dynamics.

## 10.9 Exercises (Ch. 10)

> [!sec]- Read 10.9
> ![[c88-093.webp|239]]
>
> ![[c88-094.webp|107]]

> [!pagefoot]
> [[88 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
