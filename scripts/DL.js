
const toggle = document.getElementById('modeToggle');
function applyDarkMode() {
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    if (toggle) {
      toggle.checked = true;
    }
  } else {
    document.body.classList.remove('dark-mode');
    if (toggle) {
      toggle.checked = false;
    }
  }
}

document.addEventListener('DOMContentLoaded', applyDarkMode);


if (toggle) {
  toggle.addEventListener('change', () => {
   
    document.body.classList.toggle('dark-mode');
    
 
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
  });
}
