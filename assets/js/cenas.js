// Cenas em WebGL puro, sem biblioteca. Cada <canvas data-cena> é uma nuvem de pontos com um só shader.
// São ilustração: ficam com aria-hidden e, sem WebGL, não aparecem. Só desenham quando visíveis,
// param com o botão do cabeçalho e, com movimento reduzido, mostram um quadro parado.
(function () {
  var telas = [].slice.call(document.querySelectorAll('canvas[data-cena]'));
  if (!telas.length || !window.WebGLRenderingContext) return;
  var RAD = Math.PI / 180, CAXIAS = [-51.18, -29.17];
  // Destinos ilustrativos nas regiões citadas na experiência em exportação, mais Ásia e América do Norte no globo.
  var DESTINOS = [[-70.7, -33.4], [-74.1, 4.7], [-99.1, 19.4], [18.4, -33.9], [3.4, 6.5], [31.2, 30], [4.5, 51.9], [-3.7, 40.4]];
  var LONGE = [[-74, 40.7], [121.5, 31.2], [72.8, 19]];

  var bruto = atob(TERRA), oito = new Uint8Array(bruto.length);
  for (var b = 0; b < bruto.length; b++) oito[b] = bruto.charCodeAt(b);
  var terra = new Int16Array(oito.buffer);

  // gerador com semente: a mesma figura em toda visita
  function sorteio(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function esfera(lng, lat, r) {
    var c = Math.cos(lat * RAD) * r;
    return [c * Math.sin(lng * RAD), Math.sin(lat * RAD) * r, c * Math.cos(lng * RAD)];
  }

  // Cada ponto: x, y, z, posição no caminho (-1 = parado), fase, destaque, tamanho.
  function globo() {
    var v = [];
    for (var i = 0; i < terra.length; i += 2) v.push.apply(v, esfera(terra[i] / 100, terra[i + 1] / 100, 1).concat(-1, 0, 0, 1));
    var a = esfera(CAXIAS[0], CAXIAS[1], 1);
    DESTINOS.concat(LONGE).forEach(function (d, k) {
      var z = esfera(d[0], d[1], 1), ang = Math.acos(a[0] * z[0] + a[1] * z[1] + a[2] * z[2]), n = Math.round(60 + ang * 70);
      for (var j = 0; j <= n; j++) {
        var t = j / n, p = Math.sin((1 - t) * ang) / Math.sin(ang), q = Math.sin(t * ang) / Math.sin(ang), h = 1.005 + Math.sin(t * Math.PI) * ang * 0.13;
        v.push((a[0] * p + z[0] * q) * h, (a[1] * p + z[1] * q) * h, (a[2] * p + z[2] * q) * h, t, k * 0.37 % 1, 1, 0.75);
      }
      v.push(z[0] * 1.005, z[1] * 1.005, z[2] * 1.005, -1, 0, 1, 2.6);
    });
    v.push(a[0] * 1.005, a[1] * 1.005, a[2] * 1.005, -1, 0, 1, 4);
    return { v: v, escala: 0.8, ponto: 0.0062, inclina: 0.12, giro: 0.62, vai: 0.5, esfera: 1, fundo: 1 };
  }

  // Mapa do Atlântico, com rotas a partir de Caxias do Sul.
  function rotas() {
    var v = [], X = function (l) { return (l + 32) / 62; }, Y = function (l) { return (l - 9) / 62; };
    for (var i = 0; i < terra.length; i += 2) {
      var l = terra[i] / 100, m = terra[i + 1] / 100;
      if (l > -118 && l < 54 && m > -56 && m < 62) v.push(X(l), Y(m), 0, -1, 0, 0, 1);
    }
    var a = [X(CAXIAS[0]), Y(CAXIAS[1])];
    DESTINOS.forEach(function (d, k) {
      var z = [X(d[0]), Y(d[1])], dist = Math.hypot(z[0] - a[0], z[1] - a[1]), n = Math.round(24 + dist * 60);
      for (var j = 0; j <= n; j++) { var t = j / n; v.push(a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t + Math.sin(t * Math.PI) * dist * 0.16, 0.02, t, k * 0.31 % 1, 1, 0.8); }
      v.push(z[0], z[1], 0.02, -1, 0, 1, 2.6);
    });
    v.push(a[0], a[1], 0.02, -1, 0, 1, 4);
    return { v: v, escala: 0.98, ponto: 0.011, inclina: 0, giro: 0, vai: 0, esfera: 0, fundo: 0 };
  }

  // Leque de cenários: do mesmo ponto de partida saem muitos caminhos; um deles é o cenário-base.
  function cenarios() {
    var v = [], r = sorteio(77), n = 90;
    for (var c = 0; c < 34; c++) {
      var base = c === 0, y = 0, tend = base ? 0.1 : (r() + r() + r() - 1.5) * 1.25, fase = r();
      for (var j = 0; j <= n; j++) {
        var t = j / n;
        y += base ? 0 : (r() - 0.5) * 0.045 * Math.sqrt(t);
        v.push(-1.4 + t * 2.8, tend * Math.pow(t, 1.35) * 0.95 + y, 0, t, fase, base ? 1 : 0, base ? 1.5 : 0.8);
      }
    }
    v.push(-1.4, 0, 0, -1, 0, 1, 4);
    return { v: v, escala: 0.86, ponto: 0.013, inclina: 0, giro: 0, vai: 0, esfera: 0, fundo: 0 };
  }

  // Prédios de uma cidade, desenhados pelas arestas; alguns em destaque.
  function municipio() {
    var v = [], r = sorteio(1203), L = 7, P = 0.05, M = (L - 1) / 2;
    for (var i = 0; i < L; i++) for (var j = 0; j < L; j++) {
      var d = Math.hypot(i - M, j - M) / 4.3, h = 0.08 + Math.pow(1 - d, 1.6) * (0.35 + r() * 1.15), dest = r() > 0.86 ? 1 : 0;
      var X = (i - M) * 0.34, Z = (j - M) * 0.34, m = 0.105, n = Math.max(1, Math.round(h / P)), k, q;
      for (k = 0; k <= n; k++) for (q = 0; q < 4; q++)
        v.push(X + (q % 2 ? m : -m), -0.35 + h * k / n, Z + (q > 1 ? m : -m), k / n, 0, dest, 0.85);
      for (k = 0; k < 5; k++) { // contorno do telhado
        var o = -m + 2 * m * k / 5;
        [[o, -m], [m, o], [-o, m], [-m, -o]].forEach(function (c) { v.push(X + c[0], -0.35 + h, Z + c[1], 1, 0, dest, 1); });
      }
    }
    return { v: v, escala: 0.86, ponto: 0.0125, inclina: 0.5, giro: 0.62, vai: 0.3, esfera: 0, fundo: 1, sobe: 1 };
  }
  var FORMAS = { globo: globo, rotas: rotas, cenarios: cenarios, municipio: municipio };

  var VERT = 'attribute vec3 p;attribute vec4 q;uniform mat3 m;uniform vec4 e;uniform float t,entra,px,esf,fundo,sobe;varying float a;varying float cor;' +
    'void main(){vec3 s=p;if(sobe>.5)s.y=-.35+(p.y+.35)*entra;vec3 r=m*s;float z=r.z;gl_Position=vec4(r.xy*e.xy,0.,1.);' +
    'float vis=1.,tam=q.w;' +
    'if(esf>.5){vis=smoothstep(-.15,.45,z);vis=max(vis,q.z>.5?0.:.1);}else if(fundo>.5){vis=mix(.45,1.,smoothstep(-1.2,1.2,z));}' +
    'float pulso=0.;if(q.x>=0.&&sobe<.5){float d=fract(q.x-t*.16-q.y);d=min(d,1.-d);pulso=smoothstep(.045,0.,d);vis*=mix(q.z>.5?.55:.4,1.,pulso)*step(q.x,entra*1.001);}' +
    'if(sobe>.5)vis*=.55+.45*q.x;' +
    'a=vis*(q.x<0.||sobe>.5?entra:1.);cor=max(q.z,pulso*.9*step(sobe,.5));gl_PointSize=max(1.5,px*tam*(1.+pulso*1.1));}';
  var FRAG = 'precision mediump float;varying float a;varying float cor;uniform vec3 c0,c1;' +
    'void main(){float d=length(gl_PointCoord-.5);float k=smoothstep(.5,.36,d)*a;gl_FragColor=vec4(mix(c0,c1,cor)*k,k);}';

  function rgb(txt) { return (txt.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(function (n) { return n / 255; }); }
  function hex(h) { h = h.trim().slice(1); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }

  function montar(tela) {
    var gl = tela.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return null;
    var f = FORMAS[tela.dataset.cena](), dados = new Float32Array(f.v), total = dados.length / 7, u = {}, cena = { tela: tela, visivel: false, inicio: 0, pronto: false };
    function programa() {
      var pr = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(pr, s); });
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
      var lp = gl.getAttribLocation(pr, 'p'), lq = gl.getAttribLocation(pr, 'q');
      gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 3, gl.FLOAT, false, 28, 0);
      gl.enableVertexAttribArray(lq); gl.vertexAttribPointer(lq, 4, gl.FLOAT, false, 28, 12);
      ['m', 'e', 't', 'entra', 'px', 'esf', 'fundo', 'sobe', 'c0', 'c1'].forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); });
      gl.uniform1f(u.esf, f.esfera); gl.uniform1f(u.fundo, f.fundo); gl.uniform1f(u.sobe, f.sobe || 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      return true;
    }
    if (!programa()) return null;
    cena.cores = function () { var s = getComputedStyle(tela); gl.uniform3fv(u.c0, rgb(s.color)); gl.uniform3fv(u.c1, hex(s.getPropertyValue('--acento'))); };
    cena.medir = function () {
      var d = Math.min(devicePixelRatio || 1, 2), w = Math.round(tela.clientWidth * d), h = Math.round(tela.clientHeight * d);
      if (!w || !h) return;
      if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; }
      gl.viewport(0, 0, w, h);
      // globo e cidade cabem no menor lado; mapa e leque são mais largos que altos
      var largo = f.esfera ? 1 : f.sobe ? 1.3 : 1.45, r = Math.min(w / largo, h) * f.escala;
      gl.uniform4f(u.e, r / w, r / h, 0, 0); gl.uniform1f(u.px, Math.max(1.5 * d, r * f.ponto));
    };
    // tempo em segundos; entra vai de 0 a 1 na chegada
    cena.desenhar = function (tempo, entra) {
      var y = f.giro + (f.esfera ? Math.sin(tempo * 0.1) * f.vai : Math.sin(tempo * 0.16) * f.vai), x = f.inclina, cy = Math.cos(y), sy = Math.sin(y), cx = Math.cos(x), sx = Math.sin(x);
      gl.uniformMatrix3fv(u.m, false, [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
      gl.uniform1f(u.t, tempo); gl.uniform1f(u.entra, entra);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, total);
    };
    tela.addEventListener('webglcontextlost', function (ev) { ev.preventDefault(); cena.perdida = true; });
    tela.addEventListener('webglcontextrestored', function () { if (programa()) { cena.perdida = false; cena.cores(); cena.medir(); quadro(); } });
    return cena;
  }

  var raiz = document.documentElement, cenas = telas.map(montar).filter(Boolean);
  if (!cenas.length) return;
  raiz.classList.add('webgl');

  var reduz = matchMedia('(prefers-reduced-motion: reduce)'), botao = document.querySelector('[data-pausar]');
  var pausado = false, relogio = 0, antes = 0, pedido = 0;
  try { pausado = localStorage.getItem('animacoes') === 'pausadas'; } catch (e) { /* sem persistência */ }
  function parado() { return pausado || reduz.matches; }
  function pintar(c) {
    if (c.perdida) return;
    var k = parado() ? 1 : Math.min(1, (relogio - c.inicio) / 1.4);
    c.desenhar(relogio, 1 - Math.pow(1 - k, 3));
  }
  function laco(agora) {
    pedido = 0;
    relogio += Math.min(0.05, (agora - antes) / 1000); antes = agora;
    var algum = false;
    cenas.forEach(function (c) { if (c.visivel) { algum = true; pintar(c); } });
    if (algum && !parado() && !document.hidden) pedido = requestAnimationFrame(laco);
  }
  function quadro() {
    if (parado()) { cenas.forEach(pintar); return; }
    if (!pedido) { antes = performance.now(); pedido = requestAnimationFrame(laco); }
  }
  function estado() {
    raiz.classList.toggle('pausado', pausado);
    if (botao) { botao.hidden = reduz.matches; botao.setAttribute('aria-label', pausado ? botao.dataset.retomar : botao.dataset.parar); }
    quadro();
  }
  if (botao) botao.addEventListener('click', function () {
    pausado = !pausado;
    try { localStorage.setItem('animacoes', pausado ? 'pausadas' : 'ativas'); } catch (e) { /* sem persistência */ }
    estado();
  });
  if (reduz.addEventListener) reduz.addEventListener('change', estado);
  document.addEventListener('visibilitychange', quadro);
  new MutationObserver(function () { cenas.forEach(function (c) { c.cores(); }); quadro(); }).observe(raiz, { attributes: true, attributeFilter: ['data-tema'] });
  function medirTudo() { cenas.forEach(function (c) { c.medir(); }); quadro(); }
  addEventListener('resize', medirTudo);
  if (window.IntersectionObserver) {
    var olho = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var c = cenas.filter(function (x) { return x.tela === e.target; })[0];
        c.visivel = e.isIntersecting;
        if (e.isIntersecting && !c.pronto) { c.pronto = true; c.inicio = relogio; }
      });
      quadro();
    }, { threshold: 0.01 });
    cenas.forEach(function (c) { olho.observe(c.tela); });
  } else cenas.forEach(function (c) { c.visivel = true; });
  cenas.forEach(function (c) { c.cores(); });
  medirTudo();
  estado();
})();
