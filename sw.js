const CACHE = 'aristocrats-v2';
const ASSETS = [
  'index.html', 'courses.html', 'tasks.html', 'cgpa.html', 'timetable.html', 'contacts.html', 'login.html',
  'style.css', 'app.js', 'courses.js', 'tasks.js', 'cgpa.js', 'auth-check.js', 'logo.png', 'favicon.ico'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
