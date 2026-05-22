const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

const form = document.getElementById('contactForm');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('.btn');
  const originalText = btn.textContent;
  btn.textContent = 'Enviando...';
  btn.disabled = true;

  const inputs = form.querySelectorAll('input, textarea');
  const data = {
    name: inputs[0].value,
    email: inputs[1].value,
    company: inputs[2].value,
    whatsapp: inputs[3].value,
    message: inputs[4].value,
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.success) {
      btn.textContent = 'Mensagem enviada com sucesso!';
      btn.style.background = '#10b981';
      form.reset();
    } else {
      throw new Error(result.error || 'Erro ao enviar');
    }
  } catch (err) {
    btn.textContent = 'Erro ao enviar. Tente novamente.';
    btn.style.background = '#ef4444';
  }

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    btn.disabled = false;
  }, 4000);
});
