const KEY = 'aristocrats-tasks';
let tasks = JSON.parse(localStorage.getItem(KEY) || '[]');

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

function render() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  if (!tasks.length) {
    list.innerHTML = '<p>No tasks yet.</p>';
    document.getElementById('taskProgress').textContent = '0 of 0 tasks done';
    document.getElementById('taskBar').style.width = '0%';
    return;
  }

  tasks.forEach((task, i) => {
    const row = document.createElement('div');
    row.className = 'panel';
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.alignItems = 'center';
    row.style.gap = '10px';

    const left = document.createElement('label');
    left.style.display = 'flex';
    left.style.gap = '10px';
    left.style.alignItems = 'flex-start';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = task.done;
    cb.onchange = () => {
      task.done = cb.checked;
      save();
      render();
    };

    const text = document.createElement('span');
    text.innerHTML = `<strong>${task.title}</strong><br><small style="color:var(--muted);">${task.course || ''} ${task.due ? '· Due ' + task.due : ''}</small>`;
    if (task.done) text.style.textDecoration = 'line-through';

    left.append(cb, text);

    const del = document.createElement('button');
    del.className = 'btn btn-ghost';
    del.textContent = 'Delete';
    del.style.padding = '6px 10px';
    del.style.fontSize = '0.8rem';
    del.onclick = () => {
      tasks.splice(i, 1);
      save();
      render();
    };

    row.append(left, del);
    list.append(row);
  });

  const done = tasks.filter(t => t.done).length;
  const percent = Math.round((done / tasks.length) * 100);
  document.getElementById('taskProgress').textContent = `${done} of ${tasks.length} tasks done (${percent}%)`;
  document.getElementById('taskBar').style.width = `${percent}%`;
}

document.getElementById('taskForm').onsubmit = e => {
  e.preventDefault();
  tasks.unshift({
    title: document.getElementById('taskTitle').value.trim(),
    course: document.getElementById('taskCourse').value.trim(),
    due: document.getElementById('taskDue').value,
    done: false
  });
  save();
  document.getElementById('taskForm').reset();
  render();
};

document.getElementById('clearDone').onclick = () => {
  if (!confirm('Clear completed tasks?')) return;
  tasks = tasks.filter(t => !t.done);
  save();
  render();
};

render();
