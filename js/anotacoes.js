// A entidade do projeto: uma anotação do diário
class Anotacao {
  constructor(data, titulo, conteudo, privada) {
    this.data = data;
    this.titulo = titulo;
    this.conteudo = conteudo;
    this.privada = privada;
  }
}

const formAnotacao = document.querySelector('form');
const divResultado = document.querySelector('#resultado');

formAnotacao.addEventListener('submit', function (event) {
  event.preventDefault(); // impede o recarregamento da página

  // O form tem "novalidate", então o navegador não barra campos vazios.
  // Por isso a checagem é feita aqui.
  if (!formAnotacao.checkValidity()) {
    return;
  }

  const data = document.querySelector('#entryDate').value;
  const titulo = document.querySelector('#entryTitle').value;
  const conteudo = document.querySelector('#entryContent').value;
  const privada = !document.querySelector('#privacySwitch').checked;

  const anotacao = new Anotacao(data, titulo, conteudo, privada);

  divResultado.innerHTML = `
    <h3 class="h5 text-forest">Anotação salva:</h3>
    <p><strong>Data:</strong> ${anotacao.data}</p>
    <p><strong>Título:</strong> ${anotacao.titulo}</p>
    <p><strong>Conteúdo:</strong> ${anotacao.conteudo}</p>
    <p><strong>Privacidade:</strong> ${anotacao.privada ? 'Privada' : 'Pública'}</p>
  `;
});

const btnLimpar = document.querySelector('#limpar');

btnLimpar.addEventListener('click', function () {
  const campos = document.querySelectorAll('input, textarea');
  campos.forEach(function (campo) {
    if (campo.type === 'checkbox') {
      campo.checked = false;
      campo.dispatchEvent(new Event('change')); // atualiza o texto "Privada/Pública"
    } else {
      campo.value = '';
    }
  });
  formAnotacao.classList.remove('was-validated');
  divResultado.innerHTML = '';
});