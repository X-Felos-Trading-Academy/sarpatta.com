/*!
 * pride.js — 5s confetti burst triggered alongside the first-visit popup
 */
(function () {
  'use strict';

  function runPride() {
    if (typeof confetti !== 'function') return;

    var end = Date.now() + (5 * 1000); // 5 seconds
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

  window.runPride = runPride;
})();