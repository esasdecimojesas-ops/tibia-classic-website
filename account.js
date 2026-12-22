const registerForm = document.getElementById('register-form');
const registerMessage = document.getElementById('register-message');
registerForm.addEventListener('submit', event => {
  event.preventDefault();
  const password = document.getElementById('register-password').value;
  const confirmation = document.getElementById('confirm-password').value;
  if (password !== confirmation) {
    registerMessage.textContent = 'As palavras-passe não coincidem. Confirma os dois campos.';
    return;
  }
  registerMessage.textContent = 'Demonstração visual: ainda não foi criada qualquer conta nem enviado qualquer dado. A ligação segura ao servidor será implementada numa próxima fase.';
});
document.getElementById('login-coming').addEventListener('click', event => event.preventDefault());