// Dark / light theme toggle
// The chosen theme is saved in localStorage.

// Change the theme when the button is clicked
function toggleTheme() {
  const themeButton = document.getElementById('theme-button');

  document.body.classList.toggle('dark-theme');

  if (document.body.classList.contains('dark-theme')) {
    themeButton.textContent = 'الوضع النهاري';
    localStorage.setItem('clinic-theme', 'dark');
  } else {
    themeButton.textContent = 'الوضع الليلي';
    localStorage.setItem('clinic-theme', 'light');
  }
}

// Read the saved theme when the page opens
function setupTheme() {
  const themeButton = document.getElementById('theme-button');
  const savedTheme = localStorage.getItem('clinic-theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeButton.textContent = 'الوضع النهاري';
  }

  themeButton.addEventListener('click', toggleTheme, false);
}

document.addEventListener('DOMContentLoaded', setupTheme, false);
