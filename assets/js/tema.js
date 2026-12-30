// Aplica o tema salvo antes da primeira pintura. Padrão do site: claro.
(function () {
  document.documentElement.classList.add('js');
  try {
    var t = localStorage.getItem('tema');
    if (t === 'claro' || t === 'escuro') document.documentElement.setAttribute('data-tema', t);
  } catch (e) { /* sem armazenamento: fica o claro */ }
})();
