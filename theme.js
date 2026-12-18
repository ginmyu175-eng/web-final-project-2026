const page = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');

function setTheme(isDark) {
  page.classList.toggle('dark-mode', isDark);
  themeButton.setAttribute('aria-pressed', String(isDark));
}

try {
  setTheme(localStorage.getItem('orangestone-theme') === 'dark');
} catch {
  setTheme(false);
}

themeButton.addEventListener('click', () => {
  const isDark = !page.classList.contains('dark-mode');
  setTheme(isDark);

  try {
    localStorage.setItem('orangestone-theme', isDark ? 'dark' : 'light');
  } catch {
    // The current page still switches when browser storage is unavailable.
  }
});

themeButton.hidden = false;
