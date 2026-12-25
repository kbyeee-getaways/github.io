// Mobile menu
document.addEventListener('DOMContentLoaded', () => {

  // Header shadow on scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });

  // Menu
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const setMenu = (open) => {
    mobileNav.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    document.querySelectorAll('main, footer').forEach(el => el.inert = open);
  };

  hamburger.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));

  window.closeMobile = () => setMenu(false);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      setMenu(false);
      hamburger.focus();
    }
  });
});