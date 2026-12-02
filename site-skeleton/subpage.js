/* 하위 페이지 동작: 목록 거르기·더보기, 상세 버튼, About 효과. 해당 요소가 있을 때만 동작합니다. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ---- WORK: 분류 탭 + 더 보기 ---- */
  var grid = $('.grid');
  if (grid && $('.tabs')) {
    var cards = $$('.card', grid), tabs = $$('.tabs button');
    var moreWrap = $('.more-btn'), moreBtn = moreWrap && $('button', moreWrap);
    var FIRST = +(moreWrap && moreWrap.getAttribute('data-first')) || 12;
    var STEP = +(moreWrap && moreWrap.getAttribute('data-step')) || 12;
    var filter = 'all', shown = FIRST;
    function render() {
      var list = cards.filter(function (c) { return filter === 'all' || c.getAttribute('data-k') === filter; });
      cards.forEach(function (c) { c.hidden = list.indexOf(c) < 0; c.classList.toggle('is-more', list.indexOf(c) >= shown); });
      if (moreWrap) moreWrap.hidden = list.length <= shown;
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.getAttribute('data-f') === filter ? 'true' : 'false'); });
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { filter = t.getAttribute('data-f'); shown = FIRST; render(); }); });
    if (moreBtn) moreBtn.addEventListener('click', function () { shown += STEP; render(); });
    var h = location.hash.replace('#', '');
    if (h && tabs.some(function (t) { return t.getAttribute('data-f') === h; })) filter = h;
    render();
  }

  /* ---- PROJECT: 사진 더 보기 + 목록 돌아가기 버튼 ---- */
  var gal = $('.gallery');
  if (gal) {
    var figs = $$('figure', gal), mw = $('.more-btn'), mb = mw && $('button', mw);
    var first = +(mw && mw.getAttribute('data-first')) || 7;
    figs.forEach(function (f, i) { if (i >= first) f.classList.add('is-more'); });
    if (mb) {
      var rest = figs.length - first;
      if (rest <= 0) mw.hidden = true; else mb.textContent = '사진 더 보기 · ' + rest + '장';
      mb.addEventListener('click', function () { figs.forEach(function (f) { f.classList.remove('is-more'); }); mw.hidden = true; });
    }
    var pb = $('.pback');
    if (pb) addEventListener('scroll', function () { pb.classList.toggle('show', scrollY > 400); }, { passive: true });
  }

  /* ---- 스크롤 등장 (.rv2) / 3단 라인 (.st-how) ---- */
  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15 });
  $$('.rv2, .st-how').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });

  /* ---- ABOUT: 바뀌는 단어 ---- */
  var words = $$('.rot i');
  if (words.length) {
    var k = 0; words[0].classList.add('on');
    setInterval(function () {
      words[k].classList.remove('on'); words[k].classList.add('out');
      var prev = words[k]; setTimeout(function () { prev.classList.remove('out'); }, 700);
      k = (k + 1) % words.length; words[k].classList.add('on');
    }, 2200);
  }

  /* ---- ABOUT: 소개 문장이 스크롤에 따라 진해짐 ---- */
  var ip = $('.st-intro p');
  if (ip) {
    var spans = ip.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w dim">' + w + '</span>'; });
    ip.innerHTML = spans.join(' ');
    var ws = $$('.w', ip);
    var upd = function () {
      var r = ip.getBoundingClientRect(), vh = innerHeight;
      var p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
      var n = Math.round(p * ws.length);
      ws.forEach(function (w, i) { w.classList.toggle('dim', i >= n); });
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* ---- ABOUT: 분야 목록에 올리면 항목 펼침 + 사진 교체 ---- */
  var cats = $$('.cats li'), sl = $$('.cat-ph .sl');
  if (cats.length) {
    var on = function (i) {
      cats.forEach(function (c, j) { c.classList.toggle('on', i === j); });
      sl.forEach(function (s, j) { s.classList.toggle('on', i === j); });
    };
    cats.forEach(function (c, i) { c.addEventListener('mouseenter', function () { on(i); }); c.addEventListener('focus', function () { on(i); }); });
    on(0);
  }
})();
