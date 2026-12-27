const c = document.getElementById("starfield");
if (c) {
  const ctx = c.getContext("2d");
  let stars = [];
  const resize = () => {
    c.width = innerWidth; c.height = innerHeight;
    stars = Array.from({ length: 120 }, () => ({ x: Math.random()*c.width, y: Math.random()*c.height, r: Math.random()*1.3+0.3, v: Math.random()*0.25+0.08 }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#fff";
    for (const s of stars) { s.y += s.v; if (s.y > c.height) { s.y = 0; s.x = Math.random()*c.width; } ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill(); }
    requestAnimationFrame(draw);
  };
  addEventListener("resize", resize); resize(); draw();
}