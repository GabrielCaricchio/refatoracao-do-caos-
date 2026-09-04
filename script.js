/**
 * Ingrid.dev - Portfólio Profissional
 * Interações, Cubo 3D de Gelo Vítreo, Animações & Gerenciamento de Tema
 */

// ==========================================================================
// 1. Navegação com Rolagem Suave & Ajuste de Offset do Menu
// ==========================================================================
function irPara(id) {
  const el = document.getElementById(id);
  if (el) {
    const navHeight = document.querySelector('.site-header')?.offsetHeight || 70;
    const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - navHeight + 10;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// ==========================================================================
// 2. Feedback de Ações / Botões
// ==========================================================================
function clicouBotao(tipo) {
  const mensagem = tipo
    ? `Redirecionando para ${tipo}... (Em breve link configurado!)`
    : 'Ação executada com sucesso!';
  alert(mensagem);
}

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
    alert('Por favor, preencha todos os campos do formulário.');
    return;
  }

  alert(`Mensagem enviada com sucesso!\nObrigado pelo contato, ${nome}. Retornaremos em: ${email}`);

  if (nomeInput) nomeInput.value = '';
  if (emailInput) emailInput.value = '';
  if (msgInput) msgInput.value = '';
}

// ==========================================================================
// 3. Gerenciamento do Modo Claro / Escuro
// ==========================================================================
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

// ==========================================================================
// 4. Scroll Reveal (Animações de entrada ao rolar)
// ==========================================================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

// ==========================================================================
// 5. Quadrado Vítreo Flutuante & Indicador de Progresso de Scroll
// ==========================================================================
function initGlassFollower() {
  const follower = document.getElementById('glassFollower');
  const progressBar = document.getElementById('scrollProgressBar');
  const percentText = document.getElementById('scrollPercentText');

  function updateScrollProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }
    if (percentText) {
      percentText.textContent = `${scrollPercent}%`;
    }

    if (follower) {
      if (scrollTop > 80) {
        follower.style.opacity = '1';
        follower.style.pointerEvents = 'auto';
      } else {
        follower.style.opacity = '0.9';
      }
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (follower) {
    follower.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ==========================================================================
// 6. Cubo 3D de Gelo Vítreo (Animação de Rotação Contínua + Acompanhamento de Scroll)
// ==========================================================================
function init3DIceCube() {
  const cube = document.getElementById('iceCube3D');
  const cubeScene = document.querySelector('.ice-cube-scene');
  if (!cube) return;

  let baseRotationX = 15;
  let baseRotationY = 25;
  let scrollRotation = 0;
  let mouseDeltaX = 0;
  let mouseDeltaY = 0;
  let autoRotateAngle = 0;
  let isHovered = false;

  // Atualiza rotação baseada no scroll
  function onScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    // Rotação dinâmica em múltiplos eixos conforme o usuário rola
    scrollRotation = scrollTop * 0.35;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Interação ao passar o mouse pelo cubo
  if (cubeScene) {
    cubeScene.addEventListener('mouseenter', () => {
      isHovered = true;
    });

    cubeScene.addEventListener('mouseleave', () => {
      isHovered = false;
      mouseDeltaX = 0;
      mouseDeltaY = 0;
    });

    cubeScene.addEventListener('mousemove', (e) => {
      const rect = cubeScene.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseDeltaX = (x / rect.width) * 45;
      mouseDeltaY = -(y / rect.height) * 45;
    });

    // Clique no cubo dá um impulso de rotação 3D
    cubeScene.addEventListener('click', () => {
      baseRotationY += 90;
    });
  }

  // Loop de animação contínua com interpolação suave
  let currentRotX = baseRotationX;
  let currentRotY = baseRotationY;
  let currentRotZ = 0;

  function renderCube() {
    autoRotateAngle += 0.3; // Rotação ambiente lenta e suave

    const targetRotX = baseRotationX + Math.sin(autoRotateAngle * 0.03) * 12 + scrollRotation * 0.6 + mouseDeltaY;
    const targetRotY = baseRotationY + autoRotateAngle + scrollRotation * 0.8 + mouseDeltaX;
    const targetRotZ = Math.cos(autoRotateAngle * 0.02) * 8 + scrollRotation * 0.2;

    // Interpolação Lerp para movimento sedoso
    currentRotX += (targetRotX - currentRotX) * 0.08;
    currentRotY += (targetRotY - currentRotY) * 0.08;
    currentRotZ += (targetRotZ - currentRotZ) * 0.08;

    cube.style.transform = `rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) rotateZ(${currentRotZ.toFixed(2)}deg)`;

    requestAnimationFrame(renderCube);
  }

  requestAnimationFrame(renderCube);
}

// ==========================================================================
// 7. Inicialização Geral
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const anoElemento = document.getElementById('anoAtual');
  if (anoElemento) {
    anoElemento.textContent = new Date().getFullYear();
  }

  const initialTheme = getInitialTheme();
  updateThemeUI(initialTheme);

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  initScrollReveal();
  initGlassFollower();
  init3DIceCube();
});
