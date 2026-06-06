/* ============================================================
   Amaan Hope Clinic — dashboard shell (sidebar + topbar)
   Usage: set window.SHELL = { role, active, title } BEFORE this script,
   with an .app > (#side, .main > #topbar + .content) skeleton in the page.
   ============================================================ */
(function () {
  const ICON = {
    home:'<path d="M3 11l9-8 9 8M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10"/>',
    calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    stethoscope:'<path d="M6 3v6a4 4 0 008 0V3"/><circle cx="18" cy="16" r="3"/><path d="M14 9v3a4 4 0 01-8 0"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users:'<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
    userplus:'<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>',
    check:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    mosque:'<path d="M2 7l10-4 10 4-10 4z"/><path d="M6 9v6c0 1 2.5 3 6 3s6-2 6-3V9"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>',
    logout:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
    chart:'<path d="M3 3v18h18"/><path d="M7 14l4-4 4 3 5-6"/>',
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${ICON[n]||''}</svg>`;

  const MENUS = {
    admin: {
      label:'Administrator', name:'Raheem Bukhsh', initials:'RB', tone:'clay',
      groups:[
        { items:[ ['Overview','home','admin.html'] ] },
        { sec:'Clinic', items:[
          ['Appointments','calendar','manager.html'],
          ['Doctors & availability','stethoscope','doctors.html'],
        ]},
        { sec:'Madrassah', items:[
          ['Students','mosque','madrassah-students.html'],
          ['Attendance','check','madrassah-attendance.html'],
        ]},
        { sec:'Website', items:[
          ['Posts','image','posts.html'],
          ['New post','plus','new-post.html'],
        ]},
        { sec:'Admin', items:[
          ['Staff accounts','users','users.html'],
          ['Add account','userplus','new-user.html'],
        ]},
      ]
    },
    doctor: {
      label:'Doctor', name:'Dr. Rabia Saleem', initials:'RS', tone:'gold',
      groups:[
        { items:[
          ['My dashboard','home','doctor.html'],
          ['My availability','calendar','doctor-availability.html'],
          ['My appointments','clock','doctor.html#appts'],
        ]},
      ]
    },
    manager: {
      label:'Appointment Manager', name:'Saira Bano', initials:'SB', tone:'',
      groups:[
        { items:[
          ['Overview','home','manager.html'],
          ['Book appointment','plus','book.html'],
          ['Doctor availability','stethoscope','doctors.html'],
        ]},
      ]
    },
    teacher: {
      label:'Madrassah Teacher', name:'Qari Abdul Rehman', initials:'AR', tone:'clay',
      groups:[
        { items:[
          ['Students','mosque','madrassah-students.html'],
          ['Register student','userplus','madrassah-register.html'],
          ['Attendance','check','madrassah-attendance.html'],
        ]},
      ]
    },
  };

  const cfg = window.SHELL || { role:'admin', active:'', title:'' };
  const m = MENUS[cfg.role] || MENUS.admin;

  // ---- sidebar ----
  let nav = '';
  m.groups.forEach(g => {
    if (g.sec) nav += `<div class="side-sec">${g.sec}</div>`;
    g.items.forEach(([label, icon, href]) => {
      const on = (href.split('#')[0] === cfg.active) ? ' on' : '';
      const tag = label === 'Appointments' && cfg.role==='admin' ? '<span class="tag">7</span>' : '';
      nav += `<a class="nav-item${on}" href="${href}">${ic(icon)}<span>${label}</span>${tag}</a>`;
    });
  });

  const sideHTML = `
    <div class="side-head">
      <a href="../index.html" class="logo">
        <span class="logo-mark"></span>
        <span class="logo-word"><b>Amaan Hope</b><span>Clinic</span></span>
      </a>
    </div>
    <nav class="side-nav">${nav}</nav>
    <div class="side-foot">
      <div class="user-chip">
        <span class="avatar sm ${m.tone}">${m.initials}</span>
        <div class="col grow"><b>${m.name}</b><small>${m.label}</small></div>
        <a href="../login.html" title="Sign out" class="btn-quiet" style="padding:0.4rem">${ic('logout')}</a>
      </div>
    </div>`;

  const sideEl = document.getElementById('side');
  if (sideEl) sideEl.innerHTML = sideHTML;

  // ---- topbar ----
  const themeToggle = `<button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode">
    <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 109.8 9.8z"/></svg>
  </button>`;
  const topEl = document.getElementById('topbar');
  if (topEl && !topEl.dataset.custom) {
    topEl.innerHTML = `
      <button class="btn-quiet menu-btn" id="menuBtn" aria-label="Menu">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>
      <h1>${cfg.title||''}</h1>
      <div class="row gap-1" style="margin-left:auto">${cfg.actions||''}${themeToggle}</div>`;
  }

  // ---- mobile drawer ----
  const sb = document.getElementById('side'), scrim = document.getElementById('scrim');
  const mb = document.getElementById('menuBtn');
  function close(){ sb && sb.classList.remove('open'); scrim && scrim.classList.remove('show'); }
  if (mb) mb.addEventListener('click', () => { sb.classList.add('open'); scrim.classList.add('show'); });
  if (scrim) scrim.addEventListener('click', close);

  // ---- toast helper ----
  window.toast = function (msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
    t.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>${msg}`;
    t.classList.add('show');
    clearTimeout(window.__toastT);
    window.__toastT = setTimeout(() => t.classList.remove('show'), 2600);
  };
})();
