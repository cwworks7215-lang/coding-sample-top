/* ヒサワ技研 TOP  （外部ライブラリなし） */
(function () {
  'use strict';

  /* ---------- キービジュアル：3枚フェード切替 ---------- */
  var kv = document.getElementById('kv');
  if (kv) {
    var slides = kv.querySelectorAll('.kv__slide');
    var dots = kv.querySelectorAll('.kv__dots button');
    var cur = 0, timer;
    var show = function (n) {
      slides[cur].classList.remove('is-active');
      dots[cur].classList.remove('is-active');
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add('is-active');
      dots[cur].classList.add('is-active');
    };
    var start = function () { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 5000); };
    dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); start(); }); });
    start();
  }

  /* ---------- グローバルナビ：ドロップダウン（アコーディオン） ---------- */
  var subs = document.querySelectorAll('.gnav__item.has-sub');
  var closeAll = function (except) {
    subs.forEach(function (li) {
      if (li !== except) { li.classList.remove('is-open'); li.querySelector('.gnav__toggle').setAttribute('aria-expanded', 'false'); }
    });
  };
  subs.forEach(function (li) {
    var btn = li.querySelector('.gnav__toggle');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.classList.contains('is-open');
      closeAll(li);
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    // PCはホバーでも開く
    li.addEventListener('mouseenter', function () { if (window.innerWidth >= 768) { closeAll(li); li.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); } });
    li.addEventListener('mouseleave', function () { if (window.innerWidth >= 768) { li.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); } });
  });
  document.addEventListener('click', function () { if (window.innerWidth >= 768) closeAll(); });

  /* ---------- SP：全画面メニュー ---------- */
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    });
    document.querySelectorAll('.gnav a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---------- 製品紹介：スライダー（ループ） ---------- */
  var slider = document.getElementById('productSlider');
  if (slider) {
    var track = slider.querySelector('.slider__track');
    var vp = slider.querySelector('.slider__viewport');
    var orig = Array.prototype.slice.call(track.children);
    var n = orig.length;
    // ループ用に前後へ複製
    orig.forEach(function (c) { track.appendChild(c.cloneNode(true)); });
    orig.slice().reverse().forEach(function (c) { track.insertBefore(c.cloneNode(true), track.firstChild); });
    var idx = n, busy = false;
    var step = function () {
      var c = track.children[0];
      return c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0);
    };
    var offset = function () {
      // SPは中央寄せ（デザインどおり左右に前後のカードがのぞく）
      if (window.innerWidth < 768) return (vp.clientWidth - track.children[0].getBoundingClientRect().width) / 2;
      return 0;
    };
    var place = function (anim) {
      track.style.transition = anim ? '' : 'none';
      track.style.transform = 'translateX(' + (offset() - idx * step()) + 'px)';
    };
    var go = function (d) {
      if (busy) return; busy = true;
      idx += d; place(true);
    };
    track.addEventListener('transitionend', function () {
      if (idx >= n * 2) { idx -= n; place(false); }
      if (idx < n) { idx += n; place(false); }
      busy = false;
    });
    slider.querySelector('.slider__prev').addEventListener('click', function () { go(-1); });
    slider.querySelector('.slider__next').addEventListener('click', function () { go(1); });
    // スワイプ
    var sx = null;
    vp.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    vp.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });
    window.addEventListener('resize', function () { place(false); });
    place(false);
  }
})();
