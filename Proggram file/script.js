const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = 'Please fill in all fields before sending your message.';
    formMessage.style.color = '#fecaca';
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your message has been received.`;
  formMessage.style.color = '#a5f3fc';
  form.reset();
});
