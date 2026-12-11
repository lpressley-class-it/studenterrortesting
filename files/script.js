// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navList = document.getElementById('nav-list');
if (menuBtn && navList) {
  menuBtn.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// Hero headline: words rise in one at a time (styles.css handles the motion)
document.querySelectorAll('[data-split]').forEach(el => {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words
    .map((w, i) => `<span class="word" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`)
    .join(' ');
});

// Reveal elements as they scroll into view
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
} else {
  revealItems.forEach(el => el.classList.add('in'));
}

// Contact form validation and confirmation
const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  const messages = {
    name: 'Enter your name.',
    email: 'Enter a valid email address, like name@example.com.',
    message: 'Write a message before sending.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input, textarea').forEach(field => {
      const err = field.parentElement.querySelector('.error');
      const ok = field.checkValidity() && field.value.trim() !== '';
      field.setAttribute('aria-invalid', !ok);
      err.textContent = ok ? '' : messages[field.name];
      if (!ok) valid = false;
    });
    if (!valid) {
      form.classList.remove('shake');
      void form.offsetWidth; // restart animation
      form.classList.add('shake');
      return;
    }
    // Replace this with a real submit (fetch to your backend, Formspree, etc.)
    status.textContent = 'Message sent. Thanks for reaching out!';
    status.hidden = false;
    form.reset();
  });
}
