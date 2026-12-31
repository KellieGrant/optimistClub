/* Mobile navigation */

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

function setMenuOpen(isOpen) {
   mainNav.inert = mobileBreakpoint.matches && !isOpen;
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

// Keep the menu links next in the keyboard order after the mobile toggle.
const actions = menuToggle.parentElement;

function syncNavigation() {
   const active = document.activeElement;
   setMenuOpen(false);
   if (mobileBreakpoint.matches) {
      actions.after(mainNav);
      if (mainNav.contains(active)) menuToggle.focus();
   } else {
      actions.before(mainNav);
      if (active === menuToggle || mainNav.contains(active)) {
         mainNav.querySelector('a').focus();
      }
   }
}

mobileBreakpoint.addEventListener('change', syncNavigation);
syncNavigation();

document.addEventListener('focusin', event => {
   if (mainNav.classList.contains('is-open') &&
       !mainNav.contains(event.target) && event.target !== menuToggle) {
      setMenuOpen(false);
   }
});
