// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Hero typing effect =====
(function () {
  const target = document.querySelector('.type-target');
  if (!target) return;

  const full = 'M Khuram Naseem ships mobile apps that work.';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    target.textContent = full;
    return;
  }

  let i = 0;
  function tick() {
    if (i <= full.length) {
      target.textContent = full.slice(0, i);
      i++;
      setTimeout(tick, 38);
    }
  }
  tick();
})();

// ===== Mobile nav toggle =====
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const tabs = document.querySelector('.filetabs');
  if (!toggle || !tabs) return;

  toggle.addEventListener('click', () => {
    const isOpen = tabs.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  tabs.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      tabs.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ===== Contact form (static demo handling) =====
(function () {
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  if (!form || !note) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // This is a static site with no backend wired up yet.
    // Replace this with a real submission handler (Formspree, an API route, etc.)
    note.textContent = "Thanks! This form is a placeholder — wire it up to an endpoint to receive messages.";
    form.reset();
  });
})();
