const URL_BUSCA = 'https://geocoding-api.open-meteo.com/v1/search';
const URL_PREVISAO = 'https://api.open-meteo.com/v1/forecast';

const inputCidade = document.querySelector('#cidade');
const botaoBuscar = document.querySelector('#buscarClima');
const divClima = document.querySelector('#clima');

function descreverTempo(codigo) {
  if (codigo === 0) return 'Céu limpo';
  if (codigo <= 3) return 'Parcialmente nublado';
  if (codigo === 45 || codigo === 48) return 'Neblina';
  if (codigo >= 51 && codigo <= 57) return 'Garoa';
  if (codigo >= 61 && codigo <= 67) return 'Chuva';
  if (codigo >= 71 && codigo <= 77) return 'Neve';
  if (codigo >= 80 && codigo <= 82) return 'Pancadas de chuva';
  if (codigo >= 95) return 'Tempestade';
  return 'Condição não identificada';
}

function mostrarAviso(texto, tipo) {
  divClima.innerHTML = '';
  const aviso = document.createElement('div');
  aviso.className = 'alert alert-' + tipo + ' mb-0';
  aviso.textContent = texto;
  divClima.appendChild(aviso);
}

function mostrarCard(local, atual) {
  divClima.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'card-dg p-3';

  const titulo = document.createElement('strong');
  titulo.textContent = local;

  const temperatura = document.createElement('div');
  temperatura.className = 'display-6 text-forest';
  temperatura.textContent = Math.round(atual.temperature_2m) + ' °C';

  const detalhes = document.createElement('div');
  detalhes.className = 'small text-muted-custom';
  detalhes.textContent = descreverTempo(atual.weather_code) + ' · vento de ' + Math.round(atual.wind_speed_10m) + ' km/h';

  card.append(titulo, temperatura, detalhes);
  divClima.appendChild(card);
}

async function buscarClima() {
  const cidade = inputCidade.value.trim();

  if (cidade === '') {
    mostrarAviso('Digite o nome de uma cidade.', 'warning');
    return;
  }

  mostrarAviso('Carregando...', 'info');

  try {
    // 1) nome da cidade -> latitude e longitude
    const respostaBusca = await fetch(URL_BUSCA + '?name=' + encodeURIComponent(cidade) + '&count=1&language=pt');
    if (!respostaBusca.ok) {
      throw new Error('Busca respondeu ' + respostaBusca.status);
    }
    const dadosBusca = await respostaBusca.json();

    // quando nada é encontrado, a API devolve o JSON sem a chave "results"
    if (!dadosBusca.results || dadosBusca.results.length === 0) {
      mostrarAviso('Cidade "' + cidade + '" não encontrada. Confira a grafia.', 'danger');
      return;
    }

    const lugar = dadosBusca.results[0];

    // 2) coordenadas -> tempo atual
    const parametros = '?latitude=' + lugar.latitude + '&longitude=' + lugar.longitude +
      '&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto';
    const respostaClima = await fetch(URL_PREVISAO + parametros);
    if (!respostaClima.ok) {
      throw new Error('Previsão respondeu ' + respostaClima.status);
    }
    const dadosClima = await respostaClima.json();

    const nomeCompleto = lugar.name + (lugar.admin1 ? ', ' + lugar.admin1 : '') + ' - ' + lugar.country;
    mostrarCard(nomeCompleto, dadosClima.current);
  } catch (erro) {
    mostrarAviso('Não foi possível consultar o clima agora. Verifique sua conexão e tente de novo.', 'danger');
  }
}

botaoBuscar.addEventListener('click', buscarClima);
inputCidade.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    buscarClima();
  }
});