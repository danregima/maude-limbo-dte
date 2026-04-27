// ===== ANIMATED BACKGROUND: Rewrite graph =====
const bgCanvas = document.getElementById('bg');
const bgCtx = bgCanvas.getContext('2d');
let W, H;

function resize() { W = bgCanvas.width = window.innerWidth; H = bgCanvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

// Nodes represent terms in a rewrite system
const nodes = Array.from({length: 55}, () => ({
  x: Math.random() * W, y: Math.random() * H,
  vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
  r: Math.random() * 2.5 + 1,
  phase: Math.random() * Math.PI * 2,
  type: Math.floor(Math.random() * 3), // 0=maude(gold), 1=limbo(blue), 2=dis(purple)
  rewriting: false, rewriteTimer: 0
}));

const colors = ['rgba(224,192,80,', 'rgba(96,192,255,', 'rgba(192,128,255,'];

// Simulate random rewrite events
setInterval(() => {
  const n = nodes[Math.floor(Math.random() * nodes.length)];
  n.rewriting = true;
  n.rewriteTimer = 60;
  // "Rewrite" — change type (simulate term transformation)
  setTimeout(() => { n.type = Math.floor(Math.random() * 3); }, 300);
}, 800);

function drawBg() {
  bgCtx.clearRect(0, 0, W, H);
  const t = Date.now() * 0.001;

  nodes.forEach(n => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
    if (n.rewriteTimer > 0) n.rewriteTimer--;
    else n.rewriting = false;
  });

  // Draw edges (rewrite arrows)
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        const alpha = (1 - dist / 140) * 0.12;
        bgCtx.beginPath();
        bgCtx.moveTo(nodes[i].x, nodes[i].y);
        bgCtx.lineTo(nodes[j].x, nodes[j].y);
        bgCtx.strokeStyle = colors[nodes[i].type] + alpha + ')';
        bgCtx.lineWidth = 0.5;
        bgCtx.stroke();
      }
    }
  }

  // Draw nodes
  nodes.forEach(n => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.8 + n.phase);
    const alpha = n.rewriting ? 0.9 : 0.25 + 0.3 * pulse;
    const radius = n.rewriting ? n.r * 3 : n.r * (0.8 + 0.4 * pulse);

    if (n.rewriting) {
      // Rewrite flash: draw a ring
      bgCtx.beginPath();
      bgCtx.arc(n.x, n.y, radius * 2.5, 0, Math.PI * 2);
      bgCtx.strokeStyle = colors[n.type] + '0.4)';
      bgCtx.lineWidth = 1;
      bgCtx.stroke();
    }

    bgCtx.beginPath();
    bgCtx.arc(n.x, n.y, radius, 0, Math.PI * 2);
    bgCtx.fillStyle = colors[n.type] + alpha + ')';
    bgCtx.fill();
  });

  requestAnimationFrame(drawBg);
}
drawBg();

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.section, .pc-card, .tm-card, .lg-card, .pipe-step, .rv-card, .tl-lang, .ref-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

// ===== KATEX =====
document.addEventListener('DOMContentLoaded', () => {
  if (typeof renderMathInElement !== 'undefined') {
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ]
    });
  }
});

// ===== REWRITE RULE TYPING ANIMATION =====
// Animate the hero equation to "type" itself in
const heroFormula = document.querySelector('.he-formula');
if (heroFormula) {
  heroFormula.style.opacity = '0';
  setTimeout(() => {
    heroFormula.style.transition = 'opacity 1.5s ease';
    heroFormula.style.opacity = '1';
  }, 800);
}
