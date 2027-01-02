document.getElementById('yr').textContent = new Date().getFullYear();

const form = document.getElementById('regForm');
const msg = document.getElementById('regMsg');
const copyBtn = document.getElementById('copyBtn');
const mailBtn = document.getElementById('mailBtn');
const preview = document.getElementById('preview');

const pad = n => String(n).padStart(2, '0');
const todayDDMMYYYY = () => { const d = new Date(); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; };
const endDDMMYYYY = days => { const d = new Date(); d.setDate(d.getDate() + Number(days || 30)); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; };

function collect() {
  const fd = new FormData(form);
  const duration = String(fd.get('duration') || '30');
  return {
    first_name: String(fd.get('first_name') || '').trim(),
    last_name: String(fd.get('last_name') || '').trim(),
    userid: String(fd.get('userid') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    phone: String(fd.get('phone') || '').trim(),
    telegram_id: String(fd.get('telegram_id') || '').trim(),
    plan: String(fd.get('plan') || 'monthly'),
    subscription_start_date: todayDDMMYYYY(),
    subscription_end_date: endDDMMYYYY(duration),
  };
}

function messageText(r) {
  return [
    'New access request — Sarpatta Trading Pattarai',
    '',
    `Name:         ${r.first_name} ${r.last_name}`,
    `User ID:      ${r.userid}`,
    `Email:        ${r.email}`,
    `Phone:        ${r.phone || '-'}`,
    `Telegram ID:  ${r.telegram_id}`,
    `Plan:         ${r.plan}`,
    `Subscription: ${r.subscription_start_date} → ${r.subscription_end_date}`,
  ].join('\n');
}

function validate() {
  if (!form.reportValidity()) return false;
  const r = collect();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) { msg.className = 'form-msg err'; msg.textContent = '⚠ Please enter a valid email.'; return false; }
  if (!/^[A-Za-z0-9._\-@]{2,64}$/.test(r.userid)) { msg.className = 'form-msg err'; msg.textContent = '⚠ User ID: letters, digits, . _ - @ (2–64 chars).'; return false; }
  if (!/^\d{3,15}$/.test(r.telegram_id)) { msg.className = 'form-msg err'; msg.textContent = '⚠ Telegram ID should be your numeric user id.'; return false; }
  return true;
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    ta.remove(); return ok;
  }
}

copyBtn.addEventListener('click', async () => {
  msg.className = 'form-msg';
  msg.textContent = '';
  if (!validate()) return;
  const r = collect();
  const text = messageText(r);
  const ok = await copyText(text);
  preview.textContent = text;
  const subject = encodeURIComponent(`Access request — ${r.first_name} ${r.last_name} (${r.userid})`);
  mailBtn.href = `mailto:admin@sarpatta.com?subject=${subject}`;
  if (ok) {
    msg.className = 'form-msg ok';
    msg.textContent = '✅ Copied. Now click “Email admin@sarpatta.com”, paste the details into the email body, and send.';
  } else {
    msg.className = 'form-msg err';
    msg.textContent = '⚠ Could not copy automatically — select the text in the box below, copy it, and email admin@sarpatta.com.';
  }
});

form.addEventListener('input', () => {
  const r = collect();
  const subject = encodeURIComponent(`Access request — ${r.first_name} ${r.last_name} (${r.userid})`.replace(/\s+/g, ' ').trim());
  mailBtn.href = `mailto:admin@sarpatta.com?subject=${subject}`;
});

