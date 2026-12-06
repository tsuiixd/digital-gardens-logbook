class Anotacao {
  constructor(data, titulo, conteudo, privada) {
    this.id = Date.now(); // identificador simples e único
    this.data = data;
    this.titulo = titulo;
    this.conteudo = conteudo;
    this.privada = privada;
  }
}

const CHAVE = 'listaAnotacoes';
const API_URL = 'http://localhost:3000/anotacoes';
const divMensagem = document.querySelector('#mensagem');

function mostrarMensagem(texto, tipo) {
  divMensagem.className = 'alert alert-' + tipo + ' mt-4';
  divMensagem.textContent = texto;
}
const formAnotacao = document.querySelector('form');
const divResultado = document.querySelector('#resultado');

function lerAnotacoes() {
  return JSON.parse(localStorage.getItem(CHAVE)) || [];
}

function salvarAnotacao(anotacao) {
  const lista = lerAnotacoes();
  lista.push(anotacao);
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

async function exibirAnotacoes() {
  divResultado.innerHTML = '';
  let lista;

  try {
    const resposta = await fetch(API_URL);
    if (!resposta.ok) {
      throw new Error('Servidor respondeu ' + resposta.status);
    }
    lista = await resposta.json();
  } catch (erro) {
    divResultado.textContent = 'Não foi possível carregar as anotações do servidor. O JSON Server está rodando?';
    return;
  }

  if (lista.length === 0) {
    divResultado.textContent = 'Nenhuma anotação salva ainda.';
    return;
  }

  const titulo = document.createElement('h3');
  titulo.className = 'h5 text-forest';
  titulo.textContent = 'Minhas anotações';
  divResultado.appendChild(titulo);

  lista.forEach(function (a) {
    const card = document.createElement('div');
    card.className = 'border rounded-3 p-3 mb-3 bg-white';

    const cab = document.createElement('strong');
    cab.textContent = a.titulo + ' (' + (a.privada ? 'Privada' : 'Pública') + ')';

    const dt = document.createElement('div');
    dt.className = 'small text-muted-custom';
    dt.textContent = a.data;

    const texto = document.createElement('p');
    texto.className = 'mb-0 mt-2';
    texto.textContent = a.conteudo;

    card.append(cab, dt, texto);
    divResultado.appendChild(card);
  });
}

formAnotacao.addEventListener('submit', async function (event) {
  event.preventDefault();
  if (!formAnotacao.checkValidity()) {
    return;
  }

  const anotacao = new Anotacao(
    document.querySelector('#entryDate').value,
    document.querySelector('#entryTitle').value,
    document.querySelector('#entryContent').value,
    !document.querySelector('#privacySwitch').checked
  );

  // 1) salva no navegador
  salvarAnotacao(anotacao);

  // 2) envia para o servidor
  try {
    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(anotacao)
    });

    if (!resposta.ok) {
      throw new Error('Servidor respondeu ' + resposta.status);
    }

    mostrarMensagem('Anotação salva no navegador e no servidor!', 'success');
    await exibirAnotacoes();
  } catch (erro) {
    mostrarMensagem('Salva no navegador, mas o servidor não respondeu. O JSON Server está rodando?', 'warning');
  }

  document.querySelector('#entryTitle').value = '';
  document.querySelector('#entryContent').value = '';
  formAnotacao.classList.remove('was-validated');
});

document.querySelector('#limpar').addEventListener('click', function () {
  document.querySelectorAll('input, textarea').forEach(function (campo) {
    if (campo.type === 'checkbox') {
      campo.checked = false;
      campo.dispatchEvent(new Event('change'));
    } else {
      campo.value = '';
    }
  });
  formAnotacao.classList.remove('was-validated');
});

// Ao abrir a página, mostra o que já está salvo
document.addEventListener('DOMContentLoaded', exibirAnotacoes);