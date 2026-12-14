---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "cards"
field: "civil"
tags: ["oc/ch15", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] [[15 Trainers|Trainers]] [[15 Derivations|Derivs]] **Flashcards** [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Flashcards|◀ 14]] [[16 Flashcards|16 ▶]]

# 15 · Deflections and Energy Methods · Flashcards

> [!lede]
> 40 flashcards for chapter 15. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Double integration
#flashcards/oc/ch15/double-integration
Moment–curvature equation?::EI d²v/dx² = M(x).
What does integrating EI v'' = M once give?::EI × slope θ(x) (plus a constant).
Boundary conditions at a pin support?::Deflection v = 0.
Boundary conditions at a fixed support?::v = 0 and slope θ = 0.
Max deflection, simply supported UDL?::5wL⁴/(384EI) at mid-span.
Max deflection, simply supported central point load?::PL³/(48EI).
Tip deflection, cantilever with tip load?::PL³/(3EI).
Tip deflection, cantilever with UDL?::wL⁴/(8EI).
Tip slope, cantilever with tip load?::PL²/(2EI).
End slope, simply supported UDL?::wL³/(24EI).
Doubling span of a simply supported UDL beam changes deflection by?::×16 (L⁴).
Doubling depth of a rectangular beam changes deflection by?::×1/8 (I ∝ h³).

## Energy
#flashcards/oc/ch15/energy
Work done by a gradually applied load P?::½Pδ.
Strain energy in an axial member?::N²L/(2AE).
Strain energy in bending?::∫M²/(2EI) dx.
Castigliano's second theorem?::δ = ∂U/∂P at the load point in its direction.
When can conservation of energy alone find deflection?::Only for a single load at the point where deflection is wanted.

## Virtual work
#flashcards/oc/ch15/virtual-work
Principle of virtual work (deformable body)?::External virtual work = internal virtual work.
Unit load method for beams?::Δ = ∫ M m /(EI) dx.
Unit load method for trusses?::Δ = Σ N n L /(AE).
What unit load do you apply to find a rotation?::A unit couple at that point.
Truss deflection from temperature change?::Δ = Σ n α ΔT L.
Truss deflection from fabrication error?::Δ = Σ n ΔL.
What is m in the unit load method?::Bending moment due to the unit (virtual) load.
Why are product-integral tables used?::To evaluate ∫Mm dx quickly for standard diagram shapes.
∫Mm dx for two rectangles (heights M, m) over L?::MmL.
∫Mm dx rectangle M with triangle peak m over L?::½MmL.
∫Mm dx two similar triangles over L?::⅓MmL.

## Definitions
#flashcards/oc/ch15/definitions
Define: Elastic curve::The deflected shape of a beam's neutral axis.
Define: Flexural rigidity::The product EI, measuring a beam's resistance to bending.
Define: Boundary condition::A known value of deflection or slope at a support used to fix integration constants.
Define: Strain energy::Energy stored in a body by elastic deformation.
Define: Castigliano's theorem::Deflection at a load point equals the partial derivative of strain energy with respect to that load.
Define: Virtual work::Work done by real forces through virtual displacements, or virtual forces through real displacements.
Define: Unit load method::A virtual-work method that applies a unit load at the point where displacement is required.
Define: Superposition::Combining results of separate load cases for linear elastic structures.

## Equations
#flashcards/oc/ch15/equations
Write the equation: Moment–curvature::$$EI\frac{d^2v}{dx^2} = M(x)$$
Write the equation: Standard deflections::$$\delta_{UDL} = \frac{5wL^4}{384EI} \quad \delta_{P} = \frac{PL^3}{48EI} \quad \delta_{cant,P} = \frac{PL^3}{3EI} \quad \delta_{cant,w} = \frac{wL^4}{8EI}$$
Write the equation: Strain energy::$$U = \sum\frac{N^2L}{2AE} + \int\frac{M^2}{2EI}dx$$
Write the equation: Unit load method::$$\Delta = \int\frac{Mm}{EI}dx \qquad \Delta = \sum\frac{NnL}{AE}$$

> [!pagefoot]
> [[15 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
