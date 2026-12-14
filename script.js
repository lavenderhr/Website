const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

document.querySelectorAll('[data-logo-image]').forEach((image) => {
  const holder = image.closest('.brand, .partner-mark');
  if (!holder) return;

  const showImage = () => holder.classList.add('has-logo');
  const showFallback = () => holder.classList.remove('has-logo');
  image.addEventListener('load', showImage);
  image.addEventListener('error', showFallback);
  if (image.complete) image.naturalWidth > 0 ? showImage() : showFallback();
});

if (menuToggle && primaryNav) {
  document.documentElement.classList.add('js');
  menuToggle.hidden = false;
  primaryNav.dataset.open = 'false';

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    primaryNav.dataset.open = 'false';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    primaryNav.dataset.open = String(!isOpen);
  });

  primaryNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
