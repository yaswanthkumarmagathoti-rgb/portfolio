const EMAIL = "magathotiyaswanthkumar@gmail.com";
const form = document.getElementById("form");
const status = document.getElementById("status");

// Validate, then open the visitor's email app (no server needed)
form.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.name.trim() || !d.message.trim() || !form.email.checkValidity() || !d.email) {
    status.textContent = "Enter your name, a valid email and a message.";
    return;
  }
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + d.name)}&body=${encodeURIComponent(d.message + "\n\nReply to: " + d.email)}`;
  status.textContent = "Press send in your email app to deliver the message.";
});

// Copy email, showing the address if copying is blocked
document.getElementById("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(EMAIL); status.textContent = "Email copied."; }
  catch { status.textContent = EMAIL; }
});

// Fade sections in as they scroll into view
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.remove("hide"); io.unobserve(x.target); }
  }));
  document.querySelectorAll("section").forEach(s => { s.classList.add("hide"); io.observe(s); });
}

// Glowing cursor ring, only for mouse users who allow motion
if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ring = document.createElement("div");
  ring.className = "cursor";
  document.body.append(ring);
  const spot = document.createElement("div");
  spot.className = "spot";
  document.body.append(spot);
  addEventListener("mousemove", e => {
    ring.style.opacity = 1;
    spot.style.setProperty("--x", e.clientX + "px");
    spot.style.setProperty("--y", e.clientY + "px");
    ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    ring.classList.toggle("big-ring", !!e.target.closest("a, button, input, textarea"));
  });
  document.documentElement.addEventListener("mouseleave", () => ring.style.opacity = 0);
}

// Live background: slowly drifting dots joined by faint lines
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const c = document.createElement("canvas");
  c.id = "bg";
  c.setAttribute("aria-hidden", "true");
  document.body.prepend(c);
  const x = c.getContext("2d");
  let dots = [];
  const size = () => {
    c.width = innerWidth;
    c.height = innerHeight;
    dots = Array.from({ length: Math.min(70, Math.floor(innerWidth / 20)) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      dx: (Math.random() - 0.5) * 0.4, dy: (Math.random() - 0.5) * 0.4
    }));
  };
  const draw = () => {
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = "rgba(56,189,248,.45)";
    dots.forEach((a, i) => {
      a.x = (a.x + a.dx + c.width) % c.width;
      a.y = (a.y + a.dy + c.height) % c.height;
      x.fillRect(a.x, a.y, 2, 2);
      dots.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          x.strokeStyle = `rgba(16,185,129,${0.18 * (1 - d / 130)})`;
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  };
  addEventListener("resize", size);
  size();
  draw();
}