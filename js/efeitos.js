$(document).ready(function () {
  // Máscara de telefone (só existe no cadastro; nas outras páginas não faz nada)
  $('#regTelefone').mask('(00) 00000-0000');

  // Animação do painel de anotações (nova-anotacao.html)
  const painel = $('#resultado');
  painel.hide();       // começa oculto
  painel.fadeIn(800);  // aparece suavemente em 800 ms

  // Ao salvar uma anotação, a lista é redesenhada: anima de novo
  $('form').on('submit', function () {
    painel.hide().fadeIn(600);
  });
});