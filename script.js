const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 40));
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const testimonials = [...document.querySelectorAll('.testimonial')];
const counter = document.querySelector('.testimonial-controls i');
let current = 0;
document.querySelectorAll('[data-dir]').forEach(button => button.addEventListener('click', () => {
  testimonials[current].classList.remove('active');
  current = (current + Number(button.dataset.dir) + testimonials.length) % testimonials.length;
  testimonials[current].classList.add('active');
  counter.textContent = String(current + 1).padStart(2, '0');
}));

document.querySelector('#reservation-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').textContent = 'Thank you. Your reservation request has been received.';
  event.currentTarget.reset();
});
document.querySelector('#year').textContent = new Date().getFullYear();
