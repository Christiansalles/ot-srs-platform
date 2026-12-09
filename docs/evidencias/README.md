# Evidências dos PRs

Prints e conferências que acompanham os pull requests. Cada pasta tem um README.md que diz como as capturas foram feitas (mock ou API real, larguras, navegador) e o que foi validado.

## Como acrescentar

1. Crie `docs/evidencias/pr-<N>/` na branch do PR, com os PNGs e um README.md curto.
2. Tire pelo menos celular (375 ou 390 px) e desktop (1280 px); inclua estados de carregando, vazio e erro, ou antes e depois quando for correção.
3. No corpo do PR, use a URL raw fixada no SHA do commit dos prints (o [modelo de PR](../../.github/pull_request_template.md) traz o exemplo).
4. Acrescente uma linha na tabela abaixo, no milestone certo.

As pastas antigas `issue-<N>` foram nomeadas pela issue; as novas usam sempre o número do PR.

## Milestone 4

| Pasta | PR | Issue | Entrega | O que mostra |
|---|---|---|---|---|
| [pr-48](pr-48/README.md) | #48 | #40 | E4 | Home e Indicadores no desktop e no celular, mapeamento das telas do Stitch e origem dos logos |
| [pr-65](pr-65/README.md) | #65 | #12 | E3 | Front consumindo a API real pelo Docker Compose e a resposta de `/api/indicadores/destaques` |

## Milestone 5

| Pasta | PR | Issue | Entrega | O que mostra |
|---|---|---|---|---|
| [pr-118](pr-118/README.md) | #118 | #109 | E9 | Filtros nos serviços e mocks com a carga de 6 setores |
| [pr-119](pr-119/README.md) | #119 | #110 | E9 | `FiltrosPainel` com filtros na URL, teclado, celular e comparação com o Stitch |
| [pr-130](pr-130/README.md) | #130 | #94 | E7 | Rótulos do comparativo anual antes e depois da correção em 320, 360 e 1280 px |
| [issue-111](issue-111/README.md) | #133 | #111 | E9 | Página de Indicadores com filtros, coluna Setor e estado sem dados |
| [issue-112](issue-112/README.md) | #134 | #112 | E9 | Home com os 4 destaques do mockup |
| [issue-113](issue-113/README.md) | #140 | #113 | E10 | Link "Acesso Administrativo" no cabeçalho e tela de login |
| [issue-76](issue-76/README.md) | #143 | #76 | E8 | Integração completa com a API real: filtros, cards, gráficos e login |

## Milestone 6

| Pasta | PR | Issue | Entrega | O que mostra |
|---|---|---|---|---|
| [pr-196](pr-196/README.md) | #196 | #190 | E18 | Responsividade das páginas públicas em 375, 768 e 1280 px |
| [pr-197](pr-197/README.md) | #197 | #176 | E18 | Ajuste final da identidade visual, antes e depois |
| [pr-199](pr-199/README.md) | #199 | #186 | E15 | Serviços e mocks de relatórios (testes, sem tela) |
| [pr-203](pr-203/README.md) | #203 | #187 | E15 | Página pública de relatórios e estados de carregando, vazio e erro |
| [pr-207](pr-207/README.md) | #207 | #188 | E15 | Filtros de ano e categoria na página de relatórios, na URL, em 375, 768 e 1280 px |
| [pr-218](pr-218/README.md) | #218 | #176 | E18 | Capa da Home com foto da cidade, novo login e logos verticais do rodapé, antes e depois |
| [pr-220](pr-220/README.md) | #220 | #180 | E11 | Painel de gestão com contadores, filtros e selos de status, com a API real, em 375 e 1280 px |
| [pr-221](pr-221/README.md) | #221 | #181 | E12 | Cadastro e edição de medições: indicador novo, `409` de duplicada, rascunho e publicada só leitura, com a API real, em 375 e 1280 px |
| [pr-222](pr-222/README.md) | #222 | #182 | E14 | Upload de relatórios no painel: validação de PDF e tamanho, `400` da API, envio como rascunho e lista, com a API real, em 375 e 1280 px |
| [pr-223](pr-223/README.md) | #223 | | E18 | Telas 6, 7 e 8 com o cabeçalho e o CSS comuns do painel, incluindo estados de erro, em 375 e 1280 px |
| [pr-225](pr-225/README.md) | #225 | #189 | E16 | Download dos PDFs públicos, pedido em andamento e erro no card, em 375 e 1280 px |
| [pr-226](pr-226/README.md) | #226 | #174 | E13 | Publicar e despublicar medições na Tela 6: antes e depois, diálogo de confirmação, sucesso e perfil editor, com mock, em 375 e 1280 px |
| [pr-227](pr-227/README.md) | #227 | #175 | E13 | Publicar e despublicar relatórios na Tela 8: antes e depois, confirmação, sucesso e perfil editor, mais o foco e a mensagem da Tela 6, com mock, em 375 e 1280 px |
| [pr-228](pr-228/README.md) | #228 | #155 | Integração | Roteiro da #155 com a API real: medição, `409`, publicar e despublicar até o dashboard, upload, publicação e download de PDF, e o perfil editor com `403`, em 375 e 1280 px |

