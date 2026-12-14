# EngRev: engineering revision

A study app in the style of OrgChem for five areas of engineering:

| Field | Chapters | Trainers | Question bank | Flashcards |
|---|---|---|---|---|
| Mechanical & Aerospace | 14 | 43 | 69 | 46 |
| Civil & Structural | 11 | 41 | 58 | 50 |
| Electrical & Electronics | 10 | 44 | 63 | 54 |
| Robotics & Prototyping | 10 | 37 | 59 | 56 |
| CAD | 10 | 32 | 59 | 64 |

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
