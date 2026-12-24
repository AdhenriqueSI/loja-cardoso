(function () {
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  // ---------- Galeria do produto ----------
  var trilho = document.getElementById('trilho');
  if (trilho) {
    var slides = trilho.children.length;
    var minis = document.querySelectorAll('.mini');
    var contador = document.getElementById('contador');
    var atual = 0;
    function ir(i) {
      atual = (i + slides) % slides;
      trilho.scrollTo({ left: trilho.clientWidth * atual, behavior: 'smooth' });
    }
    function marcar() {
      var i = Math.round(trilho.scrollLeft / Math.max(1, trilho.clientWidth));
      atual = i;
      minis.forEach(function (m, k) { m.classList.toggle('ativo', k === i); });
      if (contador) contador.textContent = (i + 1) + ' / ' + slides;
    }
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(marcar); }, { passive: true });
    minis.forEach(function (m) { m.addEventListener('click', function () { ir(+m.dataset.i); }); });
    var ant = document.querySelector('.gal-ant'), seg = document.querySelector('.gal-seg');
    if (ant) ant.addEventListener('click', function () { ir(atual - 1); });
    if (seg) seg.addEventListener('click', function () { ir(atual + 1); });
  }

  // ---------- Catálogo ----------
  var grelha = document.getElementById('grelha-catalogo');
  if (!grelha) return;
  var cards = Array.prototype.slice.call(grelha.querySelectorAll('.card'));
  var q = document.getElementById('q');
  var ordenar = document.getElementById('ordenar');
  var chips = document.querySelectorAll('.chip');
  var contagem = document.getElementById('contagem');
  var titulo = document.getElementById('titulo-catalogo');
  var vazio = document.getElementById('vazio');
  var destaques = document.getElementById('destaques');
  var cat = new URLSearchParams(location.search).get('cat') || '';
  cards.forEach(function (c) { c._q = norm(c.dataset.q); });

  function aplicar() {
    var termo = norm(q.value.trim());
    var n = 0;
    cards.forEach(function (c) {
      var ok = (!cat || c.dataset.cat === cat) &&
        (!termo || termo.split(/\s+/).every(function (t) { return c._q.indexOf(t) > -1; }));
      c.hidden = !ok; if (ok) n++;
    });
    chips.forEach(function (ch) { ch.classList.toggle('ativo', ch.dataset.cat === cat); });
    titulo.textContent = cat || 'Todos os produtos';
    contagem.textContent = n + (n === 1 ? ' produto' : ' produtos');
    vazio.hidden = n > 0;
    if (destaques) destaques.hidden = !!(cat || termo);
  }
  function ordenarCards() {
    var modo = ordenar.value;
    var lista = cards.slice().sort(function (a, b) {
      if (modo === 'preco-asc' || modo === 'preco-desc') {
        var pa = +a.dataset.preco || Infinity, pb = +b.dataset.preco || Infinity;
        if (modo === 'preco-desc') { pa = +a.dataset.preco || -1; pb = +b.dataset.preco || -1; return pb - pa; }
        return pa - pb;
      }
      if (modo === 'nome') return a.dataset.nome.localeCompare(b.dataset.nome, 'pt');
      return (+a.dataset.ordem) - (+b.dataset.ordem);
    });
    lista.forEach(function (c) { grelha.appendChild(c); });
  }
  function escolher(novo, rolar) {
    cat = novo;
    var u = new URL(location.href);
    if (cat) u.searchParams.set('cat', cat); else u.searchParams.delete('cat');
    history.replaceState(null, '', u);
    aplicar();
    if (rolar) document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  }
  chips.forEach(function (ch) { ch.addEventListener('click', function () { escolher(ch.dataset.cat, false); }); });
  document.querySelectorAll('.cat-cartao').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); escolher(a.dataset.cat, true); });
  });
  document.querySelectorAll('.cats-nav a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var u = new URL(a.href);
      if (u.pathname !== location.pathname) return;
      e.preventDefault(); escolher(u.searchParams.get('cat') || '', true);
    });
  });
  q.addEventListener('input', aplicar);
  ordenar.addEventListener('change', ordenarCards);
  aplicar();
})();
