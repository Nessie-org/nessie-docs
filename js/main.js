/* ══════════════════════════════════════════════════════════
   Nessie Docs — main.js
   ══════════════════════════════════════════════════════════ */
'use strict';

/* ── Active nav item ────────────────────────────────────── */
(function markActive() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === path || href === './' + path) {
      a.classList.add('active');
    }
  });
})();

/* ── Mobile sidebar toggle ──────────────────────────────── */
const menuToggle = document.getElementById('menu-toggle');
const sidebar    = document.getElementById('sidebar');

if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });
}

/* ── Tabs ───────────────────────────────────────────────── */
document.querySelectorAll('.tabs').forEach(tabs => {
  tabs.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tab;
      tabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabs.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = tabs.querySelector('[data-panel="' + id + '"]');
      if (panel) panel.classList.add('active');
    });
  });
});

/* ── Copy code blocks ───────────────────────────────────── */
document.querySelectorAll('pre').forEach(pre => {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.textContent = 'copy';
  btn.style.cssText = `
    position:absolute; top:8px; right:8px;
    background:var(--bg-active); border:1px solid var(--border-bright);
    color:var(--text-3); font-family:var(--font-mono); font-size:9px;
    padding:2px 7px; border-radius:3px; cursor:pointer;
    letter-spacing:.06em; text-transform:uppercase;
    transition:color .1s, border-color .1s;
  `;
  btn.addEventListener('mouseenter', () => {
    btn.style.color = 'var(--text-1)';
    btn.style.borderColor = 'var(--text-2)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.color = 'var(--text-3)';
    btn.style.borderColor = 'var(--border-bright)';
  });
  btn.addEventListener('click', () => {
    const text = pre.querySelector('code')?.textContent || pre.textContent;
    navigator.clipboard.writeText(text.trim()).then(() => {
      btn.textContent = 'copied!';
      btn.style.color = 'var(--green)';
      setTimeout(() => {
        btn.textContent = 'copy';
        btn.style.color = 'var(--text-3)';
      }, 1500);
    });
  });
  pre.appendChild(btn);
});

/* ── Smooth scroll for anchor links ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Reading progress ───────────────────────────────────── */
(function addProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed; top:48px; left:0; right:0; height:2px;
    background:var(--accent); transform-origin:left;
    transform:scaleX(0); z-index:300; transition:transform .1s;
    pointer-events:none;
  `;
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
    bar.style.transform = `scaleX(${p})`;
  });
})();
