/* Per-page AI backgrounds: one full-bleed image per page behind a navy veil.
   Runs outside React; watches the page text to know which tab is showing. */
(function () {
  'use strict';
  var B = '/school-attendance/bg/';
  var IMGS = {
    ahome: 'admin-home.webp',
    classes: 'classes.webp',
    students: 'students.webp',
    reports: 'reports.webp',
    pdf: 'pdf-reports.webp',
    aacct: 'admin-account.webp',
    shome: 'student-home.webp',
    days: 'student-days.webp',
    sacct: 'student-account.webp'
  };
  var ARCH = 'intro.webp';
  var VEIL = 'linear-gradient(180deg,rgba(8,20,45,.40) 0%,rgba(8,20,45,.50) 55%,rgba(8,20,45,.65) 100%)';
  var VEIL_LIGHT = 'linear-gradient(180deg,rgba(250,251,255,.80) 0%,rgba(250,251,255,.72) 50%,rgba(250,251,255,.45) 100%)';
  var VEIL_INTRO = 'linear-gradient(180deg,rgba(8,20,45,.55) 0%,rgba(8,20,45,.35) 45%,rgba(8,20,45,.80) 100%)';
  var layer = null;
  var cur = '';

  function preload() {
    var ks = Object.keys(IMGS), i, im;
    for (i = 0; i < ks.length; i++) { im = new Image(); im.src = B + IMGS[ks[i]]; }
    im = new Image(); im.src = B + ARCH;
  }

  function introStyle(on) {
    var s = document.getElementById('bg-intro-css');
    if (!s) { s = document.createElement('style'); s.id = 'bg-intro-css'; document.head.appendChild(s); }
    s.textContent = on
      ? '.hero-navy{background:' + VEIL_INTRO + ',url(' + B + ARCH + ') center/cover no-repeat !important}.hero-navy .arabesque{opacity:.18!important}'
      : '';
  }

  function pick() {
    var b = document.body;
    if (!b) return '';
    var t = (b.innerText || '').replace(/\s+/g, '');
    if (!t) return '';
    if (t.indexOf('بنفتحالبوابة') > -1) return 'intro';
    if (t.indexOf('شكلالتطبيق') > -1) return (t.indexOf('نسخةاحتياطية') > -1 || t.indexOf('الأجهزةالمسجلة') > -1) ? 'aacct' : 'sacct';
    if (t.indexOf('تقاريرPDF') > -1 && t.indexOf('المدة') > -1) return 'pdf';
    if (t.indexOf('تصديرCSV') > -1) return 'reports';
    if (t.indexOf('تسجيلسريعبالحصة') > -1) return 'classes';
    if (t.indexOf('كشفالطلاب') > -1) return 'students';
    if (t.indexOf('سجلحضوركيومبيوم') > -1) return 'days';
    if (t.indexOf('حسابالمواظبة') > -1 && t.indexOf('حضورالنهارده') > -1) return 'shome';
    if (t.indexOf('متابعةالحضوروالغياب') > -1 && t.indexOf('إجماليالطلاب') > -1) return 'ahome';
    if (t.indexOf('كلالأيام') > -1) return 'shome';
    if (t.indexOf('الفصول') > -1) return 'ahome';
    return '';
  }

  function apply() {
    var k = pick();
    var dark = document.documentElement.classList.contains('dark');
    var eff = k === 'intro' ? 'intro' : k;
    var state = eff ? (dark ? 'd:' : 'l:') + eff : '';
    if (state === cur) return;
    cur = state;
    if (eff === 'intro') {
      if (layer) layer.style.display = 'none';
      introStyle(true);
      return;
    }
    introStyle(false);
    if (!eff) {
      if (layer) layer.style.display = 'none';
      return;
    }
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'bg-layer';
      document.documentElement.appendChild(layer);
    }
    var root = document.getElementById('root');
    if (root && !root.__bgPromoted) {
      root.__bgPromoted = 1;
      if (getComputedStyle(root).position === 'static') root.style.position = 'relative';
      root.style.zIndex = '1';
    }
    layer.style.display = '';
    layer.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;background:' + (dark ? VEIL : VEIL_LIGHT) + ',url(' + B + IMGS[eff] + ') center/cover no-repeat';
  }

  preload();
  setInterval(apply, 600);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
