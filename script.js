// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('nav.links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // Contact form: redirect to mailto
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name')?.value || '';
      const email = form.querySelector('#email')?.value || '';
      const message = form.querySelector('#message')?.value || '';
      const subject = encodeURIComponent(`Message from ${name} via portfolio`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:sandhyadhanasekar7@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});

/* ============================================================
   Custom Cursor — trailing glow dot
   Runs on pointer-fine (mouse) devices only.
   Uses transform: translate() on the GPU compositor layer so
   it tracks perfectly across scroll without any offset.
   ============================================================ */
(function initTrailDot() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const dot = document.getElementById("cursor-dot");
  if (!dot) return;

  // Start off-screen so the dot doesn't flash at (0,0) on load
  let mouseX = -300, mouseY = -300;
  let dotX   = -300, dotY   = -300;
  let started = false;

  const LERP = 0.13; // 0 = frozen, 1 = instant; 0.13 = smooth trail
  const lerp = (a, b, t) => a + (b - a) * t;

  // Always set position via CSS transform (GPU compositor, scroll-immune)
  function setPos(x, y) {
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }

  function tick() {
    dotX = lerp(dotX, mouseX, LERP);
    dotY = lerp(dotY, mouseY, LERP);
    setPos(dotX, dotY);
    requestAnimationFrame(tick);
  }

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX; // viewport-relative — correct for position:fixed
    mouseY = e.clientY;
    if (!started) {
      // Snap to cursor on very first move (no fly-in from off-screen)
      dotX = mouseX; dotY = mouseY;
      setPos(dotX, dotY);
      dot.classList.add("ready");
      started = true;
    }
  }, { passive: true });

  // Change dot shape based on what's under the cursor
  document.addEventListener("mousemove", (e) => {
    const t = e.target;
    if (t.closest("a, button, .btn, .btn-amber, .featured-hero-widget, .featured-card-widget, .project-widget")) {
      dot.classList.remove("pressed");
      dot.classList.add("hovering");
    } else {
      dot.classList.remove("hovering");
    }
  }, { passive: true });

  document.addEventListener("mousedown", () => dot.classList.add("pressed"));
  document.addEventListener("mouseup",   () => dot.classList.remove("pressed"));

  tick(); // start the RAF loop
})();
