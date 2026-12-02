/* 히어로 슬라이드 / 스크롤 고정 헤더 / 모바일 메뉴 */
(function () {
  // 프로젝트 정보 — 여기만 바꾸면 히어로 하단 문구가 바뀜 (제목, 유형·평수, 링크)
  var S = [
    ['[프로젝트명 1]', '[유형 · 평수]', '#'],
    ['[프로젝트명 2]', '[유형 · 평수]', '#'],
    ['[프로젝트명 3]', '[유형 · 평수]', '#'],
    ['[프로젝트명 4]', '[유형 · 평수]', '#']
  ];
  var INTERVAL = 5000;   // 자동 넘김 5초
  var SLIDE_MS = 1000;   // 넘어가는 시간 1초

  var n = S.length, i = 0, timer;
  var top = document.getElementById('top');
  var t = document.getElementById('track');
  var dots = [].slice.call(document.querySelectorAll('.dot'));
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function paint(anim) {
    t.style.transition = anim ? 'transform ' + SLIDE_MS + 'ms cubic-bezier(.7,0,.2,1)' : 'none';
    t.style.transform = 'translateX(-' + (i * 100) + '%)';
    var s = i % n;
    dots.forEach(function (d, k) { d.classList.toggle('on', k === s); });
    document.getElementById('cno').textContent = ('0' + (s + 1)).slice(-2);
    document.getElementById('ct').textContent = S[s][0];
    document.getElementById('cm').textContent = S[s][1];
    document.getElementById('cl').href = S[s][2];
  }
  function step(d) {
    var s = i % n;
    if (d > 0) {
      i = s + 1; paint(true);
      if (i === n) setTimeout(function () { i = 0; paint(false); }, SLIDE_MS); // 복제 슬라이드 → 처음으로 점프
    } else { i = (s - 1 + n) % n; paint(true); }
  }
  function start() { clearInterval(timer); if (!reduce) timer = setInterval(function () { step(1); }, INTERVAL); }
  function stop() { clearInterval(timer); }

  dots.forEach(function (d, k) { d.addEventListener('click', function () { i = k; paint(true); start(); }); });
  document.getElementById('next').addEventListener('click', function () { step(1); start(); });
  document.getElementById('prev').addEventListener('click', function () { step(-1); start(); });
  top.addEventListener('mouseenter', stop);
  top.addEventListener('mouseleave', start);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

  var sx = null; // 모바일 스와이프
  top.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  top.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { step(dx < 0 ? 1 : -1); start(); }
  }, { passive: true });

  // 히어로를 지나면 메뉴를 상단 고정(흰 반투명 + 블러, 높이 64px)
  var hd = top.querySelector('.site-header');
  function stick() { hd.classList.toggle('stuck', window.scrollY > top.offsetHeight - 70); }
  addEventListener('scroll', stick, { passive: true }); stick();

  paint(false); start();
})();

/* 모바일(≤560px) 풀스크린 메뉴 */
(function () {
  var nav = document.querySelector('.site-nav');
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'mnav-btn'; b.textContent = '메뉴';
  b.setAttribute('aria-expanded', 'false');
  function set(o) {
    nav.classList.toggle('open', o);
    b.textContent = o ? '닫기' : '메뉴';
    b.setAttribute('aria-expanded', o ? 'true' : 'false');
    document.body.style.overflow = o ? 'hidden' : '';
  }
  b.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.appendChild(b);
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
