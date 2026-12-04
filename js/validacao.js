const formCadastro = document.querySelector('form');
const divResultado = document.querySelector('#resultado');

// Cada campo: seletor do input, seletor do span de erro e a mensagem de cada tipo de erro
const campos = [
  {
    input: '#regNome', erro: '#erroNome',
    msgs: {
      valueMissing: 'Informe seu nome.',
      tooShort: 'Use pelo menos 3 letras.',
      patternMismatch: 'Use apenas letras e espaços.'
    }
  },
  {
    input: '#regEmail', erro: '#erroEmail',
    msgs: {
      valueMissing: 'Informe seu e-mail.',
      typeMismatch: 'E-mail inválido.',
      patternMismatch: 'Use o formato nome@exemplo.com.'
    }
  },
  {
    input: '#regTelefone', erro: '#erroTelefone',
    msgs: {
      valueMissing: 'Informe seu telefone.',
      patternMismatch: 'Use o formato (42) 91234-5678.'
    }
  },
  {
    input: '#regSenha', erro: '#erroSenha',
    msgs: {
      valueMissing: 'Crie uma senha.',
      tooShort: 'Use pelo menos 6 caracteres.',
      patternMismatch: 'Use ao menos uma letra e um número.'
    }
  },
  {
    input: '#termosCheck', erro: '#erroTermos',
    msgs: { valueMissing: 'Você precisa aceitar os termos.' }
  }
];

function validarCampo(config) {
  const input = document.querySelector(config.input);
  const spanErro = document.querySelector(config.erro);

  if (input.checkValidity()) {
    spanErro.textContent = '';
    input.classList.remove('invalido');
    return true;
  }

  // validity tem um booleano para cada tipo de erro
  for (const tipo in config.msgs) {
    if (input.validity[tipo]) {
      spanErro.textContent = config.msgs[tipo];
      break;
    }
  }
  input.classList.add('invalido');
  return false;
}

// Reavalia o campo enquanto o usuário digita, para o erro sumir assim que corrigir
campos.forEach(function (config) {
  const input = document.querySelector(config.input);
  input.addEventListener('input', function () {
    if (input.classList.contains('invalido')) {
      validarCampo(config);
    }
  });
});

formCadastro.addEventListener('submit', function (event) {
  event.preventDefault();

  // map valida todos os campos de uma vez; every confere se todos passaram
  const tudoValido = campos.map(validarCampo).every(Boolean);

  if (tudoValido) {
    const nome = document.querySelector('#regNome').value;
    divResultado.textContent = 'Cadastro enviado com sucesso! Bem-vindo(a), ' + nome + '.';
  } else {
    divResultado.textContent = '';
  }
});