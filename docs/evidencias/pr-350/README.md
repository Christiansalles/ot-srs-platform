# PR #350: rolagem horizontal do Dashboard

Issue #344, entrega E18, Milestone 8. Capturas em 07/12/2026 no Microsoft Edge (Chromium), em 390 e 1280 px, com altura de janela de 844 px e página inteira.

| Arquivo | O que mostra |
|---|---|
| `dashboard-antes-390.png` | Reprodução anterior com os mocks existentes; documento de 541 px em uma tela de 390 px |
| `dashboard-antes-1280.png` | Referência do desktop antes da correção |
| `dashboard-api-real-depois-390.png` | Correção com API real em Docker Compose; documento de 390 px |
| `dashboard-api-real-depois-1280.png` | Desktop com API real após a correção; documento de 1280 px |

A reprodução inicial usou o frontend da develop em `2aa12f7`. As capturas finais usam a correção deste PR, com PostgreSQL 18, backend, frontend Nginx e Adminer no projeto Docker isolado `ot-e2e-344`, com frontend em 8344 e API em 3344. Os gráficos e valores vêm da carga de desenvolvimento.

O recorte das tabelas acessíveis passou para um contêiner ao redor de cada tabela, preservando captions, cabeçalhos e valores para leitores de tela. O teste de regressão falhou nas quatro larguras de celular antes da correção e passou em 320, 360, 390, 412 e 1280 px após ela. Com a API real, passaram cinco cenários de largura e dois testes axe do Dashboard; cinco execuções foram puladas por tamanho de tela. Também passaram os 405 testes do frontend, o lint e o build de produção.

O reteste no Galaxy A26 5G com Samsung Browser permanece pendente. Estas capturas são de emulação no computador e não substituem essa conferência no aparelho.
