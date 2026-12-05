# Associação Beneficente Anjos do Lar

Projeto acadêmico desenvolvido com JavaScript, Vite Plus e Express.

## Tecnologias utilizadas

- JavaScript
- Vite Plus
- Node.js
- Express
- Dotenv

## Como instalar

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

## Como executar

É necessário abrir dois terminais no VS Code.

**Terminal 1 — Iniciar a API:**

```bash
npm run api
```

**Terminal 2 — Iniciar a aplicação:**

```bash
npm run dev
```

Abra no navegador o endereço apresentado pelo Vite, normalmente:

http://localhost:5173

## Testar a API

Acesse:

http://localhost:3000/api/health

A API deverá retornar o status de funcionamento como `ok`.

## Configurar o banco de dados

É necessário ter o MySQL Server instalado e em funcionamento.

1. Abra o MySQL Workbench.
2. Conecte-se ao servidor MySQL.
3. Abra o arquivo `database/schema.sql` no Workbench.
4. Execute o script para criar o banco de dados e suas tabelas.

## Configurar o arquivo .env

Na pasta principal do projeto, copie o arquivo `.env.example` e crie um arquivo chamado `.env`.

Preencha as configurações de acordo com o MySQL instalado no computador:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_do_mysql
DB_NAME=anjosdolar
```

Substitua `sua_senha_do_mysql` pela senha configurada no MySQL. Não compartilhe o arquivo `.env` nem envie sua senha ao GitHub.

## Objetivo do projeto

Desenvolver um sistema para auxiliar a Associação Beneficente Anjos do Lar na gestão de voluntários, doações e estoque solidário.
