/* Starship — site scripts. No dependencies. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Mobile nav ---------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('open', !open);
    });
  }

  /* ---- Hero carousel -------------------------------------------------
     CHANGE #1: the three hero mocks (spaceman / dog + unicorn / flying pig)
     cross-fade and each carries its own slow pan or zoom. The Ken Burns
     movement itself lives in CSS; this only drives which slide is active. */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dots button'));
  if (slides.length > 1) {
    var idx = 0;
    var timer = null;

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle('active', i === idx);
        // restart the CSS pan/zoom on the slide becoming visible
        if (i === idx && !reduced) {
          var img = s.querySelector('img');
          if (img) { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }
        }
      });
      dots.forEach(function (d, i) { d.setAttribute('aria-selected', String(i === idx)); });
    }

    function start() { if (!reduced) { stop(); timer = setInterval(function () { show(idx + 1); }, 7000); } }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { show(i); start(); });
    });

    var stage = document.querySelector('.hero-stage');
    if (stage) {
      stage.addEventListener('mouseenter', stop);
      stage.addEventListener('mouseleave', start);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { start(); }
    });

    show(0);
    start();
  }

  /* ---- Work filters (Our Work page) ---------------------------------- */
  var filterBar = document.querySelector('.work-filters');
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.work-card'));
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var cat = btn.dataset.filter;
      filterBar.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      cards.forEach(function (c) {
        var match = cat === 'all' || (c.dataset.cats || '').split(' ').indexOf(cat) > -1;
        c.style.display = match ? '' : 'none';
      });
    });
  }

  /* ---- Scroll reveal --------------------------------------------------
     CHANGE #2: never applied to work/portfolio imagery — those stay still. */
  var revealTargets = document.querySelectorAll('.reveal');
  if (revealTargets.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealTargets.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- Contact form (FormSubmit AJAX) -------------------------------- */
  var form = document.getElementById('starship-contact');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('form-status');
      var button = form.querySelector('button[type="submit"]');
      var data = new FormData(form);
      data.append('_replyto', data.get('email'));

      button.disabled = true;
      var original = button.textContent;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';

      fetch('https://formsubmit.co/ajax/captainofstarship@gmail.com', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('bad response');
          status.textContent = 'Thanks — message sent. We will be in touch shortly.';
          status.className = 'form-status ok';
          form.reset();
          button.textContent = 'Sent';
        })
        .catch(function () {
          status.textContent = 'Something went wrong. Please email info@starship.com.au or call 0400 284 411.';
          status.className = 'form-status err';
          button.disabled = false;
          button.textContent = original;
        });
    });
  }

  /* ---- Footer year ---------------------------------------------------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
