// Live background: floating glows and connected dots. Delete the script tag to turn it off.
(() => {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = { x: -999, y: -999 };
  const random = (max) => Math.random() * max;
  let w, h, dots;
  let star = null;

  function setup() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // fewer dots on phones, to save battery
    dots = Array.from({ length: Math.min(90, Math.floor(w / 16)) }, () => ({
      x: random(w), y: random(h), vx: random(0.6) - 0.3, vy: random(0.6) - 0.3,
    }));
  }

  const glows = ['13,148,136', '99,102,241', '245,158,11'];
  function draw(time) {
    ctx.clearRect(0, 0, w, h);
    glows.forEach((color, i) => {
      const x = w * (0.5 + 0.38 * Math.sin(time / 7000 + i * 2));
      const y = h * (0.5 + 0.38 * Math.cos(time / 9000 + i * 2.4));
      const r = Math.max(w, h) * 0.35;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, `rgba(${color},0.24)`);
      glow.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    });
    dots.forEach((a, i) => {
      if (!calm) { a.x += a.vx; a.y += a.vy; }
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      ctx.fillStyle = 'rgba(13,148,136,0.6)';
      ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, Math.PI * 2); ctx.fill();
      for (const b of [...dots.slice(i + 1), mouse]) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(13,148,136,${0.3 * (1 - d / 130)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    });
    // now and then a shooting star
    if (!calm && !star && Math.random() < 0.006) star = { x: random(w), y: random(h / 2), life: 1 };
    if (star) {
      const tail = ctx.createLinearGradient(star.x, star.y, star.x - 110, star.y - 55);
      tail.addColorStop(0, `rgba(167,139,250,${star.life})`);
      tail.addColorStop(1, 'rgba(167,139,250,0)');
      ctx.strokeStyle = tail; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(star.x, star.y); ctx.lineTo(star.x - 110, star.y - 55); ctx.stroke();
      ctx.lineWidth = 1;
      star.x += 9; star.y += 4.5; star.life -= 0.015;
      if (star.life <= 0) star = null;
    }
    if (!calm) requestAnimationFrame(draw);
  }

  addEventListener('resize', () => { setup(); if (calm) draw(0); });
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  setup();
  requestAnimationFrame(draw);
})();
