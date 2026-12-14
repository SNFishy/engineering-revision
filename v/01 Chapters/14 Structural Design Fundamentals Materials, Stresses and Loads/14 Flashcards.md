---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "cards"
field: "civil"
tags: ["oc/ch14", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] [[14 Simple Notes|Simple]] [[14 Trainers|Trainers]] [[14 Derivations|Derivs]] **Flashcards** [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Flashcards|◀ 13]] [[15 Flashcards|15 ▶]]

# 14 · Structural Design Fundamentals: Materials, Stresses and Loads · Flashcards

> [!lede]
> 58 flashcards for chapter 14. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Stress and strain
#flashcards/oc/ch14/stress-and-strain
Define normal stress?::Internal force per unit area acting perpendicular to a surface, σ = F/A.
Define strain?::Change in length divided by original length (dimensionless).
Hooke's law?::σ = Eε in the linear elastic range.
Relationship between E, G and ν?::G = E / [2(1 + ν)].
Poisson's ratio?::−(lateral strain)/(axial strain); about 0.3 for steel.
Young's modulus of structural steel?::About 200 GPa.
Young's modulus of aluminium?::About 70 GPa.
What is a principal stress?::A normal stress on a plane where the shear stress is zero.
Maximum in-plane shear stress from principal stresses?::(σ₁ − σ₂)/2.

## Member formulae
#flashcards/oc/ch14/member-formulae
Axial elongation formula?::δ = PL/(AE).
Flexure formula?::σ = My/I.
Section modulus?::S = I/c, so σ_max = M/S.
Beam shear stress formula?::τ = VQ/(Ib).
Maximum shear stress in a rectangular beam?::1.5 V/A at the neutral axis.
Torsion stress in a circular shaft?::τ = Tr/J.
Angle of twist?::φ = TL/(GJ).
I of a rectangle about its centroid?::bh³/12.
Polar moment J of a solid circle?::πd⁴/32.
Radius of gyration?::r = √(I/A).

## Failure
#flashcards/oc/ch14/failure
Tresca criterion?::Yield when maximum shear stress reaches σ_Y/2.
von Mises stress (plane stress)?::√(σ₁² − σ₁σ₂ + σ₂²).
Which failure theory suits brittle materials?::Maximum normal stress (Rankine).
List four modes of structural failure.::Yielding, fracture, buckling, fatigue (also excessive deflection, corrosion).

## Loads and codes
#flashcards/oc/ch14/loads-and-codes
Dead load?::Permanent load: self-weight of the structure and fixed items.
Live load?::Variable occupancy/use load.
How does wind pressure scale with wind speed?::With V² (q ≈ 0.613V² Pa, V in m/s).
Typical LRFD combination for dead + live?::1.2D + 1.6L.
LRFD design inequality?::Σγᵢ Qᵢ ≤ φ Rₙ.
ASD philosophy?::Service-load stresses must not exceed allowable stress = strength / factor of safety.
What is a tributary area?::The floor area whose load is carried by a particular beam or column.

## Design checks
#flashcards/oc/ch14/design-checks
Euler buckling load?::P_cr = π²EI/(KL)².
Effective length factor K for pinned–pinned?::1.0.
K for fixed–free (flagpole)?::2.0.
K for fixed–fixed (theoretical)?::0.5.
K for fixed–pinned (theoretical)?::0.7.
Three design checks for a member?::Strength, stability (buckling), serviceability (deflection).

## Definitions
#flashcards/oc/ch14/definitions
Define: Stress::Internal force per unit area within a material.
Define: Strain::Deformation per unit original length.
Define: Young's modulus::Slope of the linear elastic portion of the stress–strain curve.
Define: Yield stress::Stress at which a material begins to deform plastically.
Define: Poisson's ratio::Ratio of lateral contraction strain to axial extension strain.
Define: Principal stress::A normal stress on a plane where shear stress vanishes.
Define: Section modulus::I divided by the distance to the extreme fibre; relates moment to maximum bending stress.
Define: von Mises criterion::Yield occurs when the distortion-energy equivalent stress reaches the yield stress.
Define: Tresca criterion::Yield occurs when the maximum shear stress reaches half the yield stress.
Define: Dead load::Permanent load from self-weight and fixed fittings.
Define: Live load::Variable load from occupancy and use.
Define: LRFD::Load and Resistance Factor Design: factored loads must not exceed factored resistance.
Define: ASD::Allowable Stress Design: service stresses must not exceed allowable stresses.
Define: Slenderness ratio::KL/r, the effective length divided by the radius of gyration.

## Equations
#flashcards/oc/ch14/equations
Write the equation: Hooke's law::$$\sigma = E\varepsilon \qquad \tau = G\gamma \qquad G = \frac{E}{2(1+\nu)}$$
Write the equation: Axial member::$$\sigma = \frac{P}{A} \qquad \delta = \frac{PL}{AE}$$
Write the equation: Flexure and beam shear::$$\sigma = \frac{My}{I} \qquad \tau = \frac{VQ}{Ib}$$
Write the equation: Torsion::$$\tau = \frac{Tr}{J} \qquad \phi = \frac{TL}{GJ}$$
Write the equation: Principal stresses::$$\sigma_{1,2} = \frac{\sigma_x+\sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$$
Write the equation: von Mises::$$\sigma_{vm} = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2}$$
Write the equation: Euler buckling::$$P_{cr} = \frac{\pi^2 EI}{(KL)^2}$$
Write the equation: LRFD::$$1.2D + 1.6L \le \phi R_n$$

> [!pagefoot]
> [[14 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
