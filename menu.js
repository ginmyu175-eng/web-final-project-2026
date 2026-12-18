const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const mobileLayout = window.matchMedia('(max-width: 600px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

mainNav.addEventListener('click', (event) => {
  if (!mobileLayout.matches || !event.target.closest('a')) return;
  setMenu(false);
  menuButton.focus();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menuButton.focus();
});

mobileLayout.addEventListener('change', () => {
  if (mobileLayout.matches && mainNav.contains(document.activeElement)) menuButton.focus();
  setMenu(false);
});
menuButton.hidden = false;
