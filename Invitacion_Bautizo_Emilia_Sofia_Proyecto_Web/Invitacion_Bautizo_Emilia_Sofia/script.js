// Pequeños destellos animados con Canvas para dar un acabado delicado.
(() => {
  const canvas = document.getElementById('glow-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, particles = [];
  const ratio = () => Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const r = ratio();
    canvas.width = width * r;
    canvas.height = height * r;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.7,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.018
    };
  }
  function render() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.phase += p.speed;
      const alpha = 0.12 + (Math.sin(p.phase) + 1) * 0.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(185,154,103,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(render);
  }
  resize();
  particles = Array.from({ length: 55 }, createParticle);
  window.addEventListener('resize', resize);
  render();
})();
