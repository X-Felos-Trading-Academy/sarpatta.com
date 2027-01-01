/*!
 * Sarpatta — First-visit graffiti intro plugin
 * Self-contained: injects CSS + DOM, runs once per browser (localStorage)
 * Cyan theme — no yellow.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'sarpatta_intro_seen_v1';
  var AUTO_DISMISS_MS = 2800;

  // Check if already seen
  var seen = false;
  try { seen = localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) {}
  if (seen) return;

  // Respect reduced motion: skip animation, still show briefly? We'll just show without animation
  var reduced = false;
  try {
    reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  // Inject CSS
  var css = `
    #graffiti-intro{
      position:fixed; inset:0; z-index:9999;
      display:flex; align-items:center; justify-content:center;
      background:radial-gradient(circle at 50% 40%, #0a1c33 0%, #050a14 72%);
      opacity:1; transition:opacity .7s ease, visibility .7s ease;
      font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
    }
    #graffiti-intro.hide{opacity:0; visibility:hidden; pointer-events:none;}
    .spray-wrap{
      position:relative; text-align:center; padding:20px;
      transform:rotate(-3deg);
      animation:stampIn .9s cubic-bezier(.2,1.4,.4,1) both;
    }
    .spray-title{
      font-family:Impact,"Arial Black","Segoe UI Black",sans-serif;
      font-size:clamp(3.2rem,14vw,8.5rem);
      letter-spacing:0; line-height:.95;
      color:#00d1ff;
      text-transform:uppercase;
      text-shadow:
        3px 3px 0 #0369a1,
        6px 6px 0 rgba(59,232,255,.45),
        0 0 28px rgba(0,209,255,.7);
    }
    .spray-title span{letter-spacing:0; margin-left:0;}
    .spray-sub{
      margin-top:14px;
      font-family:"Comic Sans MS","Segoe Print",cursive;
      font-size:clamp(1rem,3vw,1.45rem);
      color:#3be8ff;
      letter-spacing:1px;
      text-shadow:2px 2px 0 rgba(0,0,0,.65), 0 0 14px rgba(0,209,255,.45);
      transform:rotate(2deg);
    }
    .spray-drip{
      position:absolute; bottom:-18px; width:6px; border-radius:0 0 6px 6px;
      background:#00d1ff; opacity:.85; animation:drip 1.6s ease-in forwards;
    }
    .spray-skip{
      position:absolute; bottom:28px; right:28px;
      background:transparent; border:1px solid #16324f; color:#8aa8c7;
      padding:6px 14px; border-radius:999px; font-size:.8rem; cursor:pointer;
    }
    .spray-skip:hover{color:#00d1ff; border-color:#00d1ff;}
    @keyframes stampIn{
      0%{transform:scale(2.4) rotate(-16deg); opacity:0;}
      60%{transform:scale(.92) rotate(-1deg); opacity:1;}
      100%{transform:scale(1) rotate(-3deg); opacity:1;}
    }
    @keyframes drip{0%{height:0} 100%{height:34px}}
    @media (prefers-reduced-motion:reduce){
      .spray-wrap{animation:none}
      .spray-drip{animation:none; height:20px}
    }
  `;

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // Build DOM
  var intro = document.createElement('div');
  intro.id = 'graffiti-intro';
  intro.setAttribute('aria-hidden', 'true');
  intro.innerHTML = `
    <div class="spray-wrap">
      <div class="spray-title">SAR<span>PATTA</span></div>
      <div class="spray-sub">Trading Pattarai — let's trade clean!</div>
      <span class="spray-drip" style="left:18%"></span>
      <span class="spray-drip" style="left:42%; animation-delay:.25s"></span>
      <span class="spray-drip" style="left:68%; animation-delay:.5s"></span>
      <span class="spray-drip" style="left:84%; animation-delay:.15s"></span>
    </div>
    <button class="spray-skip" id="skip-intro" type="button">Skip ×</button>
  `;

  function mount() {
    document.body.appendChild(intro);
    if (typeof window.runPride === 'function') {
      window.runPride();
    }
    var skip = document.getElementById('skip-intro');

    function hideIntro() {
      intro.classList.add('hide');
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
      setTimeout(function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, 800);
    }

    skip.addEventListener('click', hideIntro);
    setTimeout(hideIntro, AUTO_DISMISS_MS);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();