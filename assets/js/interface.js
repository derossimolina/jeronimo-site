// Alternador de tema e menu mobile acessível.
(function () {
  var raiz = document.documentElement;
  raiz.classList.add('js');

  var botaoTema = document.querySelector('[data-alternar-tema]');
  if (botaoTema) {
    var atualizarTema = function () {
      var claro = raiz.getAttribute('data-tema') === 'claro';
      botaoTema.setAttribute('aria-pressed', String(claro));
      var rot = botaoTema.querySelector('[data-rotulo]');
      if (rot) rot.textContent = claro ? 'Escuro' : 'Claro';
    };
    botaoTema.addEventListener('click', function () {
      var novo = raiz.getAttribute('data-tema') === 'claro' ? 'escuro' : 'claro';
      raiz.setAttribute('data-tema', novo);
      try { localStorage.setItem('tema', novo); } catch (e) { /* sem persistência */ }
      atualizarTema();
    });
    atualizarTema();
  }

  var botaoMenu = document.querySelector('[data-menu-botao]');
  var menu = document.getElementById('menu-principal');
  if (botaoMenu && menu) {
    var aberto = false;
    var definirMenu = function (abrir, foco) {
      aberto = abrir;
      menu.classList.toggle('aberto', abrir);
      botaoMenu.setAttribute('aria-expanded', String(abrir));
      botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
      if (abrir) {
        var primeiro = menu.querySelector('a');
        if (primeiro) primeiro.focus();
      } else if (foco) {
        botaoMenu.focus();
      }
    };
    botaoMenu.addEventListener('click', function () { definirMenu(!aberto, true); });
    menu.addEventListener('click', function (e) { if (aberto && e.target.closest('a')) definirMenu(false, false); });
    document.addEventListener('keydown', function (e) {
      if (aberto && e.key === 'Escape') { e.preventDefault(); definirMenu(false, true); }
    });
  }
})();
