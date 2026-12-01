
(function () {
  var CHAVE = 'tema';
  var salvo = null;
  try { salvo = localStorage.getItem(CHAVE); } catch (e) {}

  var escuro = salvo
    ? salvo === 'escuro'
    : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  var botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'btn-tema';

  function aplicar() {
    document.body.classList.toggle('escuro', escuro);
    botao.textContent = escuro ? '\u2600\uFE0F' : '\uD83C\uDF19';
    botao.setAttribute('aria-label', escuro ? 'Ativar modo claro' : 'Ativar modo escuro');
    botao.title = botao.getAttribute('aria-label');
  }

  botao.addEventListener('click', function () {
    escuro = !escuro;
    try { localStorage.setItem(CHAVE, escuro ? 'escuro' : 'claro'); } catch (e) {}
    aplicar();
  });

  var menu = document.getElementById('menu');
  if (menu) {
    var item = document.createElement('li');
    item.appendChild(botao);
    menu.appendChild(item);
  } else {
    document.body.appendChild(botao);
  }
  aplicar();
})();
