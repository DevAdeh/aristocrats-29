const KEY = 'aristocrats-cgpa';
let courses = JSON.parse(localStorage.getItem(KEY) || '[]');

function save() { localStorage.setItem(KEY, JSON.stringify(courses)); }

function render() {
  const list = document.getElementById('cgpaList');
  list.innerHTML = '';

  courses.forEach((c, i) => {
    const row = document.createElement('div');
    row.className = 'course';
    row.innerHTML = `<span class="course-code">${c.code}</span><span class="course-title">${c.units} units · Grade ${c.grade}</span>`;
    const del = document.createElement('button');
    del.className = 'btn btn-ghost';
    del.textContent = 'Remove';
    del.style.alignSelf = 'flex-start';
    del.style.padding = '4px 10px';
    del.style.fontSize = '0.8rem';
    del.onclick = () => {
      courses.splice(i, 1);
      save();
      render();
    };
    row.append(del);
    list.append(row);
  });

  const totalUnits = courses.reduce((s, c) => s + c.units, 0);
  const totalPoints = courses.reduce((s, c) => s + (c.units * c.grade), 0);
  const gpa = totalUnits ? (totalPoints / totalUnits) : 0;

  document.getElementById('cgpaResult').textContent = `CGPA: ${gpa.toFixed(2)} (${totalUnits} units)`;
  document.getElementById('cgpaBar').style.width = `${Math.min(100, (gpa / 5) * 100)}%`;
}

document.getElementById('cgpaForm').onsubmit = e => {
  e.preventDefault();
  courses.push({
    code: document.getElementById('courseCode').value.trim(),
    units: Number(document.getElementById('courseUnits').value),
    grade: Number(document.getElementById('courseGrade').value)
  });
  save();
  document.getElementById('cgpaForm').reset();
  render();
};

document.getElementById('resetCgpa').onclick = () => {
  if (!confirm('Clear all courses?')) return;
  courses = [];
  save();
  render();
};

render();
