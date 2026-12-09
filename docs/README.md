# Documentação

Comece pelo [escopo](projeto/escopo.md) e pelas [decisões](projeto/decisoes.md). Para instalar num servidor, siga o [guia de implantação](implantacao.md). Para programar, use o [contrato da API](contrato-api.md) e o [fluxo de trabalho](fluxo-de-trabalho.md).

## Para instalar e manter

| Arquivo | O que tem |
|---|---|
| [implantacao.md](implantacao.md) | Subir num servidor, trocar as senhas de desenvolvimento, primeiro administrador, dados ilustrativos e como trocá-los pelos oficiais, backup, restauração e atualização. |

## Para programar

| Arquivo | O que tem |
|---|---|
| [contrato-api.md](contrato-api.md) | Rotas da API, formato das respostas, códigos de erro e regras de consulta. O front programa contra isso. |
| [fluxo-de-trabalho.md](fluxo-de-trabalho.md) | Branches, commits, pull requests, revisão, uso de IA e a regra de "pronto". |

## O projeto

| Arquivo | O que tem |
|---|---|
| [projeto/escopo.md](projeto/escopo.md) | Resumo da Proposta da SMCELT: funcionalidades essenciais e da fase 2, público-alvo. É a referência de requisitos. |
| [projeto/decisoes.md](projeto/decisoes.md) | Decisões já tomadas: dados ilustrativos, status e perfis, login, o que fica fora do escopo. |
| [projeto/identidade-visual.md](projeto/identidade-visual.md) | Gradiente, paleta dos gráficos, logotipos e onde estão no código. |

## Referências de desenho

| Arquivo | O que tem |
|---|---|
| [referencias/stitch/](referencias/stitch/README.md) | Mockups em HTML das Telas 1 a 8 e o sistema de design do Stitch. |
| [referencias/](referencias/README.md) | DER e diagrama de casos de uso do Milestone III. |

## Acompanhamento

| Arquivo | O que tem |
|---|---|
| [planejamento/](planejamento/README.md) | Visões gerais dos milestones IV a VIII e o backlog do VII e do VIII. |
| [testes/plano-de-testes.md](testes/plano-de-testes.md) | Plano de testes: níveis, rodízio, casos `CT-xx`, critério de pronto, bugs e cobertura. |
| [testes/integracao-m7.md](testes/integracao-m7.md) | Conferência da integração do M7: E2E no CI e roteiros manuais com a API real. |
| [testes/integracao-m8.md](testes/integracao-m8.md) | Conferência da integração do M8, antes da `v1.0.0`: E2E no CI, roteiros manuais e a página do Cadastur. |
| [testes/validacao-portal.md](testes/validacao-portal.md) | Validação dos testes de ponta a ponta do portal público com a API real. |
| [testes/cobertura/](testes/cobertura/m7/README.md) | Extrato da cobertura de testes do backend e do frontend no M7. |
| [evidencias/](evidencias/README.md) | Prints e conferências de cada PR, com índice por milestone. |
| [milestones/](milestones/) | Relatórios entregues em cada milestone (PDF). |

## Relatórios dos Milestones

| Milestone | Arquivo |
|---|---|
| I: Planejamento | [M1-relatorio-planejamento.pdf](milestones/M1-relatorio-planejamento.pdf) |
| II: Análise (versão refeita após o feedback) | [M2-relatorio-analise-pos-feedback.pdf](milestones/M2-relatorio-analise-pos-feedback.pdf) |
| III: Desenho (casos de uso, DER e telas) | [M3-relatorio-desenho.pdf](milestones/M3-relatorio-desenho.pdf) |

Os relatórios dos milestones seguintes entram em `milestones/` com o mesmo padrão de nome.
