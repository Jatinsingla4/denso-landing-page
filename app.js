/* DENSO Sense — Book a Demo form behaviour
   - real, typeable inputs with validation
   - working "I'm not a robot" captcha (click -> spinner -> green tick)
   - front-end only (no backend); shows a success message on valid submit */
(function () {
  'use strict';

  var form = document.getElementById('demoForm');
  if (!form) return;

  var captcha = document.getElementById('captcha');
  var success = document.getElementById('formSuccess');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var verified = false;
  var loading = false;

  function setErr(id, msg) {
    var note = form.querySelector('.err[data-for="' + id + '"]');
    if (note) {
      note.textContent = msg || '';
      note.classList.toggle('show', !!msg);
    }
    var field = document.getElementById(id);
    if (field && field.classList) field.classList.toggle('invalid', !!msg);
  }

  /* captcha: click / keyboard -> brief verifying spinner -> checked */
  function verify() {
    if (verified || loading) return;
    loading = true;
    captcha.classList.add('is-loading');
    setTimeout(function () {
      captcha.classList.remove('is-loading');
      captcha.classList.add('is-checked');
      captcha.setAttribute('aria-checked', 'true');
      verified = true;
      loading = false;
      setErr('captcha', '');
    }, 800);
  }

  captcha.addEventListener('click', verify);
  captcha.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      verify();
    }
  });

  /* clear a field's error as the user fixes it */
  ['f-name', 'f-email'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', function () { setErr(id, ''); });
  });

  /* ---- Real Use Cases: play videos on click ---- */
  (function () {
    var cards = document.querySelectorAll('.usecases .uc-card');
    var videos = document.querySelectorAll('.usecases .uc-card__video');

    function reset(card) {
      card.classList.remove('is-playing');
      var v = card.querySelector('.uc-card__video');
      if (v) v.removeAttribute('controls');
    }

    cards.forEach(function (card) {
      var video = card.querySelector('.uc-card__video');
      var play = card.querySelector('.uc-card__play');
      if (!video || !play) return;

      function start() {
        // pause any other playing video
        videos.forEach(function (v) {
          if (v !== video) { v.pause(); reset(v.closest('.uc-card')); }
        });
        card.classList.add('is-playing');
        video.setAttribute('controls', '');
        var p = video.play();
        if (p && p.catch) p.catch(function () { /* no source added yet */ });
      }

      play.addEventListener('click', start);
      video.addEventListener('ended', function () { reset(card); });
    });
  })();

  /* ---- Testimonials: flip cards play a video on click ---- */
  (function () {
    var cards = document.querySelectorAll('.testi-card');
    var videos = document.querySelectorAll('.testi-card__video');

    function reset(card) {
      if (!card) return;
      card.classList.remove('is-playing');
      var v = card.querySelector('.testi-card__video');
      if (v) { v.pause(); v.removeAttribute('controls'); }
    }

    cards.forEach(function (card) {
      var video = card.querySelector('.testi-card__video');
      var play = card.querySelector('.testi-card__play');
      if (!video || !play) return;

      play.addEventListener('click', function (e) {
        e.stopPropagation();
        videos.forEach(function (v) { if (v !== video) reset(v.closest('.testi-card')); });
        card.classList.add('is-playing');       // lock the card flipped while playing
        video.setAttribute('controls', '');
        var p = video.play();
        if (p && p.catch) p.catch(function () { /* video file not added yet */ });
      });

      video.addEventListener('ended', function () { reset(card); });
    });
  })();

  /* ---- FAQ: two-level accordion ---- */
  (function () {
    var cats = document.querySelectorAll('.faq-cat');

    // category level — single open at a time
    cats.forEach(function (cat) {
      var head = cat.querySelector('.faq-cat__head');
      if (!head) return;
      head.addEventListener('click', function () {
        var isOpen = cat.classList.contains('faq-cat--open');
        cats.forEach(function (c) {
          c.classList.remove('faq-cat--open');
          var h = c.querySelector('.faq-cat__head');
          if (h) h.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          cat.classList.add('faq-cat--open');
          head.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // question level — toggle answer independently
    document.querySelectorAll('.faq-q__row').forEach(function (row) {
      row.addEventListener('click', function () {
        var q = row.closest('.faq-q');
        var open = q.classList.toggle('faq-q--open');
        row.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  })();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('f-name');
    var email = document.getElementById('f-email');
    var agree = document.getElementById('f-agree');
    var ok = true;

    if (!name.value.trim()) { setErr('f-name', 'Please enter your name.'); ok = false; }
    else { setErr('f-name', ''); }

    if (!emailRe.test(email.value.trim())) { setErr('f-email', 'Please enter a valid email address.'); ok = false; }
    else { setErr('f-email', ''); }

    if (!verified) { setErr('captcha', 'Please confirm you are not a robot.'); ok = false; }

    if (!agree.checked) { setErr('f-agree', 'Please accept the Privacy Policy and Terms of Service.'); ok = false; }
    else { setErr('f-agree', ''); }

    if (!ok) return;

    /* success — no backend, just confirm to the user */
    var fields = form.querySelector('.form__fields');
    var button = form.querySelector('.btn-demo');
    if (fields) fields.style.display = 'none';
    if (button) button.style.display = 'none';
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
