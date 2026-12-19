# EngRev: engineering revision

A study app in the style of OrgChem for fifteen branches of engineering: 196 chapters, 357 generated trainers, a 6,390-question bank, 4,054 flashcards, 4,375 chapter questions, 115 past papers and 45 university papers.

| Branch | Chapters | Trainers | Main source |
|---|---|---|---|
| Mechanical & Aerospace | 11 | 43 | FAA Powerplant Handbook |
| Civil & Structural | 9 | 41 | Rajan, Intermediate Structural Analysis and Design |
| Electrical & Electronics | 16 | 44 | Lessons in Electric Circuits, Vol. I |
| Robotics | 13 | 37 | Lynch & Park, Modern Robotics |
| CAD | 29 | 32 | Moon, Introduction to CAD Using SOLIDWORKS (NJIT) |
| Statics & Mechanics | 10 | 21 | Baker & Haynes, Engineering Statics: Open and Interactive |
| Thermofluids | 5 | 20 | OpenStax University Physics (thermodynamics, fluids) |
| Aerodynamics & Flight | 9 | 16 | Marchman, Aerodynamics and Aircraft Performance |
| Airframe & Aircraft Systems | 17 | 22 | FAA Airframe Handbook |
| AC Power & Machines | 14 | 16 | Lessons in Electric Circuits, Vol. II (AC) |
| Electronics | 9 | 15 | Lessons in Electric Circuits, Vol. III (Semiconductors) |
| Digital & Logic | 16 | 15 | Lessons in Electric Circuits, Vol. IV (Digital) |
| Instrumentation & Control | 17 | 15 | Kuphaldt, Lessons in Industrial Instrumentation |
| Additive Manufacturing | 8 | 8 | OpenStax, Additive Manufacturing Essentials |
| Engineering Statistics | 13 | 12 | OpenStax, Introductory Statistics 2e |

Features: chapter notes with KaTeX maths, randomised trainers (fresh numbers every round, worked answers, SVG figures), question banks, Daily 10, 20-question timed mock exams with a grade estimate, Redo Mistakes, spaced-repetition flashcards, a searchable glossary, XP, levels, streaks, badges, weekly quests and a progress page with charts and a heatmap. Progress is saved in the browser (localStorage) and can be exported or imported from Settings.

## Sources

Book-based chapters, trainers and questions come from these free textbooks:

1. FAA, *Aviation Maintenance Technician Handbook: Powerplant* (FAA-H-8083-32B)
2. S. D. Rajan, *Intermediate Structural Analysis and Design*
3. T. R. Kuphaldt, *Lessons in Electric Circuits*, Vol. I (DC)
4. K. M. Lynch and F. C. Park, *Modern Robotics*
5. S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook)

## Running it

It is a static site with no build step. Open `index.html` through any web server, for example:

```
python3 -m http.server 8000
```

then visit http://localhost:8000. To publish it, turn on GitHub Pages for the `main` branch (root folder).

## Adding content

- Notes, questions and flashcards: `data/<field>.js` and `data/books.js` (`ER.addNotes`, `ER.addQuestions`, `ER.addCards`).
- Trainers: `trainers/<field>.js` (`ER.addTrainers`). Each trainer has a `gen()` that returns `{q, a, unit?, tol?, choices?, accept?, ex?, fig?}`.
