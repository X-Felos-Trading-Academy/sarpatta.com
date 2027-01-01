/*!
 * pride.js — Confetti burst triggered alongside the first-visit popup
 */
(function () {
  'use strict';

  function runPride() {
    if (typeof confetti !== 'function') return;

    var end = Date.now() + (15 * 1000);
    var colors = ['#bb0000', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }

  // Expose so graffiti-intro.js (or anything else) can trigger it
  window.runPride = runPride;

  // Auto-run if the script is loaded standalone
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runPride);
  } else {
    runPride();
  }
})();