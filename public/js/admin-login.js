/* Login do painel admin */
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const error = document.getElementById('loginError');
  error.style.display = 'none';
  error.textContent = '';

  const fd = new FormData(form);
  btn.disabled = true;
  btn.textContent = 'Entrando…';

  try {
    const res = await fetch('/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `username=${encodeURIComponent(fd.get('username'))}&password=${encodeURIComponent(fd.get('password'))}`
    });
    if (res.ok) {
      window.location.href = '/admin';
    } else {
      error.textContent = 'Usuário ou senha inválidos.';
      error.style.display = 'block';
    }
  } catch (err) {
    error.textContent = 'Erro ao conectar ao servidor.';
    error.style.display = 'block';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Entrar no painel';
  }
});
