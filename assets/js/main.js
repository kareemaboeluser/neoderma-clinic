document.documentElement.classList.add('js');
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        setTimeout(function () { e.target.classList.add('in'); }, (i % 3) * 70);
        io.unobserve(e.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (t) { io.observe(t); });
  } else { rv.forEach(function (t) { t.classList.add('in'); }); }

  var list = document.getElementById('treatList');
  var prevT = document.getElementById('prevT');
  var prevD = document.getElementById('prevD');
  if (list && prevT && prevD) {
    var rows = [].slice.call(list.querySelectorAll('.row'));
    var pick = function (row) {
      rows.forEach(function (r) { r.classList.toggle('is-on', r === row); });
      prevT.textContent = row.dataset.t;
      prevD.textContent = row.dataset.d;
    };
    rows.forEach(function (r) {
      r.addEventListener('pointerenter', function () { pick(r); });
      r.addEventListener('focus', function () { pick(r); });
      r.addEventListener('click', function () { pick(r); });
    });
    pick(rows[0]);
  }

  var hd = document.getElementById('hd');
  if (hd) {
    var s = function () { hd.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', s, { passive: true });
    s();
  }
})();
