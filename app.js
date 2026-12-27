// Resumption date: 10 February 2027
const RESUMPTION = new Date('2027-02-10T00:00:00+01:00');

function updateCountdown() {
  const now = new Date();
  const diff = RESUMPTION - now;

  const daysEl = document.getElementById('days');
  if (!daysEl) return;

  if (diff <= 0) {
    daysEl.textContent = '0';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  daysEl.textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}

const resDate = document.getElementById('resumptionDate');
if (resDate) {
  resDate.textContent = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(RESUMPTION);
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Dark mode
const savedTheme = localStorage.getItem('aristocrats-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');

const nav = document.querySelector('.site-nav');
if (nav) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-btn';
  btn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  btn.onclick = () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('aristocrats-theme', isDark ? 'dark' : 'light');
    btn.textContent = isDark ? '☀️' : '🌙';
  };
  nav.append(btn);
}

// PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
// Logout button
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    const supabase = createClient(
      'https://ttjfrcflmecttdhcqkaq.supabase.co',
      'sb_publishable_VQzdRVX4VpGiXFtRgV-j3Q_9ocEz-bk'
    );
    await supabase.auth.signOut();
    window.location.replace('login.html');
  });
}
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    const supabase = createClient(
      'https://ttjfrcflmecttdhcqkaq.supabase.co',
      'sb_publishable_VQzdRVX4VpGiXFtRgV-j3Q_9ocEz-bk'
    );
    await supabase.auth.signOut();
    window.location.replace('login.html');
  });
}