## Milestone 7

| Pasta | PR | Issue | Entrega | O que mostra |
|---|---|---|---|---|
| [pr-281](pr-281/README.md) | #281 | #258 | E18 | Auditoria de acessibilidade: achados marcados em vermelho (contraste, Tab, "Pular para o conteúdo", gráficos, título da aba) e o que passou em verde, com mock, em 390 e 1280 px |
| [pr-301](pr-301/README.md) | #301 (substitui #292) | #263 | E11 | Gestão de usuários, edição e mensagens com foco; estados da lista e comparação com o painel em celular e desktop |
| [pr-306](pr-306/README.md) | #306 | #283 | E18 | "Pular para o conteúdo" como primeira parada do Tab no portal e o foco já no conteúdo depois dele, com a API real, em 390 e 1280 px |
| [pr-290](pr-290/README.md) | #290 | #266 | E18 | Página 404 para endereços inválidos no portal e em `/admin`, em 375 e 1280 px |
| [pr-291](pr-291/README.md) | #291 | #267 | E18 | Menu do celular aberto e fechado, comparação com a develop e cabeçalho em 768 e 1280 px |
| [pr-293](pr-293/README.md) | #293 | #285 | E18 | Contraste do departamento no Login antes e depois em 390 e 1280 px |
| [pr-294](pr-294/README.md) | #294 | #268 | E18 | Tabela de Indicadores com a primeira coluna fixa durante a rolagem em 375 e 390 px |
| [pr-297](pr-297/README.md) | #297 | #284 | E18 | Contraste dos títulos da tabela de Indicadores antes e depois em 390 e 1280 px |
| [pr-299](pr-299/README.md) | #299 | #270 | E19 | Resultado do E2E do painel e captura da falha de logout do CT-18 (#298) |
| [pr-302](pr-302/README.md) | #302 | #269 | E18 | Login, gaveta, formulários e tabelas do painel em 375 px, com conferência em 320, 768 e 1280 px |
| [pr-304](pr-304/README.md) | #304 | #255 | Dívida | Data de atualização e autoria na Tela 6 e data no dashboard, com API real e estados de carregamento, vazio e erro em 375 e 1280 px |
| [pr-305](pr-305/README.md) | #305 | #298 | E10 | Sair do painel volta à página inicial do portal, com o editor no celular e o administrador no desktop, com a API real, em 390 e 1280 px |
| [pr-310](pr-310/README.md) | #310 | #307 | E9 | Indicadores e Dashboard antes e depois da correção para ano sem dados, com a API real, em 390 e 1280 px |
| [pr-311](pr-311/README.md) | #311 | #261 | E18 | Contraste do Login e da variação dos cards antes e depois, e o "Pular para o conteúdo" do painel, com a API real, em 390 e 1280 px |
| [pr-313](pr-313/README.md) | #313 | #312 | E18 | Dashboard carregando antes e depois: o rodapé deixa de aparecer no meio da tela, em 390 e 1280 px |

## Milestone 8

| Pasta | PR | Issue | Entrega | O que mostra |
|---|---|---|---|---|
| [pr-346](pr-346/README.md) | #346 | #328 | Fase 2 | Página do Cadastur e da FNRH Digital, com a fonte oficial de cada trecho, o bloco na Home e o link no rodapé, em 390 e 1280 px |
| [pr-349](pr-349/README.md) | #349 | #348 | Manutenção | Card de indicador com variação de 0%: antes com seta e cor de alta, depois neutro, em 375 e 1280 px |
| [pr-350](pr-350/README.md) | #350 | #344 | E18 | Rolagem horizontal do Dashboard antes e depois, com mock na reprodução e API real na correção, em 390 e 1280 px |
| [pr-352](pr-352/README.md) | #352 | #351 | E5 | Seletor da série histórica do Dashboard antes e depois: de quatro nomes curtos para os sete indicadores dos cards, e a Taxa de ocupação selecionada, em 390 e 1280 px |
