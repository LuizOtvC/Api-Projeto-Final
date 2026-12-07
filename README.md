# API - Projeto Final SENAI

API REST desenvolvida como parte do Projeto Final do Curso Técnico em Desenvolvimento de Sistemas do SENAI.

O projeto consiste em uma API para gerenciamento de chamados, usuários e categorias, utilizando tecnologias modernas de desenvolvimento backend.

## Tecnologias Utilizadas

- **Node.js** — Ambiente de execução JavaScript.
- **Express 5** — Framework para criação da API REST.
- **Prisma ORM** — ORM para gerenciamento e comunicação com o banco de dados.
- **PostgreSQL** — Banco de dados relacional.
- **JWT (JSON Web Token)** — Autenticação baseada em tokens.
- **bcryptjs** — Criptografia de senhas.
- **CORS** — Controle de acesso entre diferentes origens.
- **Postman** — Testes das rotas da API.

## Funcionalidades

- Gerenciamento de usuários.
- Cadastro e consulta de categorias.
- Criação e gerenciamento de chamados.
- Organização dos chamados por status e prioridade.
- Autenticação de usuários.
- Persistência de dados utilizando PostgreSQL.
- Integração com Prisma ORM.

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- PostgreSQL
- npm (instalado junto com o Node.js)

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/LuizOtvC/Api-Projeto-Final.git
```

### 2. Entrar na pasta do projeto

```bash
cd Api-Projeto-Final
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto.

Utilize o arquivo `.env.example` como referência:

```env
PORT=3333
```

Configure também a conexão com o banco PostgreSQL conforme a configuração do Prisma.

> Não compartilhe informações sensíveis, como senhas do banco de dados ou chaves secretas.

### 5. Gerar o Prisma Client

```bash
npm run build
```

### 6. Executar a API

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Para iniciar em modo normal:

```bash
npm start
```

Por padrão, a API utiliza a porta `3333`.

A API estará disponível em:

```text
http://localhost:3333
```

## Testes

O projeto possui uma pasta `postman` destinada aos testes das requisições da API.

Utilize o Postman para realizar requisições HTTP e verificar o funcionamento dos endpoints.

## Banco de Dados

O projeto utiliza PostgreSQL como banco de dados e Prisma ORM para a manipulação dos dados.

Os principais modelos presentes no sistema são:

| Modelo | Descrição |
|---|---|
| Usuario | Armazena os dados dos usuários |
| Categoria | Organiza os chamados por categorias |
| Chamado | Armazena os chamados registrados no sistema |

## Estrutura do Projeto

```text
Api-Projeto-Final/
│
├── postman/           # Testes da API
│
├── prisma/            # Configuração e schema do Prisma
│
├── src/               # Código-fonte da aplicação
│   └── server.js      # Inicialização do servidor
│
├── .env.example       # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json       # Dependências e scripts
├── package-lock.json
├── prisma.config.ts   # Configuração do Prisma
└── README.md          # Documentação do projeto
```

## Contexto Acadêmico

Este projeto foi desenvolvido como parte do Projeto Final do Curso Desenvolvendo Web Front-end de Sistemas do SENAI, com o objetivo de aplicar conhecimentos de desenvolvimento backend, criação de APIs REST, banco de dados relacional e autenticação.

## Autor

**LuizOtvC**

GitHub: [LuizOtvC](https://github.com/LuizOtvC)

Este projeto está sob a licença ISC.
