'use strict';

/* ═══════════════════════════════════════════
   NeuroLink v2 — script.js
   ═══════════════════════════════════════════ */

// ── State ────────────────────────────────────
const state = {
  signal:      0,
  activations: 0,
  messages:    0,
  cardVisible: true,
  startTime:   Date.now(),
};

// ── DOM ──────────────────────────────────────
const $ = id => document.getElementById(id);

const D = {
  themeBtn:    $('theme-toggle'),
  outMsg:      $('output-message'),
  sigCount:    $('signal-count'),
  sigBar:      $('signal-bar'),
  card:        $('demo-card'),
  nodeHidden:  $('node-hidden'),
  cardText:    $('card-text'),
  inputText:   $('input-text'),
  logHistory:  $('log-history'),
  statAct:     $('stat-activations'),
  statUp:      $('stat-uptime'),
  statMsg:     $('stat-messages'),
  gsSignal:    $('gs-signal'),
  gsAct:       $('gs-activations'),
  gsMsg:       $('gs-messages'),
  gsUp:        $('gs-uptime'),
  gsBar:       $('gs-signal-bar'),
};

// ── Helpers ──────────────────────────────────

function log(html, color) {
  const prev = D.outMsg.innerHTML;
  if (!prev.includes('Awaiting input')) {
    const el = document.createElement('div');
    el.className = 't-entry';
    el.textContent = '> ' + D.outMsg.textContent.replace('SYS > ', '').trim();
    D.logHistory.prepend(el);
    while (D.logHistory.children.length > 8) D.logHistory.lastChild.remove();
  }
  D.outMsg.innerHTML = `<span class="t-pre">SYS &gt;</span> ${html}`;
  if (color) {
    D.outMsg.style.color = color;
    setTimeout(() => D.outMsg.style.color = '', 1800);
  }
}

function updateSignal() {
  D.sigCount.textContent = state.signal;
  D.sigCount.classList.remove('bump');
  void D.sigCount.offsetWidth;
  D.sigCount.classList.add('bump');
  const pct = Math.min((state.signal / 50) * 100, 100);
  D.sigBar.style.width = pct + '%';
  // Global stats
  D.gsSignal.textContent = state.signal;
  D.gsBar.style.width = pct + '%';
}

function updateStats() {
  D.statAct.textContent = state.activations;
  D.statMsg.textContent = state.messages;
  D.gsAct.textContent   = state.activations;
  D.gsMsg.textContent   = state.messages;
}

function ripple(btn) {
  const r = document.createElement('span');
  r.style.cssText = `
    position:absolute;width:60px;height:60px;border-radius:50%;
    background:rgba(110,130,255,.18);transform:scale(0);
    left:50%;top:50%;margin:-30px;pointer-events:none;
    animation:ripOut .6s linear forwards;
  `;
  if (!document.getElementById('rip-style')) {
    const s = document.createElement('style');
    s.id = 'rip-style';
    s.textContent = '@keyframes ripOut{to{transform:scale(4);opacity:0}}';
    document.head.appendChild(s);
  }
  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(r);
  r.addEventListener('animationend', () => r.remove());
}

// Uptime ticker
setInterval(() => {
  const s = Math.floor((Date.now() - state.startTime) / 1000);
  const str = s < 60 ? s + 's' : s < 3600 ? Math.floor(s/60) + 'm' : Math.floor(s/3600) + 'h';
  D.statUp.textContent = str;
  D.gsUp.textContent   = str;
}, 1000);

// ── Theme ────────────────────────────────────
D.themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const light = document.body.classList.contains('light');
  D.themeBtn.innerHTML = light ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  log(light ? '☀️ Light Mode activated.' : '🌙 Dark Mode activated.', light ? '#f59e0b' : '#60a5fa');
});

// ── Increment ────────────────────────────────
$('btn-increment').addEventListener('click', function () {
  state.signal++;
  updateSignal();
  log(`Signal incremented → <strong>${state.signal}</strong>`);
  ripple(this);
});

// ── Decrement ────────────────────────────────
$('btn-decrement').addEventListener('click', function () {
  if (state.signal > 0) state.signal--;
  updateSignal();
  log(`Signal decremented → <strong>${state.signal}</strong>`);
  ripple(this);
});

