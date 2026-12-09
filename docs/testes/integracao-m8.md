# Integração do Milestone 8 (#334)

Conferência de 09/12/2026, antes da versão `v1.0.0` (#335). O código da aplicação é o da `develop` em `db500c8` (merge do #352). Os dois PRs abertos na mesma pilha (#353 e #354) só mudam documentação e o mock do front, que não entra no build com a API real.

## PRs e issues do M8

Na `develop`, desde o fechamento do M7: a cobertura do M7 (#316), as visões gerais do M7 e do M8 (#341), o guia de implantação (#343), o registro do CT-39 (#345), a página do Cadastur e da FNRH (#346) e as correções dos três bugs achados no M8: a variação de 0% (#348, no #349), a rolagem horizontal do Dashboard no celular (#344, no #350) e a série histórica do Dashboard (#351, no #352).

Abertos na pilha da versão final:

| PR | O que faz |
|---|---|
| #353 | Retira a busca e o Visualizar do contrato e do mock, e registra o escopo final em `decisoes.md` |
| #354 | README final e índice da documentação (#333) |
| #355 | Este registro |

Ficaram de fora, por decisão do grupo: a busca e o Visualizar em relatórios (#322, #327, #329), o manual do painel (#324, #331) e o guia separado dos dados da carga (#326). A página do Cadastur entrou sem o teste de ponta a ponta próprio (#330); ela foi conferida à mão abaixo.

## E2E no CI

Execução do workflow Docker Compose no `db500c8`: [run 48326394321](https://github.com/Christiansalles/ot-srs-platform/actions/runs/48326394321), com sucesso. O job `compose` rodou `npx playwright test` nos projetos `desktop` e `celular`:

- **119 passaram, 0 falharam, 19 pulados.**
- **Nenhum `test.fixme`** em `e2e/testes/`.

São cinco casos a mais que no M7 (114): o teste do Dashboard no celular que veio com a correção da #344 roda em cinco larguras (320, 360, 390, 412 e 1280 px). Pelo mesmo motivo, os pulados passaram de 14 para 19:

| Projeto | Casos pulados | Por quê |
|---|---|---|
| desktop | CT-36 (menu do painel no celular), tabela de Indicadores no celular, painel em 375 px (CT-24) | Conferem a interface de celular, que só existe abaixo de 900 px |
| desktop | CT-39 (#344) em 320, 360, 390 e 412 px | Larguras de celular rodam no projeto `celular` |
| celular | CT-39 (#344) em 1280 px | A largura de desktop roda no projeto `desktop` |
| celular | CT-17, CT-18 (administrador e editor), CT-20, CT-21, CT-22 | Rodam no desktop; no celular, o CT-24 cobre login, cadastro e upload |
| celular | CT-26, CT-27, CT-28, CT-29, CT-31 | Publicação e perfis rodam no desktop; o painel no celular é o CT-24 |

Os jobs CI (backend e frontend) e Docker do mesmo commit também passaram.

**Falha intermitente.** No CI do #353, o CT-03 no projeto `celular` falhou uma vez: o texto de uma célula passou da borda direita da área da tabela. O mesmo código passou na `develop` e no #354, e o #353 não muda tela nem CSS. O job foi executado de novo.

## Roteiros manuais com a API real

Sistema de pé com `docker compose -p ot-integracao-m8 up --build -d`, no banco próprio desse projeto, a partir da pilha (`4ba8ee1`, mesmo código de aplicação do `db500c8`). Navegador Chromium em 1024 x 768, com o administrador de desenvolvimento do `docker-compose.yml`. Os dados criados são de 2031, como pede o [plano de testes](plano-de-testes.md#ambiente-e-dados). No fim, `docker compose -p ot-integracao-m8 down -v`.

### Medição

| Passo | Resultado |
|---|---|
| Cadastrar medição de Número de leitos em 2031/1, valor 350 | "Medição cadastrada como rascunho." |
| Cadastrar de novo o mesmo indicador em 2031/1 | "Já existe uma medição deste indicador em 2031/1", com ano e valor preservados no formulário |
| Publicar a medição no painel | Diálogo de confirmação e "Número de leitos, 2031/1: publicada no portal." |
| Abrir `/dashboard?ano=2031` | Card e gráfico com 2031/1 e 350 leitos; variação de 0% sem seta, porque 2025/2 também tem 350 na carga (correção da #348) |
| Despublicar e abrir o dashboard de novo | "voltou para rascunho"; o dashboard de 2031 mostra "Sem indicadores disponíveis no momento." e `GET /api/periodos` não traz mais 2031 |

### Relatório em PDF

| Passo | Resultado |
|---|---|
| Enviar um PDF em Relatórios (edição `OT-TESTE-2031`) | "Relatório enviado como rascunho. Ele ainda não aparece no portal público."; `GET /api/relatorios` continua só com os dois ilustrativos |
| Publicar o relatório e abrir `/relatorios` | O relatório aparece com o botão "Baixar PDF" |
| Baixar o PDF | `200`, `application/pdf`, conteúdo começando com `%PDF` |
| Despublicar o relatório | Some de `GET /api/relatorios`, e o download dá `404` com `"Relatório não encontrado"` |

### Editor

| Passo | Resultado |
|---|---|
| Como administrador, criar um editor na tela Usuários | "Usuário ... criado com sucesso.", na lista como Editor e Ativo |
| Sair e entrar com o editor novo | Entra no painel; o menu não tem Usuários e não há botão de publicar ou despublicar |
| Abrir `/admin/usuarios` como editor | Volta para `/admin` |
| Publicar um relatório pela API com o token do editor | `403` |
| Voltar como administrador e desativar o editor | Diálogo de confirmação e "desativado com sucesso"; o botão vira "Reativar". O botão de desativar a própria conta do administrador fica desabilitado |
| Tentar entrar com o editor desativado | "E-mail ou senha inválidos", e continua na tela de login |

### Página do Cadastur e da FNRH

Sem teste de ponta a ponta próprio, conferida à mão em `/cadastur-e-fnrh` (o rodapé do portal tem o link para ela): abre com os títulos "Cadastur" e "FNRH Digital", 19 links externos, todos para domínios oficiais (`gov.br`, `cadastur.turismo.gov.br`, `serpro.gov.br` e `fnrh.turismo.serpro.gov.br`), e sem rolagem horizontal.

Nenhum dos roteiros encontrou bug novo.

## O que fica fora desta issue

- O exploratório num celular de verdade (CT-39, #320) teve um aparelho registrado no [plano de testes](plano-de-testes.md) (Galaxy A26, Samsung Browser), que achou a #344, já corrigida. O segundo aparelho ficou sem registro.
- O teste em máquina limpa seguindo só o README é a #271, a partir da tag `v1.0.0`.
