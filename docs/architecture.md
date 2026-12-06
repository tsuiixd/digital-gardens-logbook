# 🛠️ Especificação Técnica (Tech Spec) - Digital Gardens Logbook

Este documento descreve o modelo de dados da aplicação **Digital Gardens Logbook**, responsável pelo gerenciamento de usuários e anotações.

As anotações dos usuários serão armazenadas contendo informações como data, título, conteúdo e configuração de privacidade. Cada anotação estará relacionada ao usuário responsável por sua criação e poderá ser mantida privada ou compartilhada na **Área de Convivência**.

---

## 1. Modelo de Dados (Diagrama ER)

Abaixo está o Diagrama Entidade-Relacionamento (DER) que representa a estrutura do **Digital Gardens Logbook**.

```mermaid
erDiagram
    USUARIO ||--o{ ANOTACAO : "possui"

    USUARIO {
        integer id PK "Identificador único do usuário"
        string nome "Nome do usuário"
        string email "Endereço de e-mail"
        string telefone "Telefone com máscara (42) 91234-5678"
        string senha "Credencial de acesso"
    }

    ANOTACAO {
        integer id PK "Gerado com Date.now()"
        integer usuarioId FK "Previsto, ainda não gravado"
        string data "Formato AAAA-MM-DD"
        string titulo "Título da anotação"
        string conteudo "Texto da anotação"
        boolean privada "true = privada, false = pública"
    }
```

---

## 2. Dicionário de Dados

### **Usuário**

Responsável por armazenar os dados necessários para a autenticação e identificação dos usuários do sistema.

* **id:** Identificador único do usuário.
* **nome:** Nome do usuário, podendo ser seu nome real ou um apelido.
* **email:** Endereço de e-mail utilizado para identificação e login.
* **senha:** Credencial utilizada para autenticação do usuário.

---

### **Anotação**

Responsável por representar um registro criado por um usuário no diário digital.

As anotações serão armazenadas relacionadas ao usuário que as criou. O sistema permitirá definir se cada anotação será privada ou pública.

* **id:** Identificador único da anotação no sistema.
* **usuarioId:** Identificador do usuário responsável pela anotação. (Previsto, porém ainda não gravado)
* **data:** Data em que a anotação foi registrada.
* **titulo:** Título da anotação.
* **conteudo:** Conteúdo escrito pelo usuário.
* **privacidade:** Define se a anotação será privada ou pública.

#### Exemplo

Uma anotação cadastrada no sistema poderá possuir os seguintes dados:

```json
{
  "id": 1796411762898,
  "data": "2026-12-04",
  "titulo": "Um dia especial",
  "conteudo": "Hoje foi um dia importante para mim...",
  "privada": true
}
```

Quando a anotação for definida como **privada**, ela ficará disponível somente para o próprio usuário.

Quando for definida como **pública**, poderá ser exibida na **Área de Convivência**, permitindo que outros usuários visualizem o texto compartilhado.

A entidade USUARIO está modelada, mas o cadastro ainda não persiste usuários.
---

## 3. Regras de Privacidade

As anotações poderão possuir os seguintes estados:

* **privada:** a anotação poderá ser visualizada somente pelo próprio usuário;
* **publica:** a anotação poderá ser visualizada por outros usuários através da Área de Convivência.

O usuário poderá alterar posteriormente o status de privacidade de suas anotações.

Quando uma anotação pública for alterada para privada, ela deverá deixar de aparecer na Área de Convivência.

## Armazenamento e APIs

| Camada | Onde | Detalhe |
|---|---|---|
| Web Storage | `localStorage`, chave `listaAnotacoes` | Array de anotações em JSON (`JSON.stringify` / `JSON.parse`) |
| API fake | JSON Server 0.17.4 em `http://localhost:3000/anotacoes` | `POST` com `fetch` e `async/await`; dados em `db.json` |
| API pública | Open-Meteo (Geocoding e Forecast) | `GET` com `fetch`, tratamento de cidade não encontrada e de falha de rede |

Fluxo ao salvar: valida o formulário, grava no `localStorage`, envia ao JSON Server e mostra o resultado.
O JSON Server roda só no computador do desenvolvedor (`npm run api`). Se estiver desligado, a página avisa com uma mensagem.

---

## 4. Funcionalidades Relacionadas aos Dados

O sistema deverá permitir:

* Cadastro de novos usuários; X
* Login e controle de acesso;
* Criação de anotações pessoais; X
* Registro de data, título e conteúdo; X
* Visualização das próprias anotações; X
* Visualização de uma anotação específica;
* Edição de anotações;
* Exclusão de anotações;
* Definição de anotações como públicas ou privadas; X
* Alteração da privacidade das anotações;
* Compartilhamento de anotações na Área de Convivência;
* Visualização das publicações de outros usuários.

## Design System (Forest Journal)

Definido como variáveis CSS em `css/custom.css`.

| Token | Valor | Uso |
|---|---|---|
| `--dg-bg` | #fbf9f2 | Fundo geral (bege) |
| `--dg-primary` | #54612e | Cor primária (verde-musgo) |
| `--dg-primary-hover` | #414c22 | Hover dos botões |
| `--dg-accent-pink` | #ff788d | Botão de destaque |
| `--dg-accent-pink-light` | #ffdada | Fundo do cadastro |
| `--dg-text` | #1b1c18 | Texto |
| `--dg-text-muted` | #646759 | Texto secundário |
| `--dg-border` | #c7c8b9 | Bordas |

Tipografia: **Merriweather** (títulos, serifada) e **Inter** (texto, sem serifa).
Componentes próprios: `.btn-forest`, `.btn-forest-outline`, `.btn-pink`, `.card-dg`.

---

As versões e as APIs estão em spec.md.
