# Back-end — Relíquia dos Lanches

API em **Node.js + Express**, conectada a um banco **MySQL**, para substituir o
`localStorage` do site por um banco de dados de verdade.

## O que esse back-end faz

- Salva **clientes** cadastrados (nome, idade, CEP, endereço)
- Salva o **cardápio** (73 produtos que já estavam no seu `script.js`)
- Salva **pedidos** completos (itens do carrinho, frete, total, forma de pagamento)
- Tem um **login de administrador** (usuário/senha) que protege as rotas de
  gestão (ver todos os pedidos, ver todos os clientes, criar/editar/remover produtos)

## 1. Pré-requisitos

- [Node.js](https://nodejs.org) instalado (versão 18 ou mais recente)
- MySQL Workbench já instalado (você já tem ✅)
- O MySQL Server rodando na sua máquina (geralmente já vem junto com o Workbench)

## 2. Criar o banco de dados

1. Abra o **MySQL Workbench** e conecte no seu servidor local.
2. Abra o arquivo `database/schema.sql` (File → Open SQL Script).
3. Selecione tudo (Ctrl+A) e clique no raio ⚡ (Execute) para rodar o script inteiro.
4. Isso vai criar o banco `reliquia_lanches` com todas as tabelas e já
   inserir os 73 produtos do seu cardápio.

## 3. Configurar o back-end

Abra o terminal dentro da pasta `backend/` e rode:

```bash
npm install
```

Isso baixa todas as bibliotecas necessárias (Express, MySQL, bcrypt, JWT etc).

Depois, copie o arquivo de exemplo de configuração:

```bash
cp .env.example .env
```

Abra o `.env` e preencha com a senha real do seu MySQL:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_do_mysql_aqui
DB_NAME=reliquia_lanches
DB_PORT=3306
PORTA_API=3000
JWT_SECRET=qualquer_texto_grande_e_aleatorio_aqui
```

## 4. Criar o administrador inicial

Rode este comando (só precisa rodar uma vez):

```bash
npm run seed-admin
```

Isso cria um admin com:
- **usuário:** `admin`
- **senha:** `admin123`

(Depois você pode trocar essa senha direto no banco, ou eu te ajudo a criar
uma tela de "alterar senha" se quiser.)

## 5. Rodar a API

```bash
npm start
```

Se tudo estiver certo, vai aparecer:

```
✅ Servidor rodando em http://localhost:3000
```

Teste abrindo `http://localhost:3000` no navegador — deve aparecer uma
mensagem JSON confirmando que a API está no ar.

## 6. Endpoints disponíveis

| Método | Rota                        | Precisa de login admin? | O que faz |
|--------|-----------------------------|:---:|-----------|
| POST   | `/api/auth/login`           | não | Login do admin (retorna um token) |
| POST   | `/api/clientes`             | não | Cadastra um cliente novo |
| GET    | `/api/clientes`             | sim | Lista todos os clientes |
| GET    | `/api/produtos`             | não | Lista o cardápio (aceita `?categoria=lanches`) |
| POST   | `/api/produtos`             | sim | Cria um produto novo |
| PUT    | `/api/produtos/:id`         | sim | Edita um produto |
| DELETE | `/api/produtos/:id`         | sim | Remove (desativa) um produto |
| POST   | `/api/pedidos`              | não | Registra um pedido novo (checkout) |
| GET    | `/api/pedidos`              | sim | Lista todos os pedidos |
| GET    | `/api/pedidos/:id`          | sim | Detalhe de um pedido, com os itens |
| PATCH  | `/api/pedidos/:id/status`   | sim | Atualiza o status do pedido |

Para chamar uma rota "sim" (protegida), envie o token recebido no login no
cabeçalho da requisição:

```
Authorization: Bearer SEU_TOKEN_AQUI
```

## Próximo passo

Esse back-end já está pronto e funcionando sozinho, mas o **front-end
(seus arquivos HTML) ainda não conversa com ele** — hoje ele continua usando
`localStorage`. O próximo passo é trocar, no `script.js`/`cadastro.html`/
`pagamento.html`, as chamadas de `localStorage` por chamadas `fetch()` para
essa API (ex: `fetch('http://localhost:3000/api/clientes', { method: 'POST', ... })`).

Quando quiser, é só pedir que eu faço essa integração do front-end com essa API.
