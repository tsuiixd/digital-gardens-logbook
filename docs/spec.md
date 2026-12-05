## Stack e versões

| Tecnologia | Versão | Uso no projeto |
|---|---|---|
| HTML5 | — | Estrutura das páginas |
| CSS3 | — | Design System em `css/custom.css` |
| JavaScript | ES6+ | Classes, eventos, `fetch` com `async/await` |
| Bootstrap | v5.3.8 | Framework CSS e componentes |
| Bootstrap Icons | v1.13.1 | Ícones |
| jQuery | v4.0.0 | Animação `fadeIn` e máscara |
| jQuery Mask Plugin | v1.14.16 | Máscara de telefone no cadastro |
| JSON Server | v0.17.4 | API fake (`http://localhost:3000/anotacoes`, `npm run api`) |
| uuid | v14.0.2 | Instalado, ainda não usado |
| gh-pages | v6.3.0 | Publicação no GitHub Pages |
| Node.js | v24.13.1 (LTS) | Ambiente de desenvolvimento |
| NPM | v11.19.1 | Gerenciamento de dependências |
| Git / GitHub | — | Versionamento |
| Stitch | — | Prototipação das interfaces |

## APIs públicas

- **Open-Meteo Geocoding API** (v1): `https://geocoding-api.open-meteo.com/v1/search`. Converte o nome da cidade em coordenadas.
- **Open-Meteo Forecast API** (v1): `https://api.open-meteo.com/v1/forecast`. Devolve temperatura, código do tempo e vento atuais.
- Sem autenticação, resposta em JSON, consumo com `fetch` e `async/await` em `js/clima.js`.
- Uso: na tela Nova Anotação, o usuário busca uma cidade e vê o clima. O dado não é gravado na anotação.
