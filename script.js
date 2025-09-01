// Elements
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const closeSettingsBtn = document.getElementById('closeSettings');

const themeRadios = document.querySelectorAll('input[name="theme"]');
const buttonColorRadios = document.querySelectorAll('input[name="buttonColor"]');
const sidebarBgColorInput = document.getElementById('sidebarBgColor');
const sidebarTextColorInput = document.getElementById('sidebarTextColor');
const sidebarToggleCollapse = document.getElementById('sidebarToggleCollapse');
const sidebar = document.getElementById('sidebar');
const body = document.body;

// Helper to apply sidebar colors
function applySidebarColors(bgColor, textColor) {
  sidebar.style.backgroundColor = bgColor;
  sidebar.style.color = textColor;
  // Update nav links color as well
  const navItems = sidebar.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.style.color = textColor;
  });
}

// Open settings panel
settingsBtn.addEventListener('click', () => {
  settingsPanel.classList.remove('hidden');
  // Activate panel slide-in animation
  setTimeout(() => {
    settingsPanel.classList.add('active');
  }, 10);
});

// Close settings panel
closeSettingsBtn.addEventListener('click', () => {
  settingsPanel.classList.remove('active');
  setTimeout(() => {
    settingsPanel.classList.add('hidden');
  }, 300);
});

// Handle theme changes
themeRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    // Remove all theme classes
    body.classList.remove('light', 'dark', 'blue');
    // Add selected theme class
    body.classList.add(radio.value);

    // Reset sidebar colors to theme default when theme changes
    let defaultSidebarColors = {
      light: { bg: '#2c3e50', text: '#ecf0f1' },
      dark: { bg: '#1a252f', text: '#bdc3c7' },
      blue: { bg: '#153e7e', text: '#d9e3f0' },
    };
    const colors = defaultSidebarColors[radio.value];
    sidebarBgColorInput.value = colors.bg;
    sidebarTextColorInput.value = colors.text;
    applySidebarColors(colors.bg, colors.text);
  });
});

// Handle button color changes
function updateButtonColors(colorType) {
  // Remove dynamic-color class from all buttons with btn-primary, btn-secondary, etc.
  const allButtons = document.querySelectorAll('.btn');
  allButtons.forEach(btn => {
    btn.classList.remove('btn-primary', 'btn-secondary', 'btn-success', 'btn-danger', 'dynamic-color');
  });

  // Add chosen button color class with dynamic-color on all buttons
  allButtons.forEach(btn => {
    btn.classList.add(`btn-${colorType}`, 'dynamic-color');
  });
}

buttonColorRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    updateButtonColors(radio.value);
  });
});

// Handle sidebar background color change
sidebarBgColorInput.addEventListener('input', () => {
  applySidebarColors(sidebarBgColorInput.value, sidebarTextColorInput.value);
});

// Handle sidebar text color change
sidebarTextColorInput.addEventListener('input', () => {
  applySidebarColors(sidebarBgColorInput.value, sidebarTextColorInput.value);
});

// Handle sidebar collapse toggle
sidebarToggleCollapse.addEventListener('change', () => {
  if (sidebarToggleCollapse.checked) {
    sidebar.classList.add('collapsed');
  } else {
    sidebar.classList.remove('collapsed');
  }
});

// Initialize default states
function initialize() {
  // Default theme = light mode
  body.classList.add('light');
  // Default button color = primary
  updateButtonColors('primary');
  // Default sidebar colors
  applySidebarColors(sidebarBgColorInput.value, sidebarTextColorInput.value);
}

initialize();
