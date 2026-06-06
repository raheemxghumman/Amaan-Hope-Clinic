/* ============================================================
   AMAAN HOPE — theme engine
   Load SYNCHRONOUSLY in <head> (before <body>) to avoid FOUC.
   ============================================================ */
(function () {
  var t;
  try { t = localStorage.getItem('ahc_theme'); } catch (e) {}
  if (t !== 'dark' && t !== 'light') {
    // default to light, but respect OS preference on first visit
    try { t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    catch (e) { t = 'light'; }
  }
  document.documentElement.setAttribute('data-theme', t);

  window.setTheme = function (next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ahc_theme', next); } catch (e) {}
  };
  window.toggleTheme = function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    window.setTheme(cur === 'dark' ? 'light' : 'dark');
  };
})();
