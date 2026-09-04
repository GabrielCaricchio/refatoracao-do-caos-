/**
 * Navega com rolagem suave até a seção correspondente
 * @param {string} id - ID do elemento de destino
 */
function irPara(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Manipulador padrão para botões sem link final
 * @param {string} [tipo] - Opcional nome da ação/plataforma
 */
function clicouBotao(tipo) {
  const mensagem = tipo ? `Redirecionando para ${tipo}... (link em configuração)` : 'Funcionalidade em desenvolvimento.';
  alert(mensagem);
}

/**
 * Envia mensagem a partir dos dados do formulário de contato
 * @param {Event} [event] - Evento de envio do formulário
 */
function enviarMsg(event) {
  if (event) {
    event.preventDefault();
  }
  const nomeInput = document.getElementById('inputNome');
  const emailInput = document.getElementById('inputEmail');
  const msgInput = document.getElementById('inputMsg');

  const nome = nomeInput ? nomeInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const msg = msgInput ? msgInput.value.trim() : '';

  if (!nome || !email || !msg) {
    alert('Por favor, preencha todos os campos antes de enviar.');
    return;
  }

  alert(`Obrigado pelo contato, ${nome}!\nMensagem enviada com sucesso.\nResponderemos em: ${email}`);

  // Limpa o formulário
  if (nomeInput) nomeInput.value = '';
  if (emailInput) emailInput.value = '';
  if (msgInput) msgInput.value = '';
}

/**
 * Retorna o ano atual para o rodapé
 */
function pegaAnoAtual() {
  return new Date().getFullYear();
}

/**
 * Gerenciamento do Modo Claro / Modo Escuro
 */
const THEME_STORAGE_KEY = 'portfolio_theme';

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeUI(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const icon = themeToggle.querySelector('.theme-icon');
    const text = themeToggle.querySelector('.theme-text');
    if (theme === 'dark') {
      if (icon) icon.textContent = '☀️';
      if (text) text.textContent = 'Claro';
      themeToggle.setAttribute('aria-label', 'Alternar para modo claro');
      themeToggle.setAttribute('title', 'Alternar para modo claro');
    } else {
      if (icon) icon.textContent = '🌙';
      if (text) text.textContent = 'Escuro';
      themeToggle.setAttribute('aria-label', 'Alternar para modo escuro');
      themeToggle.setAttribute('title', 'Alternar para modo escuro');
    }
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_STORAGE_KEY, newTheme);
  updateThemeUI(newTheme);
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  // Configura ano atual
  const anoElemento = document.getElementById('anoAtual');
  if (anoElemento) {
    anoElemento.textContent = pegaAnoAtual();
  }

  // Inicializa tema
  const initialTheme = getInitialTheme();
  updateThemeUI(initialTheme);

  // Event listener no botão de tema
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
});
