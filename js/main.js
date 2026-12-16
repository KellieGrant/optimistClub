/* Mobile navigation */

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
   const isOpen = mainNav.classList.toggle('is-open');

   menuToggle.setAttribute('aria-expanded', isOpen);
   menuToggle.setAttribute('aria-label', isopen ? 'Close menu' : 'Open menu');
});
