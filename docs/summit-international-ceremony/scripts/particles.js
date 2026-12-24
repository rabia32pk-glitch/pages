/**
 * Ambient Golden Gala Particle & Sparkle Canvas
 * Creates subtle floating bokeh and ceremonial gold dust at 60fps.
 */
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];

  const PARTICLE_COUNT = 58;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticle(randomY = false) {
    const isBokeh = Math.random() < 0.24;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 40,
      radius: isBokeh ? 3.5 + Math.random() * 6 : 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.18 + Math.random() * 0.48),
      alpha: isBokeh ? 0.08 + Math.random() * 0.14 : 0.25 + Math.random() * 0.55,
      twinkleSpeed: 0.01 + Math.random() * 0.025,
      twinklePhase: Math.random() * Math.PI * 2,
      isBokeh,
      hue: Math.random() > 0.2 ? '250, 227, 146' : '212, 175, 55'
    };
  }

  function seed() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle(true));
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.twinklePhase += p.twinkleSpeed;

      const shimmer = 0.65 + 0.35 * Math.sin(p.twinklePhase);
      const opacity = p.alpha * shimmer;

      if (p.y < -20 || p.x < -30 || p.x > width + 30) {
        particles[i] = createParticle(false);
        continue;
      }

      if (p.isBokeh) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.2);
        grad.addColorStop(0, `rgba(${p.hue}, ${opacity})`);
        grad.addColorStop(1, `rgba(${p.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(${p.hue}, ${opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  seed();
  tick();
})();
