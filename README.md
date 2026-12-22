# 💈 Hair Day

## Sobre o projeto

O Hair Day é uma aplicação web para gerenciamento de agendamentos de cortes de cabelo, desenvolvida durante meus estudos de JavaScript.

A aplicação permite cadastrar, consultar e cancelar agendamentos, integrando o front-end a uma API REST simulada com JSON Server.

O projeto tem como objetivo aplicar conceitos de manipulação do DOM, programação assíncrona, modularização, consumo de APIs e gerenciamento de dependências.

## 🚀 Funcionalidades

- Seleção da data do atendimento.
- Exibição dos horários de funcionamento.
- Controle de disponibilidade dos horários no front-end.
- Validação dos campos do formulário.
- Cadastro de agendamentos.
- Consulta de agendamentos por data.
- Organização dos atendimentos por manhã, tarde e noite.
- Cancelamento de agendamentos mediante confirmação.
- Atualização dinâmica da interface.
- Persistência de dados em arquivo JSON.
- Layout responsivo.

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Node.js
- NPM
- Webpack
- Webpack Dev Server
- Babel
- Day.js
- JSON Server
- Fetch API

## 📂 Estrutura do projeto

```text
hairday/
├── src/
│   ├── assets/
│   ├── libs/
│   ├── modules/
│   │   ├── form/
│   │   ├── schedules/
│   │   └── page-load.js
│   ├── services/
│   ├── styles/
│   ├── utils/
│   └── main.js
├── index.html
├── server.json
├── webpack.config.js
├── package.json
└── package-lock.json
```

## ⚙️ Como executar o projeto

### Pré-requisitos

- Node.js
- NPM

### 1. Clone ou baixe o repositório

Abra a pasta do projeto no terminal.

### 2. Instale as dependências

```bash
npm ci
```

### 3. Inicialize a API

```bash
npm run server
```

A API estará disponível em:

http://localhost:3334/schedules

### 4. Inicialize a aplicação

Em outro terminal, execute:

```bash
npm run dev
```

Acesse a aplicação pelo endereço:

http://localhost:3000/

Mantenha os dois servidores em execução durante a utilização da aplicação.

### 5. Gere a build

```bash
npm run build
```

Os arquivos compilados serão gerados na pasta `dist`.

## 🔗 Integração com API

A aplicação utiliza a Fetch API para realizar requisições HTTP de forma assíncrona.

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /schedules | Consultar agendamentos |
| POST | /schedules | Criar um agendamento |
| DELETE | /schedules/:id | Cancelar um agendamento |

Os dados são armazenados localmente no arquivo `server.json`, utilizando o JSON Server como API simulada.

## 📚 Conhecimentos aplicados

Durante o desenvolvimento deste projeto, foram praticados os seguintes conceitos:

- Manipulação do DOM.
- Manipulação e validação de formulários.
- Gerenciamento e delegação de eventos.
- Modularização com import e export.
- Métodos de arrays.
- Desestruturação de objetos e arrays.
- Template literals.
- Promises e async/await.
- Tratamento de exceções com try/catch.
- Consumo de APIs REST.
- Requisições HTTP.
- Manipulação de datas com Day.js.
- Configuração do Webpack e Babel.
- Gerenciamento de dependências com NPM.
- Operações Create, Read e Delete.

## 🔮 Melhorias futuras

- Edição de agendamentos.
- Aprimoramento do tratamento de respostas da API.
- Validação de conflitos de horários no back-end.
- Melhorias de acessibilidade.
- Integração com banco de dados relacional.
- Desenvolvimento de uma API própria com Node.js.

## 📝 Considerações

Projeto desenvolvido para fins educacionais e de portfólio, a partir de um template fornecido durante os estudos.

A aplicação utiliza uma API simulada e não se destina ao uso em produção.

## 👨‍💻 Autor

**Carlos Leonello**

- GitHub: https://github.com/carlosleonello
- LinkedIn: https://www.linkedin.com/in/carlos-leonello/
