// Alternador de tema, seletor de idioma, menu no celular e seção atual no menu.
(function () {
  var raiz = document.documentElement;

  var botaoTema = document.querySelector('[data-alternar-tema]');
  if (botaoTema) {
    var atualizarTema = function () {
      var claro = raiz.getAttribute('data-tema') !== 'escuro';
      botaoTema.setAttribute('aria-label', claro ? botaoTema.dataset.escuro : botaoTema.dataset.claro);
    };
    botaoTema.addEventListener('click', function () {
      var novo = raiz.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro';
      raiz.setAttribute('data-tema', novo);
      try { localStorage.setItem('tema', novo); } catch (e) { /* sem persistência */ }
      atualizarTema();
    });
    atualizarTema();
  }

  // Guarda o idioma escolhido e mantém a seção em que a pessoa estava.
  [].forEach.call(document.querySelectorAll('[data-idioma]'), function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('idioma', a.dataset.idioma); } catch (e) { /* sem persistência */ }
      if (location.hash) a.hash = location.hash;
    });
  });
  var idiomas = document.querySelector('[data-idiomas]');
  if (idiomas) {
    document.addEventListener('click', function (e) { if (!idiomas.contains(e.target)) idiomas.open = false; });
    idiomas.addEventListener('focusout', function (e) { if (e.relatedTarget && !idiomas.contains(e.relatedTarget)) idiomas.open = false; });
    idiomas.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && idiomas.open) { idiomas.open = false; idiomas.querySelector('summary').focus(); }
    });
  }

  var botaoMenu = document.querySelector('[data-menu-botao]');
  var menu = document.getElementById('menu-principal');
  if (botaoMenu && menu) {
    var aberto = false;
    var definirMenu = function (abrir, foco) {
      aberto = abrir;
      menu.classList.toggle('aberto', abrir);
      botaoMenu.setAttribute('aria-expanded', String(abrir));
      botaoMenu.setAttribute('aria-label', abrir ? botaoMenu.dataset.fechar : botaoMenu.dataset.abrir);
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

  // Marca no menu a seção que está no topo da tela.
  var links = menu ? [].slice.call(menu.querySelectorAll('a[href^="#"]')) : [];
  if (links.length) {
    var secoes = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
    var marcar = function () {
      var atual = -1;
      secoes.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= innerHeight * 0.35) atual = i; });
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) atual = links.length - 1;
      links.forEach(function (a, i) {
        if (i === atual) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    addEventListener('scroll', marcar, { passive: true });
    addEventListener('resize', marcar);
    marcar();
  }
})();
