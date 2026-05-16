const msg = document.getElementById('message');
const btn = document.getElementById('changeBtn');
const toggle = document.getElementById('toggleTheme');

const messages = [
  'Hello! This is a simple demo.',
  'You clicked the button — nice!',
  'Try toggling the theme too.',
  'Enjoy building with HTML, CSS, and JS!'
];

let idx = 0;
btn.addEventListener('click', () => {
  idx = (idx + 1) % messages.length;
  msg.textContent = messages[idx];
});

toggle.addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme');
  root.setAttribute('data-theme', current === 'dark' ? '' : 'dark');
});
