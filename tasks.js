const KEY = 'aristocrats-tasks';
let tasks = JSON.parse(localStorage.getItem(KEY) || '[]');
let filter = 'All';

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

function updateProgress() {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  const p = document.getElementById('taskProgress');
  const bar = document.getElementById('taskBar');
  if (p) p.textContent = `${done} of ${total} tasks done (${percent}%)`;
  if (bar) bar.style.width = `${percent}%`;
}

function renderFilters() {
  const bar = document.getElementById('taskFilters');
  if (!bar) return;
  bar.innerHTML = '';
  ['All', 'Active', 'Completed'].forEach(name => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = name === filter ? 'pill active' : 'pill';
    btn.textContent = name;
    btn.onclick = () => {
      filter = name;
      renderFilters();
      render();
    };
    bar.append(btn);
  });
}

function render() {
  const list = document.getElementById('taskList');
  if (!list) return;
  list.innerHTML = '';

  const shown = tasks.filter(t =>
    filter === 'All' ? true : filter === 'Active' ? !t.done : t.done
  );

  if (!shown.length) {
    list.innerHTML = '<p>No tasks here yet.</p>';
    updateProgress();
    return;
  }

  shown.forEach((task) => {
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
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    };

    row.append(left, del);
    list.append(row);
  });

  updateProgress();
}

document.getElementById('taskForm').onsubmit = e => {
  e.preventDefault();
  const title = document.getElementById('taskTitle').value.trim();
  const course = document.getElementById('taskCourse').value.trim();
  const due = document.getElementById('taskDue').value;
  if (!title) return;

  tasks.unshift({
    id: Date.now().toString(),
    title,
    course,
    due,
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

renderFilters();
render();
