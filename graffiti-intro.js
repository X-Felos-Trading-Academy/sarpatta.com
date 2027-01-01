/*!
 * Sarpatta — First-visit graffiti intro plugin
 * Two slides: SAR PATTA → Happy New Year
 * Cyan theme, 5s confetti, once per browser.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'sarpatta_intro_seen_v1';
  var SLIDE1_MS = 1800;   // SAR PATTA duration
  var SLIDE2_MS = 2000;   // Happy New Year duration
  var FADE_MS = 800;

  var seen = false;
  try { seen = localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) {}
  if (seen) return;

  var css = `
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
  style.textContent = css;
  document.head.appendChild(style);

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

  function mount() {
    document.body.appendChild(intro);

    // 5s confetti alongside popup
    if (typeof window.runPrideWhenReady === 'function') {
      window.runPrideWhenReady();
    } else if (typeof window.runPride === 'function') {
      window.runPride();
    }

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

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();