/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================================
   LIGHT / DARK THEME
   Preferensi disimpan di localStorage.
   ========================================================= */
const themeButton = document.querySelector('.theme-toggle');
const THEME_KEY = 'ilham-portfolio-theme';

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
}

function updateThemeIcon() {
  if (!themeButton) return;
  themeButton.textContent = document.body.classList.contains('dark') ? '☀' : '☾';
}

updateThemeIcon();

if (themeButton) {
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const theme = document.body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, theme);
    updateThemeIcon();
  });
}

/* =========================================================
   REVEAL ON SCROLL
   Elemen dengan class .reveal akan muncul saat masuk viewport.
   ========================================================= */
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  // Fallback untuk browser lama
  revealItems.forEach((item) => item.classList.add('visible'));
}
