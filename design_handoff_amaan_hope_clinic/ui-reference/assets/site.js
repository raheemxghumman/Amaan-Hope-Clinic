/* ============================================================
   AMAAN HOPE — public site chrome (header + footer)
   Pages provide: <body data-page="about"> + #site-header + #site-footer
   ============================================================ */
(function () {
  var page = document.body.getAttribute('data-page') || '';

  var NAV = [
    ['Home', 'index.html', 'home'],
    ['About', 'about.html', 'about'],
    ['Availability', 'availability.html', 'availability'],
    ['News', 'news.html', 'news'],
    ['Doctors', 'doctors-public.html', 'doctors'],
    ['Volunteers', 'volunteers.html', 'volunteers'],
    ['Contact', 'contact.html', 'contact'],
  ];

  var sun = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var moon = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 109.8 9.8z"/></svg>';
  var toggleBtn = '<button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode">' + sun + moon + '</button>';

  var links = NAV.map(function (n) {
    return '<a href="' + n[1] + '"' + (n[2] === page ? ' class="on"' : '') + '>' + n[0] + '</a>';
  }).join('');

  var header =
    '<div class="wrap nav-inner">' +
      '<a href="index.html" class="logo">' +
        '<span class="logo-mark"></span>' +
        '<span class="logo-word"><b>Amaan Hope</b><span>Clinic</span></span>' +
      '</a>' +
      '<nav class="nav-links" id="navLinks">' + links + '</nav>' +
      '<div class="nav-actions">' +
        toggleBtn +
        '<a href="donate.html" class="btn btn-gold btn-sm hide-mobile">Donate</a>' +
        '<a href="login.html" class="btn btn-primary btn-sm hide-mobile">Staff Login</a>' +
        '<button class="nav-burger" id="navBurger" aria-label="Menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg></button>' +
      '</div>' +
    '</div>' +
    '<div class="nav-drawer" id="navDrawer">' + links +
      '<div class="row gap-1" style="margin-top:0.8rem">' +
        '<a href="donate.html" class="btn btn-gold btn-sm grow">Donate</a>' +
        '<a href="login.html" class="btn btn-primary btn-sm grow">Staff Login</a>' +
      '</div>' +
    '</div>';

  var hEl = document.getElementById('site-header');
  if (hEl) { hEl.className = 'nav'; hEl.innerHTML = header; }

  var year = new Date().getFullYear();
  var footer =
    '<div class="wrap">' +
      '<div class="foot-grid">' +
        '<div>' +
          '<a href="index.html" class="logo" style="margin-bottom:1.1rem"><span class="logo-mark"></span><span class="logo-word"><b style="color:#fff">Amaan Hope</b><span>Clinic</span></span></a>' +
          '<p class="foot-about">A family-run charity serving Laar village near Multan — free, compassionate healthcare for everyone who needs it.</p>' +
          '<div class="foot-social">' +
            '<a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.57-.14-2.88-.14C11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4z"/></svg></a>' +
            '<a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>' +
            '<a href="#" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm0 2a8 8 0 11-4.1 14.9l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 0112 4zm4.5 10.3c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 01-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-1 2.2c0 1.3 1 2.6 1.1 2.8.1.2 1.9 3 4.7 4.1 1.7.7 2.3.8 3.1.7.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2z"/></svg></a>' +
          '</div>' +
        '</div>' +
        '<div><h4>Explore</h4><a href="about.html">About us</a><a href="availability.html">Doctor availability</a><a href="news.html">News &amp; events</a><a href="doctors-public.html">Our doctors</a><a href="volunteers.html">Volunteers</a></div>' +
        '<div><h4>Get involved</h4><a href="donate.html">Donate</a><a href="donate.html">Sponsor a child</a><a href="volunteers.html">Volunteer</a><a href="login.html">Staff login</a></div>' +
        '<div><h4>Find us</h4><ul class="foot-contact">' +
          '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>Main Road, Laar, near Multan, Punjab</li>' +
          '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/></svg>+92 300 000 0000</li>' +
          '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg>Clinic: per doctor visits · Madrassah: daily after Asr</li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="foot-bot"><span>© ' + year + ' Amaan Hope Clinic, Laar.</span><span>Built with care for our community.</span></div>' +
    '</div>';

  var fEl = document.getElementById('site-footer');
  if (fEl) { fEl.className = 'site-footer'; fEl.innerHTML = footer; }

  // mobile drawer
  var burger = document.getElementById('navBurger');
  var drawer = document.getElementById('navDrawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      drawer.classList.toggle('open');
      burger.classList.toggle('on');
    });
  }

  // shadow-on-scroll
  var nav = document.getElementById('site-header');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
})();
