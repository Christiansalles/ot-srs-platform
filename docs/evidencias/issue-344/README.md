# CT-39 · Dashboard no Galaxy A26 5G

Foto enviada por Samuel durante o exploratório da #320, em um Galaxy A26 5G com Samsung Browser 31.0.0.81. A Home carregou pela rede local. Ao abrir Dashboard pelo menu e arrastar na horizontal, a página mostrou espaço vazio à direita e cortou o conteúdo à esquerda.

O frontend estava na `develop` em `1d2247b`, com a API real pela rede local. A foto é de um aparelho real. A largura em pixels CSS do aparelho ainda não foi medida.

Achado registrado na #344 para triagem na #323. O [plano de testes](../../testes/plano-de-testes.md#exploratório) registra os resultados informados por Samuel, incluindo o PDF, os filtros, a coluna Indicador fixa e visível durante a rolagem e o cadastro de uma medição de 2031. A execução no segundo aparelho, com Giovana, continua pendente na #320.

## Investigação e validação automática da correção (07/12/2026)

Na develop em `2aa12f7`, as tabelas acessíveis da série histórica e do comparativo anual recebiam `sr-only` diretamente. A largura mínima das células mantinha essas tabelas maiores que o recorte de 1 px e ampliava a área rolável do documento. A correção aplica a classe a um contêiner de bloco ao redor de cada tabela; caption, cabeçalhos e valores continuam disponíveis para leitores de tela.

| Largura emulada | Documento antes | Documento depois |
|---|---|---|
| 320 px | 541 px | 320 px |
| 360 px | 541 px | 360 px |
| 390 px | 541 px | 390 px |
| 412 px | 541 px | 412 px |
| 1280 px | 1280 px | 1280 px |

A reprodução inicial usou os mocks existentes. O resultado corrigido foi confirmado também com PostgreSQL 18, backend, frontend e Adminer em Docker Compose isolado, com a API real. Navegador: Microsoft Edge (Chromium).

O novo `e2e/testes/dashboard-celular.spec.js` entra no Dashboard pelo menu, espera as duas tabelas acessíveis carregarem e verifica a largura do documento, a tentativa de deslocamento horizontal e a posição do título e do filtro. Falhou nas quatro larguras de celular antes da correção e passou nas cinco larguras após ela. Os cinco casos do projeto que não corresponde ao tamanho da tela são pulados. O axe do Dashboard passou em desktop e celular, sem violações `serious` ou `critical`. Os 405 testes do frontend e o lint passaram, assim como o build de produção pelo Compose.

Para repetir, com o sistema ativo nas portas padrão, execute em `e2e/`: `npx playwright test testes/dashboard-celular.spec.js --workers 1`. O CI usa Chromium; a execução local usou o Edge instalado com uma configuração temporária, sem alterar `playwright.config.js`.

O reteste no Galaxy A26 5G com Samsung Browser ainda precisa ser feito. A emulação não substitui a conferência no aparelho que originou a foto.
