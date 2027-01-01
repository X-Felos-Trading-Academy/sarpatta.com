/*!
 * Sarpatta — TEMPORARY New Year pack
 * Contains: header marquee + two-slide popup + 5s confetti burst
 * Delete this file and its <script> line in index.html after this week.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'sarpatta_intro_seen_v2';
  var SLIDE1_MS = 1800;
  var SLIDE2_MS = 2000;
  var FADE_MS = 800;
  var CONFETTI_MS = 5000;

  // 1. Inject marquee into header
  function injectMarquee() {
    var header = document.querySelector('header.top');
    if (!header || document.querySelector('.header-marquee')) return;
    var marquee = document.createElement('div');
    marquee.className = 'header-marquee';
    marquee.setAttribute('aria-hidden', 'true');
    marquee.innerHTML = `
      <div class="marquee-track">
        🎉 Welcome to Sarpatta Trading Pattarai <span class="sep">·</span>
        Wishing you a happy, profitable New Year! 🎆 <span class="sep">·</span>
        Market Structure · Dealing Ranges · Optimal Entry · Telegram Alerts <span class="sep">·</span>
        Trade clean, stay disciplined. <span class="sep">·</span>
        🎉 Welcome to Sarpatta Trading Pattarai <span class="sep">·</span>
        Wishing you a happy, profitable New Year! 🎆
      </div>
    `;
    header.appendChild(marquee);
  }

  // 2. Inject CSS for marquee + popup
  function injectCSS() {
    var css = `
      .header-marquee{
        width:100%;overflow:hidden;
        border-top:1px solid var(--line);
        background:linear-gradient(90deg, rgba(0,209,255,.08), rgba(14,165,233,.05));
        white-space:nowrap;padding:7px 0;
      }
      .marquee-track{
        display:inline-block;padding-left:100%;
        animation:marquee-scroll 26s linear infinite;
        font-size:13px;font-weight:600;letter-spacing:.4px;
        color:var(--neon2);
      }
      .marquee-track .sep{margin:0 18px;color:var(--muted)}
      @keyframes marquee-scroll{
        0%{transform:translateX(0)}
        100%{transform:translateX(-100%)}
      }
      @media (max-width:640px){
        .marquee-track{font-size:12px}
        .marquee-track .sep{margin:0 12px}
      }
      @media (prefers-reduced-motion:reduce){
        .marquee-track{animation:none;padding-left:0;white-space:normal;display:block}
      }

      #graffiti-intro{
        position:fixed; inset:0; z-index:9999;
        display:flex; align-items:center; justify-content:center;
        padding:16px;
        background:radial-gradient(circle at 50% 40%, #0a1c33 0%, #050a14 72%);
        opacity:1; transition:opacity ${FADE_MS}ms ease, visibility ${FADE_MS}ms ease;
        font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
        overflow:hidden;
      }
      #graffiti-intro.hide{opacity:0; visibility:hidden; pointer-events:none;}
      .spray-wrap{
        position:relative; text-align:center; padding:12px;
        max-width:100%;
        transform:rotate(-3deg);
        animation:stampIn .9s cubic-bezier(.2,1.4,.4,1) both;
        transition:opacity .35s ease, transform .35s ease;
      }
      .spray-wrap.swap-out{opacity:0; transform:scale(.85) rotate(-3deg);}
      .spray-wrap.swap-in{opacity:1; transform:scale(1) rotate(-3deg);}
      .spray-title{
        font-family:Impact,"Arial Black","Segoe UI Black",sans-serif;
        font-size:clamp(2.2rem,13vw,8.5rem);
        letter-spacing:0; line-height:.95;
        color:#00d1ff;
        text-transform:uppercase;
        text-shadow:
          3px 3px 0 #0369a1,
          6px 6px 0 rgba(59,232,255,.45),
          0 0 28px rgba(0,209,255,.7);
        white-space:nowrap;
      }
      .spray-title span{letter-spacing:0; margin-left:0;}
      .spray-sub{
        margin-top:14px;
        font-family:"Comic Sans MS","Segoe Print",cursive;
        font-size:clamp(.85rem,3vw,1.45rem);
        color:#3be8ff;
        letter-spacing:1px;
        text-shadow:2px 2px 0 rgba(0,0,0,.65), 0 0 14px rgba(0,209,255,.45);
        transform:rotate(2deg);
      }
      .ny-title{
        font-family:Impact,"Arial Black","Segoe UI Black",sans-serif;
        font-size:clamp(2.2rem,14vw,7.5rem);
        line-height:1;
        color:#3be8ff;
        text-transform:uppercase;
        letter-spacing:1px;
        text-shadow:
          3px 3px 0 #0369a1,
          6px 6px 0 rgba(0,209,255,.5),
          0 0 32px rgba(0,209,255,.8);
        white-space:nowrap;
      }
      .ny-sub{
        margin-top:14px;
        font-family:"Comic Sans MS","Segoe Print",cursive;
        font-size:clamp(.9rem,3vw,1.4rem);
        color:#00d1ff;
        letter-spacing:1px;
        text-shadow:2px 2px 0 rgba(0,0,0,.65), 0 0 14px rgba(0,209,255,.45);
        transform:rotate(1.5deg);
      }
      .spray-drip{
        position:absolute; bottom:-18px; width:6px; border-radius:0 0 6px 6px;
        background:#00d1ff; opacity:.85; animation:drip 1.6s ease-in forwards;
      }
      .spray-skip{
        position:absolute; bottom:20px; right:20px;
        background:transparent; border:1px solid #16324f; color:#8aa8c7;
        padding:8px 14px; border-radius:999px; font-size:.8rem;
        cursor:pointer; min-height:40px;
      }
      .spray-skip:hover{color:#00d1ff; border-color:#00d1ff;}
      .slide-dots{
        position:absolute; bottom:26px; left:50%; transform:translateX(-50%);
        display:flex; gap:8px;
      }
      .slide-dots span{
        width:8px; height:8px; border-radius:50%;
        background:rgba(138,168,199,.45);
      }
      .slide-dots span.active{background:#00d1ff; box-shadow:0 0 10px rgba(0,209,255,.7);}
      @keyframes stampIn{
        0%{transform:scale(2.4) rotate(-16deg); opacity:0;}
        60%{transform:scale(.92) rotate(-1deg); opacity:1;}
        100%{transform:scale(1) rotate(-3deg); opacity:1;}
      }
      @keyframes drip{0%{height:0} 100%{height:34px}}
      @media (max-width:480px){
        .spray-title{font-size:clamp(2rem,17vw,4rem);}
        .ny-title{font-size:clamp(1.7rem,15vw,3.6rem);}
        .spray-sub{font-size:clamp(.8rem,4vw,1.1rem);}
        .ny-sub{font-size:clamp(.8rem,4vw,1.1rem);}
        .spray-skip{bottom:14px; right:14px;}
        .slide-dots{bottom:20px;}
      }
      @media (prefers-reduced-motion:reduce){
        .spray-wrap{animation:none}
        .spray-drip{animation:none; height:20px}
      }
    `;
    var style = document.createElement('style');
    style.id = 'newyear-temp-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // 3. Load canvas-confetti dynamically
  function loadConfetti(cb) {
    if (typeof window.confetti === 'function') { cb(); return; }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
    s.async = true;
    s.onload = cb;
    s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  // 4. 5s confetti on top of the popup
  function runPride() {
    if (typeof window.confetti !== 'function') return;

    var canvas = document.createElement('canvas');
    canvas.id = 'pride-confetti-canvas';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '10000';
    document.body.appendChild(canvas);

    var myConfetti = window.confetti.create(canvas, { resize: true, useWorker: true });
    var end = Date.now() + CONFETTI_MS;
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
        setTimeout(function () {
          if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }, 1500);
      }
    }());
  }

  // 5. Two-slide popup
  function showPopup() {
    var seen = false;
    try { seen = localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) {}
    if (seen) return;

    var intro = document.createElement('div');
    intro.id = 'graffiti-intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = `
      <div class="spray-wrap" id="slide-wrap">
        <div id="slide-content">
          <div class="spray-title">SAR<span>PATTA</span></div>
          <div class="spray-sub">Trading Pattarai — let's trade clean!</div>
          <span class="spray-drip" style="left:18%"></span>
          <span class="spray-drip" style="left:42%; animation-delay:.25s"></span>
          <span class="spray-drip" style="left:68%; animation-delay:.5s"></span>
          <span class="spray-drip" style="left:84%; animation-delay:.15s"></span>
        </div>
      </div>
      <div class="slide-dots" aria-hidden="true">
        <span id="dot1" class="active"></span>
        <span id="dot2"></span>
      </div>
      <button class="spray-skip" id="skip-intro" type="button">Skip ×</button>
    `;
    document.body.appendChild(intro);

    loadConfetti(runPride);

    var skip = document.getElementById('skip-intro');
    var slideWrap = document.getElementById('slide-wrap');
    var slideContent = document.getElementById('slide-content');
    var dot1 = document.getElementById('dot1');
    var dot2 = document.getElementById('dot2');
    var dismissed = false;
    var timers = [];

    function hideIntro() {
      if (dismissed) return;
      dismissed = true;
      timers.forEach(clearTimeout);
      intro.classList.add('hide');
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
      setTimeout(function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, FADE_MS);
    }

    function showSlide2() {
      if (dismissed) return;
      slideWrap.classList.add('swap-out');
      setTimeout(function () {
        slideContent.innerHTML = `
          <div class="ny-title">Happy New Year</div>
          <div class="ny-sub">Wishing you a profitable &amp; disciplined year ahead! 🎆</div>
        `;
        dot1.classList.remove('active');
        dot2.classList.add('active');
        slideWrap.classList.remove('swap-out');
        slideWrap.classList.add('swap-in');
        timers.push(setTimeout(hideIntro, SLIDE2_MS));
      }, 350);
    }

    skip.addEventListener('click', hideIntro);
    timers.push(setTimeout(showSlide2, SLIDE1_MS));
  }

  function init() {
    injectCSS();
    injectMarquee();
    showPopup();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();