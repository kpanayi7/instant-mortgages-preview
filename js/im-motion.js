/* Instant Mortgages v2 motion (20 Oct 2026). Runs alongside the AMP motion kit.
   - Journey tracker: lights its five stages once when it comes into view (CSS transitions,
     nothing loops). Without JS or with reduced motion every stage simply shows as done.
   - Brand film: plays once, muted, when half on screen; pauses off screen; rests on its end
     card with Replay / Sound on. Reduced motion: native controls, never autoplays.
   - "Watch our introduction" links: glide to the film and play it with sound. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function journeys() {
    var list = document.querySelectorAll('[data-journey]');
    if (!list.length) return;
    if (reduce || !hasIO) { list.forEach(function (j) { j.classList.add('is-played'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-played'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -30% 0px' });
    list.forEach(function (j) { io.observe(j); });
  }

  function films() {
    document.querySelectorAll('[data-film]').forEach(function (box) {
      var v = box.querySelector('video'), ui = box.querySelector('.film-ui');
      var sound = box.querySelector('.film-sound'), replay = box.querySelector('.film-replay');
      if (!v || !ui || reduce || !hasIO) return;
      v.removeAttribute('controls');
      ui.hidden = false;
      var played = false;
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !played) { played = true; v.play().catch(function () { v.setAttribute('controls', ''); ui.hidden = true; }); }
          else if (!e.isIntersecting && !v.paused) { v.pause(); played = false; }
        });
      }, { threshold: 0.5 }).observe(v);
      box.imPlayWithSound = function () {   // the visitor asked for it, so sound is allowed
        played = true; v.muted = false; sound.setAttribute('aria-pressed', 'true'); sound.textContent = 'Sound off';
        replay.hidden = true; v.currentTime = 0; v.play();
      };
      v.addEventListener('ended', function () { replay.hidden = false; });
      replay.addEventListener('click', function () { replay.hidden = true; v.currentTime = 0; v.play(); });
      sound.addEventListener('click', function () {
        v.muted = !v.muted;
        sound.setAttribute('aria-pressed', v.muted ? 'false' : 'true');
        sound.textContent = v.muted ? 'Sound on' : 'Sound off';
        if (!v.muted && (v.ended || v.paused)) { replay.hidden = true; if (v.ended) v.currentTime = 0; v.play(); }
      });
    });
    document.querySelectorAll('[data-film-play]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        var target = document.querySelector(a.getAttribute('href'));
        var box = target && target.querySelector('[data-film]');
        if (!box) return;
        ev.preventDefault();
        box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
        if (box.imPlayWithSound) box.imPlayWithSound();
        else { var v = box.querySelector('video'); v.muted = false; v.currentTime = 0; v.play(); }
      });
    });
  }

  function init() { journeys(); films(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
