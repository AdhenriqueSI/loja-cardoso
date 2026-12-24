(function () {
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  // Galeria do produto
  var foto = document.getElementById('foto');
  document.querySelectorAll('.mini').forEach(function (b) {
    b.addEventListener('click', function () {
      foto.src = b.dataset.src;
      document.querySelectorAll('.mini').forEach(function (x) { x.classList.remove('ativo'); });
      b.classList.add('ativo');
    });
  });

  // Catálogo: pesquisa e filtro por categoria
  var catalogo = document.getElementById('catalogo');
  if (!catalogo) return;
  var cards = Array.prototype.slice.call(catalogo.querySelectorAll('.card'));
  var q = document.getElementById('q');
  var chips = document.querySelectorAll('.chip');
  var contagem = document.getElementById('contagem');
  var vazio = document.getElementById('vazio');
  var destaques = document.getElementById('destaques');
  var params = new URLSearchParams(location.search);
  var cat = params.get('cat') || '';
  cards.forEach(function (c) { c._q = norm(c.dataset.q); });

  function aplicar() {
    var termo = norm(q.value.trim());
    var n = 0;
    cards.forEach(function (c) {
      var ok = (!cat || c.dataset.cat === cat) && (!termo || termo.split(/\s+/).every(function (t) { return c._q.indexOf(t) > -1; }));
      c.hidden = !ok; if (ok) n++;
    });
    chips.forEach(function (ch) { ch.classList.toggle('ativo', ch.dataset.cat === cat); });
    contagem.textContent = n + (n === 1 ? ' produto' : ' produtos') + (cat ? ' em ' + cat : '');
    vazio.hidden = n > 0;
    if (destaques) destaques.hidden = !!(cat || termo);
  }
  chips.forEach(function (ch) {
    ch.addEventListener('click', function () {
      cat = ch.dataset.cat;
      var u = new URL(location.href);
      if (cat) u.searchParams.set('cat', cat); else u.searchParams.delete('cat');
      history.replaceState(null, '', u);
      aplicar();
    });
  });
  q.addEventListener('input', aplicar);
  aplicar();
})();