// ── Sync ─────────────────────────────────────
$('btn-update').addEventListener('click', function () {
  log('Neural pathway synchronized. System fully responsive.', '#10b981');
  ripple(this);
});

// ── Toggle Node ──────────────────────────────
$('btn-toggle-card').addEventListener('click', function () {
  state.cardVisible = !state.cardVisible;
  D.card.style.display       = state.cardVisible ? 'block' : 'none';
  D.nodeHidden.style.display = state.cardVisible ? 'none'  : 'flex';
  this.innerHTML = state.cardVisible
    ? '<i class="fas fa-eye"></i> Toggle Node'
    : '<i class="fas fa-eye-slash"></i> Toggle Node';
  log(state.cardVisible ? 'Neural Node is now <strong>visible</strong>.' : 'Neural Node has been <strong>hidden</strong>.', state.cardVisible ? '#10b981' : '#f59e0b');
  ripple(this);
});

// ── Restore ──────────────────────────────────
$('btn-restore').addEventListener('click', () => $('btn-toggle-card').click());

// ── Random ───────────────────────────────────
$('btn-random').addEventListener('click', function () {
  state.signal = Math.floor(Math.random() * 45) + 5;
  updateSignal();
  log(`⚡ Random neural burst! Signal → <strong>${state.signal}</strong>`, '#22d3ee');
  ripple(this);
});

// ── Send Message ─────────────────────────────
function transmit() {
  const val = D.inputText.value.trim();
  if (!val) {
    log('⚠️ Please type a message first.', '#ef4444');
    D.inputText.style.borderColor = '#ef4444';
    setTimeout(() => D.inputText.style.borderColor = '', 1200);
    return;
  }
  D.cardText.textContent = val;
  state.messages++;
  updateStats();
  log(`📡 Message sent: <em>"${val}"</em>`, '#a78bfa');
  D.inputText.value = '';
  D.cardText.style.color = 'var(--accent)';
  setTimeout(() => D.cardText.style.color = '', 1000);
}

$('btn-apply-text').addEventListener('click', transmit);
D.inputText.addEventListener('keydown', e => { if (e.key === 'Enter') transmit(); });

// ── Activate Node ────────────────────────────
const msgs = [
  '✅ Node Activated Successfully',
  '⚡ Synaptic Connection Established',
  '🧠 Neural Feedback Loop Complete',
  '🚀 System Performance Optimized',
  '🔗 Pathway Fully Synchronized',
  '💫 Quantum Signal Confirmed',
];

$('card-action').addEventListener('click', function () {
  state.activations++;
  updateStats();
  log(msgs[Math.floor(Math.random() * msgs.length)], '#10b981');
  ripple(this);
  const icon = document.querySelector('.n-icon');
  icon.style.background = 'linear-gradient(135deg,rgba(16,185,129,.3),rgba(110,130,255,.2))';
  setTimeout(() => icon.style.background = '', 700);
});

// ── Keyboard Shortcuts ───────────────────────
document.addEventListener('keydown', e => {
  if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
  switch (e.key.toLowerCase()) {
    case 'd':         D.themeBtn.click(); break;
    case 'arrowup':
    case '+':         $('btn-increment').click(); e.preventDefault(); break;
    case 'arrowdown':
    case '-':         $('btn-decrement').click(); e.preventDefault(); break;
    case 'r':         $('btn-random').click(); break;
  }
});

// ── Navbar Scroll Effect ──────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 30 ? '0 4px 30px rgba(0,0,0,0.4)' : '';
});

// ── Mobile Hamburger ──────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

// ── Active Nav Link on Scroll ─────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ── Contact Form ──────────────────────────────
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  msg.style.display = 'block';
  msg.textContent   = '✅ Message sent! We will get back to you soon.';
  e.target.reset();
  setTimeout(() => msg.style.display = 'none', 4000);
});

// ── Console ───────────────────────────────────
console.log('%cNeuroLink v2.1.0 — Online', 'color:#6e82ff;font-size:15px;font-weight:bold');
console.log('%cClient-Side Nervous System ready.', 'color:#22d3ee;font-size:11px');