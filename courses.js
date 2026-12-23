const FIRST_SEM = [
  { code: "POS 201", title: "Nigeria Government and Politics", units: 2 },
  { code: "POS 202", title: "Political Analysis", units: 2 },
  { code: "POS 205", title: "International Relations", units: 2 },
  { code: "POS 206", title: "Public Administration", units: 2 },
  { code: "GES 201", title: "Use of English", units: 2 },
  { code: "GES 105", title: "Agriculture, Renewable Natural Resources", units: 1 },
  { code: "FSS 204", title: "FSS 204", units: 3 },
  { code: "PSY 203", title: "Industrial Psychology", units: 2 },
  { code: "PSY 236", title: "Social Perception", units: 3 },
  { code: "SOC 203 / PSY 207", title: "Sociology of the Family / Psychology of Personality and Assessment", units: 2 }
];

const SECOND_SEM = [
  { code: "POS 203", title: "Political Ideas", units: 2 },
  { code: "POS 204", title: "Foundation of Political Economy", units: 2 },
  { code: "POS 221", title: "Comparative Politics", units: 2 },
  { code: "ENT 211", title: "Entrepreneurship", units: 2 },
  { code: "GST 212", title: "Philosophy, Logic and Human Existence", units: 2 },
  { code: "SSC 202", title: "Introduction to Computer Science and its Applications", units: 3 },
  { code: "PSY 292", title: "Consumer Psychology", units: 2 },
  { code: "SOC 204 / PSY 204", title: "Introduction to Social Psychology", units: 2 },
  { code: "SOC 210", title: "Gender and Society", units: 2 }
];

function renderCourses(id, list) {
  const box = document.getElementById(id);
  box.innerHTML = list.map(c => `
    <div class="course">
      <span class="course-code">${c.code}</span>
      <span class="course-title">${c.title}</span>
      <span class="course-units">${c.units} unit${c.units > 1 ? 's' : ''}</span>
    </div>
  `).join('');
}

renderCourses('firstSem', FIRST_SEM);
renderCourses('secondSem', SECOND_SEM);

const total = [...FIRST_SEM, ...SECOND_SEM].reduce((sum, c) => sum + c.units, 0);
document.getElementById('totalUnitsBox').innerHTML = `<strong>Total:</strong> ${total} units across both semesters.`;
