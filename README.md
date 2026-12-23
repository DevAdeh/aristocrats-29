# The Class of the Aristocrats 29'

A class website built for **The Class of the Aristocrats 29'** — 200 Level Political Science, National Association of Political Science Students (NAPSS), University of Ibadan.

Built with HTML, CSS and JavaScript. Hosted on Vercel.

## Live site
[https://aristocratss-29.vercel.app](https://aristocratss-29.vercel.app)

## Preview
![The Class of the Aristocrats 29' preview](./preview.png)

## Features

- **Resumption countdown** — live countdown to 10 February 2027
- **Courses** — First and Second Semester courses with units and total units
- **Task tracker** — add assignments/tasks and tick them off (saved on the phone)
- **CGPA calculator** — add courses, units and grades to calculate GPA
- **Timetable** — weekly timetable (updated as classes are confirmed)
- **Contacts** — Class Rep and Assistant with WhatsApp and call buttons
- **Dark mode** toggle
- **Installable PWA** — add to Home Screen and use offline
- **Data Collation form** — linked to the class Google Form

## Pages

- `index.html` — countdown, quick access, data form
- `courses.html` — First and Second Semester courses
- `tasks.html` — task tracker
- `cgpa.html` — CGPA calculator
- `timetable.html` — weekly timetable
- `contacts.html` — class reps' contacts

## Project structure

```text
aristocrats-29/
├── index.html
├── courses.html
├── tasks.html
├── cgpa.html
├── timetable.html
├── contacts.html
├── style.css
├── app.js
├── courses.js
├── tasks.js
├── cgpa.js
├── manifest.json
├── sw.js
├── logo.png
├── og-image.png
├── favicon.ico
├── preview.png
└── README.md

``` 

## How it works
The countdown in app.js counts down to 10 February 2027.

Tasks and CGPA data are saved in the browser using localStorage (per phone).

manifest.json and sw.js make the site installable and usable offline.

Dark mode is saved in localStorage.

Course data lives in courses.js for easy editing.

Class information
Class: The Class of the Aristocrats 29'

Level: 200

Session: 2026/2027

Department: Political Science, University of Ibadan

Class Representative: Ayandokun Edward — 09025727507

Assistant Class Representative: Aliu Oluwaseun — 08158722399

Resumption: Wednesday, 10 February 2027

## How to update
Timetable: edit timetable.html

Courses: edit courses.js

Contacts: edit contacts.html

Resumption date: edit RESUMPTION in app.js

Data form link: edit the link in index.html

## Tech used
HTML

CSS (custom properties, grid, flexbox, dark mode)

JavaScript (localStorage, countdown, PWA)

## Credits
Coded by **[Adeola Ejikunle (DevAdeh)](https://github.com/DevAdeh)**  
GitHub: [https://github.com/DevAdeh](https://github.com/DevAdeh)  
Built for **The Class of the Aristocrats 29'** — Political Science, University of Ibadan.
