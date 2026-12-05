const form = document.getElementById('demo-form');
const message = document.getElementById('message');
const passwordInput = document.getElementById('password');
const toggleKbdBtn = document.getElementById('toggle-keyboard');
const virtualKbd = document.getElementById('virtual-kbd');
const kbdKeys = document.getElementById('kbd-keys');
const toggleVisBtn = document.getElementById('toggle-password-vis');
const destinationSelect = document.getElementById('destination');

function showDemoMessage(text) {
  message.textContent = text;
}

// Build compact demo virtual keypad inside the login card
const keypadValues = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'A', 'B', 'C', 'D', 'X', 'Y'];

function renderKeypad() {
  kbdKeys.innerHTML = '';
  keypadValues.forEach((char) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'kbd-key';
    btn.textContent = char;
    btn.addEventListener('click', () => {
      passwordInput.value += char;
      passwordInput.focus();
    });
    kbdKeys.appendChild(btn);
  });

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'kbd-key kbd-key--wide';
  backBtn.textContent = 'Clear';
  backBtn.addEventListener('click', () => {
    passwordInput.value = '';
    passwordInput.focus();
  });
  kbdKeys.appendChild(backBtn);
}

renderKeypad();

toggleKbdBtn.addEventListener('click', () => {
  const isHidden = virtualKbd.hasAttribute('hidden');
  if (isHidden) {
    virtualKbd.removeAttribute('hidden');
    toggleKbdBtn.setAttribute('aria-expanded', 'true');
  } else {
    virtualKbd.setAttribute('hidden', '');
    toggleKbdBtn.setAttribute('aria-expanded', 'false');
  }
});

toggleVisBtn.addEventListener('click', () => {
  const showing = passwordInput.type === 'text';
  passwordInput.type = showing ? 'password' : 'text';
  toggleVisBtn.textContent = showing ? 'Show' : 'Hide';
});

// Deliberately do not read, store, log, or transmit entered credential values.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const target = destinationSelect.value;
  showDemoMessage(`Opening demo "${target}" view...`);
  window.location.href = 'dashboard.html';
});

document.getElementById('get-login-link').addEventListener('click', (event) => {
  event.preventDefault();
  showDemoMessage('Demo only: Login ID lookup is not connected.');
});

document.getElementById('forgot-link').addEventListener('click', (event) => {
  event.preventDefault();
  showDemoMessage('Demo only: password recovery is not connected.');
});

document.getElementById('debit-demo').addEventListener('click', () => {
  showDemoMessage('Demo only: Debit Card login is not connected.');
});

document.getElementById('commercial-demo').addEventListener('click', () => {
  showDemoMessage('Demo only: Commercial Card login is not connected.');
});

document.getElementById('help-fab').addEventListener('click', () => {
  showDemoMessage('YOYO Bank Demo Help: Explore the visual layout or test the demo controls. Never enter real credentials.');
});

document.querySelectorAll('[data-demo-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const serviceName = btn.getAttribute('data-demo-service');
    showDemoMessage(`Demo preview: "${serviceName}" portal is inactive in this front-end mockup.`);
  });
});

document.querySelectorAll('.site-footer a, .connect-badge').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') === 'dashboard.html') {
      return;
    }
    event.preventDefault();
    showDemoMessage(`Demo only: "${link.textContent.trim().replace(/\s+/g, ' ')}" is a static preview link.`);
  });
});
