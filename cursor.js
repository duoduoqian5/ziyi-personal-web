// Cursor particle trail only.
// The message form now uses pure HTML Web3Forms submission.

const canvas = document.getElementById("cursor-canvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  let mouseDown = false;

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addParticle(x, y, strong = false) {
    const count = strong ? 6 : 2;

    for (let i = 0; i < count; i++) {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * (strong ? 2.2 : 1.2),
        vy: (Math.random() - 0.5) * (strong ? 2.2 : 1.2),
        radius: Math.random() * (strong ? 3.2 : 2.1) + 0.8,
        life: 1,
        decay: Math.random() * 0.018 + (strong ? 0.018 : 0.026),
      });
    }

    if (particles.length > 180) {
      particles = particles.slice(particles.length - 180);
    }
  }

  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("pointermove", (event) => {
    addParticle(event.clientX, event.clientY, mouseDown);
  });

  window.addEventListener("pointerdown", (event) => {
    mouseDown = true;
    addParticle(event.clientX, event.clientY, true);
  });

  window.addEventListener("pointerup", () => {
    mouseDown = false;
  });

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79, 136, 189, ${Math.max(p.life, 0) * 0.42})`;
      ctx.fill();
    }

    particles = particles.filter((p) => p.life > 0);
    requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  animateParticles();
}
