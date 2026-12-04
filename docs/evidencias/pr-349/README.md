# Evidências do PR #349: variação de 0% no card de indicador

Capturas no Chrome headless (playwright-core), com a API real do `docker compose up --build`. Antes das capturas, os leitos de 2026/1 foram cadastrados e publicados pelo painel com 350, o mesmo valor de 2025/2 que vem da carga, para a API devolver `variacao_percentual: 0`. O antes usa o front da `develop` em `55ef282` (`npm run dev` sem mock); o depois, o front da branch, servido pelo Compose. Recorte do card de leitos em 375 px e da grade de cards em 1280 px, no `/dashboard`.

| Arquivo | O que mostra |
|---|---|
| `antes-375.png` | Card de leitos com "↑ 0%" na cor de alta |
| `antes-1280.png` | Grade de cards: leitos com "↑ 0%" igual aos que cresceram |
| `depois-375.png` | Card de leitos com "0%" sem seta, na cor de texto secundário |
| `depois-1280.png` | Grade de cards: só os que cresceram têm seta e cor de alta |

A Home usa o mesmo `CardIndicador`, então muda do mesmo jeito. Em 375 px o `/dashboard` ainda rola na horizontal; é a #344, fora deste PR.
