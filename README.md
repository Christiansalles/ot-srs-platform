# ot-srs-platform

[![CI](https://img.shields.io/github/actions/workflow/status/Christiansalles/ot-srs-platform/ci.yml?branch=main&label=CI&logo=githubactions&logoColor=white)](https://github.com/Christiansalles/ot-srs-platform/actions/workflows/ci.yml)
[![Docker](https://img.shields.io/github/actions/workflow/status/Christiansalles/ot-srs-platform/docker.yml?branch=main&label=Docker&logo=docker&logoColor=white)](https://github.com/Christiansalles/ot-srs-platform/actions/workflows/docker.yml)
[![Docker Compose](https://img.shields.io/github/actions/workflow/status/Christiansalles/ot-srs-platform/compose.yml?branch=main&label=Docker%20Compose&logo=docker&logoColor=white)](https://github.com/Christiansalles/ot-srs-platform/actions/workflows/compose.yml)
![C317](https://img.shields.io/badge/C317-Inatel%20%C2%B7%20Grupo%208-0B3D91)

![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520-5FA04E?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Jest](https://img.shields.io/badge/testes-Jest%20%2B%20Vitest%20%2B%20Playwright-C21325?logo=jest&logoColor=white)

Plataforma web do Observatório do Turismo de Santa Rita do Sapucaí (OT-SRS), feita para a secretaria municipal responsável pelo turismo (SMCELT). Projeto da disciplina C317 do Inatel, Grupo 8.

- **Portal público:** página inicial com os destaques, tabela de indicadores com filtros por ano, semestre e setor, dashboard com cards e gráficos, relatórios em PDF para baixar e uma página com as orientações do Cadastur e da FNRH Digital.
- **Painel administrativo:** a equipe da SMCELT cadastra e edita medições, envia relatórios em PDF, publica e despublica o que o portal mostra e cuida das contas de quem usa o painel.

> **Os números são ilustrativos.** Os dados oficiais da SMCELT não estavam disponíveis durante a disciplina. Os indicadores e os dois relatórios que o sistema carrega foram montados a partir dos protótipos e estão em `backend/prisma/dados/`, cada um com a sua `fonte`. A SMCELT troca esses valores pelos oficiais pelo próprio painel ([guia de implantação, seção 6](docs/implantacao.md#6-dados-ilustrativos)).

## Documentação

| Para | Leia |
|---|---|
| Instalar num servidor, trocar as senhas, fazer backup e atualizar | [Guia de implantação](docs/implantacao.md) |
| Rotas, campos e códigos de erro da API | [Contrato da API](docs/contrato-api.md) |
| O que o sistema deve fazer e o que ficou de fora | [Escopo](docs/projeto/escopo.md) e [decisões](docs/projeto/decisoes.md) |
| Como os testes estão organizados | [Plano de testes](docs/testes/plano-de-testes.md) |
| Branches, commits e pull requests | [Fluxo de trabalho](docs/fluxo-de-trabalho.md) |
| Todo o resto (mockups, planejamento, evidências, relatórios dos milestones) | [Índice da documentação](docs/README.md) |

## Como rodar

Precisa de **Git** e do **Docker Desktop** ligado, com containers Linux e Docker Compose. Node.js 20 ou mais recente só é necessário para rodar a API, o front ou os testes fora do Docker.

A versão entregue fica na `main`, marcada com a tag `v1.0.0`. A branch padrão do repositório é a `develop`, então troque de branch depois de clonar:

```bash
git clone https://github.com/Christiansalles/ot-srs-platform.git
cd ot-srs-platform
git switch main
docker compose up --build
```

Na primeira vez, o Docker baixa as imagens e constrói a API e o front, o que leva alguns minutos. A API espera o PostgreSQL ficar saudável, aplica as migrações e roda a carga inicial antes de atender.

| Serviço | Endereço |
| --- | --- |
| Portal público | <http://localhost:8080> |
| Painel administrativo | <http://localhost:8080/admin/login> |
| API | <http://localhost:3000> (saúde em <http://localhost:3000/api/health>) |
| Adminer | <http://localhost:8081> (servidor `db`, usuário `ot`, senha `ot`, banco `ot_srs`) |

Para parar, use Ctrl+C ou `docker compose down` em outro terminal. `docker compose down -v` apaga também o banco e os PDFs enviados.

Para instalar num servidor de verdade, não use este passo a passo: siga o [guia de implantação](docs/implantacao.md), que troca as senhas de desenvolvimento antes de ligar.

## Painel administrativo

Com o sistema de pé, entre em <http://localhost:8080/admin/login> com uma das contas de desenvolvimento criadas pela carga inicial:

| Perfil | E-mail | Senha local |
| --- | --- | --- |
| `administrador` | `admin@observatorio.local` | `senha-admin-local-nao-usar-em-producao` |
| `editor` | `editor@observatorio.local` | `senha-editor-local-nao-usar-em-producao` |

Esses valores são fictícios e servem só para desenvolvimento local. Para trocá-los, defina `ADMIN_EMAIL`, `ADMIN_SENHA`, `EDITOR_EMAIL`, `EDITOR_SENHA` e `JWT_SECRET` no ambiente ou num `.env` na raiz. Nunca use os valores de exemplo num ambiente compartilhado.

| Endereço | Tela |
| --- | --- |
| `/admin` | Painel de gestão (Tela 6): as medições com o status de cada uma |
| `/admin/medicoes/nova` e `/admin/medicoes/:id/editar` | Cadastro e edição de medição (Tela 7) |
| `/admin/relatorios` | Relatórios (Tela 8): envio de PDF e lista com o status |
| `/admin/usuarios` | Usuários: cadastro e manutenção das contas, só para o administrador |

Todo conteúdo tem um de dois status, `rascunho` ou `publicado`, e o portal só mostra o que está `publicado`: rascunho não aparece em listagem, contagem, destaque nem download.

| Ação | `administrador` | `editor` |
| --- | --- | --- |
| Entrar no painel e ver medições e relatórios, inclusive rascunhos | Sim | Sim |
| Cadastrar e editar indicadores e medições (sempre como rascunho) | Sim | Sim |
| Enviar um PDF de relatório (sempre como rascunho) | Sim | Sim |
| Publicar e despublicar medições e relatórios | Sim | Não: os botões não aparecem e a API responde `403` |
| Criar usuários, alterar perfil, redefinir senha, desativar e reativar | Sim | Não: o menu não aparece e a rota volta ao painel |

Algumas regras que valem para o dia a dia:

- Uma medição publicada não pode ser editada: despublique, edite e publique de novo (a API responde `409`).
- Não existe medição duplicada: o mesmo indicador no mesmo ano e semestre é recusado, e o formulário mantém o que foi digitado.
- Usuário não se apaga, só se desativa, para o sistema lembrar quem lançou cada dado. O administrador não pode desativar nem rebaixar a própria conta.
- Redefinir a senha não derruba um login já feito; para cortar o acesso na hora, desative a conta.
- Depois de 5 tentativas de login erradas em 15 minutos, o mesmo endereço fica bloqueado até a janela passar. Não há "esqueci minha senha": o administrador redefine a senha na tela Usuários.

### Relatórios em PDF

O envio aceita só PDF (tipo `application/pdf` e conteúdo começando com `%PDF`), até 10 MiB. O servidor salva o arquivo com um nome gerado por ele, e a pasta não é servida direto: o portal baixa o PDF por `GET /api/relatorios/:id/arquivo`, que só entrega relatório publicado.

Os PDFs ficam em `UPLOADS_DIR`: no Docker Compose, `/app/uploads` no volume `uploads`; fora do Docker, `backend/uploads/`, que o Git ignora. A carga inicial copia para lá os dois PDFs ilustrativos de `backend/prisma/dados/relatorios/` e os deixa publicados a cada início da API, mesmo que tenham sido despublicados.

## Testes

O CI (`.github/workflows/`) roda três workflows a cada PR: `ci.yml` (testes e cobertura do backend, lint, testes, cobertura e build do front), `docker.yml` (constrói as imagens e confere a API e o Nginx) e `compose.yml` (sobe o sistema inteiro e roda os testes de ponta a ponta).

### Backend

Os testes do backend (Jest e Supertest) usam PostgreSQL. Na raiz:

```bash
docker compose up -d --wait db
cp backend/.env.example backend/.env   # só na primeira vez
cd backend
npm ci
npm run db:setup
npm test
```

No PowerShell, copie o arquivo com `Copy-Item backend/.env.example backend/.env`.

Se a máquina já tiver um PostgreSQL na porta 5432, os testes conectam nele e falham com `P1000: Authentication failed`. Suba o banco em outra porta (`POSTGRES_PORT=5433 docker compose up -d --wait db`, ou no PowerShell `$env:POSTGRES_PORT=5433; docker compose up -d --wait db`) e use a mesma porta na `DATABASE_URL` do `backend/.env`.

### Frontend

Os testes do front (Vitest e Testing Library) não precisam de banco:

```bash
cd frontend
npm ci
npm run lint
npm test
npm run build
```

### Ponta a ponta

Os testes de `e2e/` (Playwright) abrem o sistema no navegador como uma pessoa faria, cada um no desktop (1280 px) e no celular (390 px), sem mock da API: os valores esperados são lidos de `backend/prisma/dados/`. Suba o sistema num projeto separado, para os dados de teste não caírem no banco do dia a dia (pare antes o `docker compose` normal, porque as portas são as mesmas):

```bash
docker compose -p ot-e2e up --build -d
cd e2e
npm ci
npx playwright install --with-deps chromium   # só na primeira vez
npx playwright test
cd ..
docker compose -p ot-e2e down -v
```

Só um tamanho de tela: `npm run test:desktop` ou `npm run test:celular`. Quando um teste falha, o print e o trace ficam em `e2e/test-results/`, e `npm run relatorio` abre o relatório.

Para escrever um teste novo, use os ajudantes de `e2e/ajudantes/`: `entrarComo(page, 'administrador' | 'editor')` entra pela tela de login, e `api.js` cria dados pela API. Medição e relatório de teste são sempre de **2031 em diante** (`PRIMEIRO_ANO_DE_TESTE`), um período que a carga não tem, com nomes de `nomeUnico()`, porque o desktop e o celular rodam no mesmo banco. O `acessibilidade.spec.js` roda o axe em cada tela e reprova violação `serious` ou `critical`.

## Desenvolvimento sem Docker

**API.** Com um PostgreSQL acessível pela `DATABASE_URL` do `backend/.env`:

```bash
cd backend
npm ci
npm run db:setup   # migrações e carga inicial
npm run dev        # http://localhost:3000, sem preparar o banco
```

`npm start` sobe como em produção: aplica as migrações pendentes e roda a carga inicial antes de atender.

**Front.** Copie `frontend/.env.example` para `frontend/.env` e rode:

```bash
cd frontend
npm ci
npm run dev        # http://localhost:5173
```

`VITE_API_URL` é a base da API, sem `/api` no final. Com `VITE_USE_MOCK=true` no `frontend/.env`, o front usa os dados ilustrativos sem precisar da API, o que serve para mexer em tela. O mock nunca entra sozinho: se a API falhar, a tela mostra o erro.

**Imagens avulsas.** Para construir e rodar só uma das imagens:

```bash
docker build -t ot-srs-backend ./backend
docker build --build-arg VITE_API_URL=http://localhost:3000 -t ot-srs-frontend ./frontend
docker run --rm -p 3000:3000 --env-file backend/.env ot-srs-backend
docker run --rm -p 8080:80 ot-srs-frontend
```

A imagem da API roda como usuário `node`, só com as dependências de produção, e aplica migrações e carga inicial ao iniciar; um banco da própria máquina é acessível por `host.docker.internal`. A do front é compilada com Node e servida pelo Nginx, que abre qualquer rota do React diretamente. O `VITE_API_URL` entra no build: mudou o endereço, construa de novo.

## Variáveis de ambiente

| Variável | Onde | Para que serve | Exemplo local |
| --- | --- | --- | --- |
| `DATABASE_URL` | `backend/.env` | Conexão com o PostgreSQL | `postgresql://ot:ot@localhost:5432/ot_srs` |
| `PORT` | `backend/.env` | Porta da API; padrão `3000` | `3000` |
| `UPLOADS_DIR` | `backend/.env` (no Compose, fixa em `/app/uploads`) | Pasta dos PDFs, relativa a `backend/` ou absoluta; padrão `uploads` | `./uploads` |
| `CORS_ORIGIN` | `backend/.env` ou `.env` da raiz | Origem que pode chamar a API; vazio libera todas | `http://localhost:5173` |
| `ADMIN_EMAIL` e `ADMIN_SENHA` | `backend/.env` ou `.env` da raiz | Administrador que a carga inicial garante a cada início | ver a tabela do painel |
| `EDITOR_EMAIL` e `EDITOR_SENHA` | `backend/.env` ou `.env` da raiz | Editor de desenvolvimento; vazios, a carga não cria o editor (é o que o guia de implantação usa) | ver a tabela do painel |
| `JWT_SECRET` | `backend/.env` ou `.env` da raiz | Assina os tokens de login; fora do desenvolvimento, um valor aleatório e privado | `jwt-secret-local-nao-usar-em-producao` |
| `LOGIN_MAX_TENTATIVAS` e `LOGIN_JANELA_MINUTOS` | `backend/.env` ou `.env` da raiz | Limite de tentativas de login erradas por endereço; padrão 5 em 15 minutos | `5` e `15` |
| `VITE_API_URL` | `frontend/.env` ou `.env` da raiz | Endereço público da API, sem `/api`; entra no build do front | `http://localhost:3000` |
| `VITE_USE_MOCK` | `frontend/.env` | `true` usa os dados ilustrativos do front sem a API | `false` |

No Docker Compose, o banco, o usuário e a senha do PostgreSQL vêm de `POSTGRES_DB`, `POSTGRES_USER` e `POSTGRES_PASSWORD` (padrão `ot_srs`, `ot` e `ot`), e as portas de `POSTGRES_PORT`, `BACKEND_PORT`, `FRONTEND_PORT` e `ADMINER_PORT`. Os dados ficam nos volumes `postgres_data` e `uploads`.

Variáveis já definidas no terminal, no CI ou no Docker valem mais que o `.env`. Os arquivos `.env` são locais e ignorados pelo Git: versione só os `.env.example`, sem credencial real. Variáveis `VITE_*` ficam visíveis no navegador, então nunca coloque senha nelas.

## Estrutura

```
ot-srs-platform/
├── backend/             API em Node.js, Express 5 e Prisma 6 (CommonJS)
│   ├── prisma/          schema, migrações, carga inicial e dados/ ilustrativos
│   ├── src/             app.js, server.js, routes/, services/, middlewares/
│   └── tests/           Jest e Supertest
├── frontend/            React 19, Vite e React Router (ES modules)
│   └── src/             components/, pages/, services/, mocks/, theme/, __tests__/
├── e2e/                 Playwright: ajudantes/ e testes/
├── docs/                guia de implantação, contrato da API, decisões, testes e evidências
├── docker-compose.yml   banco, API, front (Nginx) e Adminer
└── .github/workflows/   CI, Docker e Docker Compose
```

## Como contribuir

Leia o [fluxo de trabalho](docs/fluxo-de-trabalho.md) antes de abrir a primeira branch: tarefa sai da `develop`, volta por PR com uma aprovação e CI verde, e só a versão validada vai para a `main`. Quem programa com IA encontra as regras do projeto em [AGENTS.md](AGENTS.md).

## Equipe

Grupo 8 de C317 (Inatel): [Christian](https://github.com/Christiansalles), [Giovana](https://github.com/jovsxf), [Karolina](https://github.com/Karolina-Oliveira), [Maria Clara](https://github.com/mariaclaraig) e [Samuel](https://github.com/SamuRalise).
