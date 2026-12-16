/* Mobile navigation */

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

function setMenuOpen(isOpen) {
   mainNav.classList.toggle('is-open', isOpen);

   menuToggle.setAttribute('aria-expanded', isOpen);
   menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
   const isOpen = mainNav.classList.contains('is-open');
   setMenuOpen(!isOpen);
});

/* Escape Functionality */

document.addEventListener('keydown', event => {
   if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
      setMenuOpen(false);
      menuToggle.focus();
   }
});

document.addEventListener('click', event => {
   const clickedInsideMenu = mainNav.contains(event.target);
   const clickedMenuToggle = menuToggle.contains(event.target);

   if (!clickedInsideMenu && !clickedMenuToggle) {
      setMenuOpen(false);
   }
});

const mobileBreakpoint = window.matchMedia('(max-width: 1200px)');

mobileBreakpoint.addEventListener('change', event => {
   if (!event.matches) {
      setMenuOpen(false);
   }
});
