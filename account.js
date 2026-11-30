const screens = Array.from(document.querySelectorAll('main > section'));
const statusMessage = document.querySelector('#account-status');

function showScreen() {
  const active = screens.find(screen => '#' + screen.id === location.hash) ?? screens[0];
  for (const screen of screens) {
    screen.hidden = screen !== active;
  }
  statusMessage.textContent = '';
}

window.addEventListener('hashchange', showScreen);
showScreen();

for (const form of document.querySelectorAll('form[data-next]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const next = form.dataset.next;
    if (form.closest('#email')) {
      document.querySelector('#demo-email').textContent = form.querySelector('input').value;
    }
    form.reset();
    if (next === 'home') {
      location.href = './?v=home-nav';
    } else {
      location.hash = next;
    }
  });
}

document.querySelector('#ttu-account').addEventListener('click', () => {
  statusMessage.textContent = 'TTU sign-in needs an official login connection. You can try the demo with a sample email.';
});
document.querySelector('#resend').addEventListener('click', () => {
  statusMessage.textContent = 'In this demo, enter any six-digit code to continue.';
});