/* =========================================================
   MOTION: reveals, hero tilt, parallax
   ========================================================= */
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var target = id === '#top' ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var groups = new Map();
    items.forEach(function (el) {
      var p = el.parentElement;
      var i = groups.get(p) || 0;
      el.style.setProperty('--rd', (Math.min(i, 8) * 0.07) + 's');
      groups.set(p, i + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  var g = document.querySelector('.cc-chart .candles');
  if (g) {
    var pts = [[20,200],[70,140],[105,170],[170,95],[205,128],[270,60],[300,88],[370,38]];
    var svgNS = 'http://www.w3.org/2000/svg';
    for (var k = 0; k < pts.length - 1; k++) {
      var a = pts[k], b = pts[k + 1];
      for (var s = 0; s < 3; s++) {
        var t = (s + 0.5) / 3;
        var x = a[0] + (b[0] - a[0]) * t;
        var y = a[1] + (b[1] - a[1]) * t;
        var up = b[1] < a[1];
        var h = 12 + ((k * 7 + s * 5) % 10);
        var wick = document.createElementNS(svgNS, 'line');
        wick.setAttribute('x1', x); wick.setAttribute('x2', x);
        wick.setAttribute('y1', y - h / 2 - 6); wick.setAttribute('y2', y + h / 2 + 6);
        wick.setAttribute('stroke', up ? '#0F8A5F' : '#FF6B4A'); wick.setAttribute('stroke-width', '1.2');
        var body = document.createElementNS(svgNS, 'rect');
        body.setAttribute('x', x - 3.5); body.setAttribute('y', y - h / 2);
        body.setAttribute('width', 7); body.setAttribute('height', h);
        body.setAttribute('fill', up ? '#0F8A5F' : '#FF6B4A'); body.setAttribute('opacity', '.55');
        g.appendChild(wick); g.appendChild(body);
      }
    }
  }

  var tilt = document.getElementById('tilt');
  var hero = document.querySelector('.hero');
  if (tilt && hero && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = 'rotateY(' + (px * 14) + 'deg) rotateX(' + (-py * 10) + 'deg)';
    });
    hero.addEventListener('mouseleave', function () { tilt.style.transform = ''; });
  }

  var blobs = document.querySelectorAll('.ambient .blob, .ambient .rings');
  if (!reduceMotion) {
    var onScroll = function () {
      var y = window.scrollY;
      blobs.forEach(function (b, i) { b.style.translate = '0 ' + (-y * (0.04 + i * 0.025)) + 'px'; });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();

/* =========================================================
   LEARN / VIDEO TUTORIAL MODAL
   ========================================================= */
(function () {
  // Map clips to the exact filenames in your repo folder.
  // If you rename them later, update only this list.
  var videos = [
    {
      title: "Topic 1: Uptrend Structure",
      src: "/learn/1.X-Felos%20-%20Uptrend.html"
    },
    {
      title: "Topic 2: Downtrend Structure",
      src: "/learn/2.X-Felos%20-Downtrend.html"
    },
    {
      title: "Topic 3: Complete Market Structure",
      src: "/learn/3.X-Felos%20-%20Final%20Structure.html"
    }
  ];

  var modal = document.getElementById("videoModal");
  var frame = document.getElementById("videoFrame");
  var titleEl = document.getElementById("videoModalTitle");
  var openTab = document.getElementById("videoOpenTab");
  var closeBtn = document.getElementById("videoClose");
  var fullBtn = document.getElementById("videoFullscreen");
  var cards = document.querySelectorAll(".video-card");

  if (!modal || !frame) return;

  function openVideo(idx) {
    var v = videos[idx];
    if (!v) return;
    titleEl.textContent = v.title;
    frame.src = v.src;
    openTab.href = v.src;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeVideo() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    frame.src = "about:blank";
    document.body.style.overflow = "";
  }

  cards.forEach(function (card) {
    var idx = Number(card.getAttribute("data-video"));
    card.addEventListener("click", function () { openVideo(idx); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openVideo(idx);
      }
    });
  });

  closeBtn.addEventListener("click", closeVideo);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeVideo();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeVideo();
    }
  });

  fullBtn.addEventListener("click", function () {
    var wrap = modal.querySelector(".video-modal-frame-wrap");
    if (!document.fullscreenElement) {
      if (wrap.requestFullscreen) wrap.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });
})();
