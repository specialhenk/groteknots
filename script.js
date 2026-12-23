const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const nav = document.querySelector('.nav');
const overlay = document.querySelector('.nav-overlay');

function openMenu() {
  nav.classList.add('is-open');
  overlay.classList.add('is-open');
  menuToggle.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  nav.classList.remove('is-open');
  overlay.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);