/*!
 * pride.js — 5s confetti burst that renders ON TOP of the popup
 */
(function () {
  'use strict';

  function fire() {
    if (typeof confetti !== 'function') return;

    // Create a dedicated canvas on top of the popup
    var canvas = document.createElement('canvas');
    canvas.id = 'pride-confetti-canvas';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '10000'; // above #graffiti-intro (9999)
    document.body.appendChild(canvas);

    var myConfetti = confetti.create(canvas, { resize: true, useWorker: true });

    var end = Date.now() + (5 * 1000);
    var colors = ['#bb0000', '#ffffff'];

    (function frame() {
      myConfetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      myConfetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        // Clean up canvas after particles settle
        setTimeout(function () {
          if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }, 1500);
      }
    }());
  }

  // Expose for graffiti-intro.js
  window.runPride = fire;

  // Safety: if the confetti CDN hasn't loaded yet when called, retry briefly
  window.runPrideWhenReady = function () {
    if (typeof confetti === 'function') {
      fire();
      return;
    }
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (typeof confetti === 'function') {
        clearInterval(iv);
        fire();
      } else if (tries > 40) { // ~4 seconds
        clearInterval(iv);
      }
    }, 100);
  };
})();