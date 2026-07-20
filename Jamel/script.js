const loader = document.querySelector('.loader');
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.querySelector('.back-to-top');
const typedName = document.getElementById('typed-name');
const contactForm = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 600);
  }, 1200);
});

const setTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
};

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  setTheme(savedTheme);
} else {
  setTheme('dark');
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.classList.contains('skill-progress')) {
          entry.target.style.width = entry.target.dataset.width;
        }
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll('.reveal, .skill-progress').forEach((item) => observer.observe(item));

const typeText = (text, element, index = 0) => {
  if (index <= text.length) {
    element.textContent = text.slice(0, index);
    setTimeout(() => typeText(text, element, index + 1), 90);
  }
};

typeText('Jamel R. Karim', typedName);

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Thank you for reaching out. Your message is ready to be sent.';
  contactForm.reset();
});
