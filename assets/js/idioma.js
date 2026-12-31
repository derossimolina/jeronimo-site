// Primeira visita à raiz: leva ao idioma do navegador. Sem correspondência, fica o inglês.
// O GitHub Pages não informa o país; o idioma do navegador é o sinal disponível, e não sai do aparelho.
(function () {
  var disponiveis = ['en', 'pt', 'es', 'fr', 'zh'], alvo = null;
  try { alvo = localStorage.getItem('idioma'); } catch (e) { /* sem armazenamento */ }
  if (disponiveis.indexOf(alvo) < 0) {
    alvo = null;
    // Quem já está no site escolheu este endereço.
    if (document.referrer.indexOf(location.origin + '/') === 0) return;
    (navigator.languages || [navigator.language || 'en']).some(function (l) {
      var base = l.toLowerCase().split('-')[0];
      if (disponiveis.indexOf(base) >= 0) alvo = base;
      return alvo;
    });
  }
  if (alvo && alvo !== 'en') location.replace('/' + alvo + '/' + location.search + location.hash);
})();
