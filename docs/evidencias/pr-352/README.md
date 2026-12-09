# Evidências do PR #352: indicadores do seletor da série histórica

Issue #351, Milestone 8. Capturas com `npm run dev` e `VITE_USE_MOCK=true`, no Chrome, em 390 e 1280 px, só do cartão da série histórica do Dashboard. O "antes" usa os componentes da `develop` em `7ccf5ae`; o "depois", a branch deste PR.

O menu nativo do `<select>` não aparece em print. Para mostrar todas as opções, o script de captura define `size` igual ao número de opções, e o navegador desenha a lista inteira dentro do cartão. Essa mudança vale só para o print e não está no código.

| Arquivo | O que mostra |
|---|---|
| `serie-lista-antes-390.png` | Antes: quatro opções com nomes curtos (Leitos, Visitantes, Empresas, Empregos) |
| `serie-lista-antes-1280.png` | O mesmo no desktop |
| `serie-lista-depois-390.png` | Depois: as sete opções com os nomes dos cards, na mesma ordem |
| `serie-lista-depois-1280.png` | O mesmo no desktop |
| `serie-taxa-ocupacao-390.png` | Taxa de ocupação selecionada: uma medição, `68%` em 2025/2 |
| `serie-taxa-ocupacao-1280.png` | O mesmo no desktop |

Nenhuma das larguras rolou na horizontal nem teve erro no console.
