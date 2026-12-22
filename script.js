const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

let currentTab = 'register';
const tabs = document.querySelectorAll('.tab');
const submitLabel = document.getElementById('submit-label');
const formMessage = document.getElementById('form-message');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    currentTab = tab.dataset.tab;
    tabs.forEach(item => item.classList.toggle('active', item === tab));
    submitLabel.innerHTML = currentTab === 'register'
      ? 'Criar conta <span>→</span>'
      : 'Iniciar sessão <span>→</span>';
    formMessage.textContent = currentTab === 'register'
      ? 'O registo estará disponível quando o sistema de contas for ligado ao servidor.'
      : 'O início de sessão estará disponível quando a autenticação estiver configurada.';
  });
});

document.getElementById('account-form').addEventListener('submit', event => {
  event.preventDefault();
  formMessage.textContent = currentTab === 'register'
    ? 'Ainda não é possível criar contas. Estamos a preparar a ligação segura à base de dados do jogo.'
    : 'Ainda não é possível iniciar sessão. A autenticação será ligada ao servidor numa próxima fase.';
});