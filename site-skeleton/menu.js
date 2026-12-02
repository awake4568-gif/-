/* 모바일(≤560px) 풀스크린 메뉴 — 모든 페이지 공통 */
(function () {
  var nav = document.querySelector('.site-nav');
  if (!nav) return;
  var header = nav.closest('.site-header');
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'mnav-btn'; b.textContent = '메뉴';
  b.setAttribute('aria-expanded', 'false');
  function set(o) {
    nav.classList.toggle('open', o);
    if (header) header.classList.toggle('mopen', o);
    b.textContent = o ? '닫기' : '메뉴';
    b.setAttribute('aria-expanded', o ? 'true' : 'false');
    document.body.style.overflow = o ? 'hidden' : '';
  }
  b.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.appendChild(b);
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
