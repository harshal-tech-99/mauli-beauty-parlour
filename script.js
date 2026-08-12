/*!
 * Mauli Beauty Parlour — script.js
 * Pure Vanilla JS | No libraries
 */

'use strict';

/* ══════════════════════════════════════════
   HERO ANIMATIONS — fire immediately on load
══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.hero-content [data-aos]').forEach(function (el) {
    el.classList.add('aos-in');
  });
});

/* ══════════════════════════════════════════
   1. NAVBAR — sticky + active link
══════════════════════════════════════════ */
var navbar  = document.getElementById('navbar');
var nlinks  = document.querySelectorAll('.nlink');
var sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Solid class
  if (window.scrollY > 55) {
    navbar.classList.add('solid');
  } else {
    navbar.classList.remove('solid');
  }

  // Active nav link
  var current = '';
  sections.forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 110) {
      current = sec.id;
    }
  });
  nlinks.forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });

  // Back-to-top
  var btt = document.getElementById('btt');
  btt.classList.toggle('show', window.scrollY > 450);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load


/* ══════════════════════════════════════════
   3. SMOOTH ANCHOR SCROLL
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    var yOffset = 75;
    var y = target.getBoundingClientRect().top + window.scrollY - yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});


/* ══════════════════════════════════════════
   4. MOBILE HAMBURGER
══════════════════════════════════════════ */
var burger  = document.getElementById('burger');
var navMenu = document.getElementById('navMenu');

burger.addEventListener('click', function () {
  burger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu when a link is tapped
navMenu.querySelectorAll('.nlink').forEach(function (a) {
  a.addEventListener('click', function () {
    burger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});


/* ══════════════════════════════════════════
   5. BACK TO TOP
══════════════════════════════════════════ */
document.getElementById('btt').addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ══════════════════════════════════════════
   6. SCROLL REVEAL — IntersectionObserver
══════════════════════════════════════════ */
var revealIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-in');
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

// Observe everything with [data-aos] that isn't already inside hero
document.querySelectorAll('[data-aos]').forEach(function (el) {
  if (!el.closest('.hero')) {
    revealIO.observe(el);
  }
});


/* ══════════════════════════════════════════
   7. HERO SLIDESHOW
══════════════════════════════════════════ */
(function () {
  var slides = document.querySelectorAll('.hero-slide');
  var dots   = document.querySelectorAll('.dot');
  var current = 0;
  var timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function startAuto() { timer = setInterval(next, 5000); }
  function stopAuto()  { clearInterval(timer); }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      stopAuto(); goTo(i); startAuto();
    });
  });

  startAuto();
})();


/* ══════════════════════════════════════════
   8. LIGHTBOX
══════════════════════════════════════════ */
(function () {
  var items    = Array.from(document.querySelectorAll('.g-item'));
  var lb       = document.getElementById('lb');
  var lbBack   = document.getElementById('lbOverlay');
  var lbImg    = document.getElementById('lbImg');
  var lbCap    = document.getElementById('lbCap');
  var lbClose  = document.getElementById('lbClose');
  var lbPrev   = document.getElementById('lbPrev');
  var lbNext   = document.getElementById('lbNext');
  var cur = 0;

  function open(i) {
    cur = i;
    var item = items[i];
    lbImg.src = item.dataset.full || item.querySelector('img').src;
    lbCap.textContent = item.dataset.caption || '';
    lb.classList.add('open');
    lbBack.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbImg.style.opacity = '0';
    lbImg.onload = function () {
      lbImg.style.transition = 'opacity .35s ease';
      lbImg.style.opacity = '1';
    };
  }

  function close() {
    lb.classList.remove('open');
    lbBack.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { lbImg.src = ''; }, 400);
  }

  function prev() { open((cur - 1 + items.length) % items.length); }
  function next() { open((cur + 1) % items.length); }

  items.forEach(function (item, i) {
    item.addEventListener('click', function () { open(i); });
  });

  lbClose.addEventListener('click', close);
  lbBack.addEventListener('click', close);
  lbPrev.addEventListener('click', function (e) { e.stopPropagation(); prev(); });
  lbNext.addEventListener('click', function (e) { e.stopPropagation(); next(); });

  // Keyboard
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'Escape')     close();
  });

  // Touch swipe
  var tx = 0;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    var dx = tx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 45) { dx > 0 ? next() : prev(); }
  });
})();


/* ══════════════════════════════════════════
   9. TESTIMONIALS SLIDER
══════════════════════════════════════════ */
(function () {
  var track  = document.getElementById('testiTrack');
  var cards  = track.querySelectorAll('.testi-card');
  var tPrev  = document.getElementById('tPrev');
  var tNext  = document.getElementById('tNext');
  var idx = 0;

  function perView() {
    if (window.innerWidth <= 580) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function maxIdx() { return Math.max(0, cards.length - perView()); }

  function go(n) {
    idx = Math.max(0, Math.min(n, maxIdx()));
    var cardW = cards[0].offsetWidth + 28; // card width + gap approx
    track.style.transform = 'translateX(-' + (idx * cardW) + 'px)';
  }

  tPrev.addEventListener('click', function () { go(idx - 1); });
  tNext.addEventListener('click', function () { go(idx + 1); });
  window.addEventListener('resize', function () { go(0); });

  // Touch swipe
  var sx = 0;
  track.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    var dx = sx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 45) { dx > 0 ? go(idx + 1) : go(idx - 1); }
  });
})();


/* ══════════════════════════════════════════
   10. SERVICE CARD 3D TILT
══════════════════════════════════════════ */
(function () {
  // Only on non-touch devices
  if ('ontouchstart' in window) return;

  document.querySelectorAll('.svc-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r   = card.getBoundingClientRect();
      var x   = (e.clientX - r.left) / r.width  - 0.5;
      var y   = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = [
        'translateY(-10px)',
        'rotateX(' + (-y * 7) + 'deg)',
        'rotateY(' + (x  * 7) + 'deg)',
        'scale(1.02)'
      ].join(' ');
      card.style.transition = 'transform .1s ease, box-shadow .38s ease, border-color .38s';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform .38s cubic-bezier(.25,.46,.45,.94), box-shadow .38s ease, border-color .38s';
    });
  });
})();


/* ══════════════════════════════════════════
   11. HERO PARALLAX
══════════════════════════════════════════ */
(function () {
  var activeSlide = function () { return document.querySelector('.hero-slide.active'); };
  window.addEventListener('scroll', function () {
    var s = activeSlide();
    if (!s) return;
    var y = window.scrollY;
    if (y < window.innerHeight) {
      s.style.transform = 'translateY(' + (y * 0.28) + 'px) scale(1.07)';
    }
  }, { passive: true });
})();


/* ══════════════════════════════════════════
   12. STAGGERED SERVICE CARD REVEAL DELAY
══════════════════════════════════════════ */
(function () {
  var cards = document.querySelectorAll('.svc-card[data-aos]');
  // Reset delay so each row of 4 staggers nicely
  cards.forEach(function (card, i) {
    var colDelay = parseInt(card.getAttribute('data-aos-delay') || 0);
    card.style.transitionDelay = colDelay + 'ms';
  });
})();
