---
title: Registro de Alterações (Changelog)
tags: [starker-games, changelog, historico, handoff]
updated: 2026-12-21
---

# Registro de Alterações — STARKER GAMES

Voltar ao [[00 - Painel STARKER GAMES]] | Ver [[04 - Plano de Etapas e Checklist]].

> **Instrução para todas as IAs:** Toda alteração concluída deve ganhar uma nova entrada com data, resumo, arquivos tocados, testes executados e próximo passo.

---

## [2026-12-21] Sessão 23 — Regras em Todos os Jogos, Modal Padrão e Correção de Cliques

### O que foi feito
- **Ver regras em todos os 39 jogos:**
  - `src/data/gameRules.ts` (novo): `GameRuleSection`, `GameRules`, `GAME_RULES` e `getGameRules(id)` com objetivo, jogadores, duração, seções e dicas do clube para os 39 títulos, incluindo os ainda não funcionais. Textos reescritos do zero (regras públicas; sem copiar textos proprietários).
  - `src/components/games/GameRulesModal.tsx` (novo): modal de regras com objetivo, jogadores, duração, seções (lista/texto) e dicas do clube.
  - Acesso às regras pelo botão "Ver regras" no modal de preparação, pelo ícone de livro no cabeçalho da partida (`GamePlayPage`), pela ação "Ver regras do jogo" no menu e pelo botão "Ver regras" no painel de jogos em desenvolvimento.
- **Modal de preparação padronizado (`GameActionModal.tsx`):**
  - Todos os jogos abrem o mesmo padrão: modo (Contra IA / Local / Sala Online), quantidade de jogadores, nível de IA filtrado por jogo e regras extras (grade, relógio, meta de pontos, saldo inicial etc.).
  - Jogos indisponíveis exibem os controles desabilitados + aviso de roadmap; jogos solo usam os rótulos "Solo" e "Partida solo".
  - Catálogo (`GamesCatalogPage`) e coleções (`GameCollectionPage`) localizam o jogo por slug/id para abrir o modal em todos os itens.
- **Jogos de cartas:**
  - `unoEngine.ts` (`chooseAiUnoAction(state, difficulty)`), `trucoEngine.ts` (`aiWantsToCallTruco`, `aiAcceptsTruco`, `chooseAiTrucoCard` com dificuldade) e `pairsEngine.ts` (`chooseAiPairsDraw`, `chooseAiPairsDiscard` com dificuldade).
  - `CardGameTable.tsx`, `UnoTable.tsx`, `TrucoTable.tsx` e `PairsTable.tsx`: níveis Fácil/Médio/Avançado, modo Local (dois jogadores no mesmo aparelho), rótulos dinâmicos e reset de partida ao trocar configuração.
- **Correção dos bugs de clique:** removidas transformações `active:scale-*`/hover em elementos clicáveis de `Button.tsx`, `Card.tsx`, `GameTile.tsx`, `CardFaces.tsx`, `ConnectFourBoard.tsx`, `DominoBoard.tsx`, `CheckersBoard.tsx` e `HomePage.tsx`; feedback por brilho, anel, borda e sombra; `touch-action: manipulation` em `src/styles/index.css`.
- **Catálogo com nomes neutros (`demoData.ts`):** 39 itens com `slug`, `playerOptions`, `aiLevels`/`setupOptions`; "Reversi", "Ligar 4", "Clássicos 32 Bits", "Clássicos 3D", "Clássicos 64 Bits", "Clássicos 16 Bits", "Clássicos Arcade", "Mercado Imobiliário", "Jornada da Vida" e "Mistério Starker"; artes, textos e código próprios.

### Arquivos criados
- `src/data/gameRules.ts`
- `src/components/games/GameRulesModal.tsx`

### Arquivos alterados
- `src/components/games/GameActionModal.tsx`
- `src/pages/GamePlayPage.tsx`
- `src/pages/GamesCatalogPage.tsx`
- `src/pages/GameCollectionPage.tsx`
- `src/pages/HomePage.tsx`
- `src/services/demoData.ts`
- `src/components/games/GameTile.tsx`
- `src/components/games/ConnectFourBoard.tsx`
- `src/components/games/DominoBoard.tsx`
- `src/components/games/CheckersBoard.tsx`
- `src/components/games/cards/CardGameTable.tsx`
- `src/components/games/cards/CardFaces.tsx`
- `src/components/games/cards/UnoTable.tsx`
- `src/components/games/cards/TrucoTable.tsx`
- `src/components/games/cards/PairsTable.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Card.tsx`
- `src/games/unoEngine.ts`
- `src/games/trucoEngine.ts`
- `src/games/pairsEngine.ts`
- `src/styles/index.css`
- `tests/games/cards.test.ts`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — **49 testes passando**, 0 falhas (3 novos testes de níveis de IA para UNO, Truco e Pares).
- `npm run build` — build de produção concluído com sucesso.
- Verificação CDP em Chrome headless — **33/33** checagens: modal padrão e regras nos 39 jogos, controles desabilitados/aviso de roadmap em "Clássicos 32 Bits", rótulos Solo/Partida solo, saldo inicial de Mercado Imobiliário, clique real coloca peça no Ligar 4, regras pelo cabeçalho, UNO/Truco/Pares em IA e Local com cliques reais, jogo em desenvolvimento com regras, sem overflow em 360×800, 390×844 e 1280×800.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Seguir para os próximos jogos do roadmap (ex.: Batalha Naval, Sudoku, 2048, Forca) reutilizando o motor de regras e o modal padrão já prontos; validar no Android pela rede local.

---

## [2026-12-21] Sessão 22 — Ligar 4 e Reversi Jogáveis

### O que foi feito
- **Ligar 4 (Quatro em Linha):**
  - `src/games/connectFourEngine.ts` (novo): tabuleiro 7×6, queda de peças por coluna, detecção de vitória em linha de quatro (horizontal, vertical e diagonais), empate por tabuleiro cheio e histórico de lances.
  - IA própria com três níveis: Fácil (aleatória), Médio (ganha se puder, bloqueia ameaça imediata e valoriza colunas centrais) e Avançado (busca minimax com poda alfa-beta, profundidade 4 e avaliação de janelas de quatro).
  - `src/components/games/ConnectFourBoard.tsx` (novo): tabuleiro azul com moldura dourada, indicadores de coluna, destaque da última peça e da linha vencedora; áreas de toque na coluna inteira.
- **Reversi (não usar o nome Othello, que é marca registrada):**
  - `src/games/reversiEngine.ts` (novo): tabuleiro 8×8 com quatro peças cruzadas no centro, regra de cerco/virada em oito direções, passes automáticos e encerramento por tabuleiro cheio ou ausência de jogadas.
  - IA própria com três níveis: Fácil (aleatória), Médio (pesos posicionais + peças viradas) e Avançado (pesos de cantos/bordas, mobilidade e resposta do oponente).
  - `src/components/games/ReversiBoard.tsx` (novo): tabuleiro verde-feltro com peças escuras/claras, pontos dourados nas jogadas legais, destaque da última jogada e placar compacto.
- **Integração:**
  - `src/pages/GamePlayPage.tsx`: estados, efeitos de IA, cronômetro, histórico, salvar/retomar offline, resultado, faixas de placar e renderização dos dois novos tabuleiros.
  - `src/services/demoData.ts`: **Ligar 4** e **Reversi** adicionados ao catálogo como **Disponível** com modos Contra IA / Local / Online e níveis de IA; Reversi incluído em Tabuleiro Clássico e Ligar 4 promovido em Puzzle & Arcade.
  - `src/components/games/GameArtThumb.tsx` e `GameCoverArt.tsx`: artes vetoriais próprias para os dois jogos.
- **Regras consultadas apenas como referência** (Wikipedia, regras públicas); textos, artes e código escritos do zero no projeto.

### Arquivos criados
- `src/games/connectFourEngine.ts`
- `src/games/reversiEngine.ts`
- `src/components/games/ConnectFourBoard.tsx`
- `src/components/games/ReversiBoard.tsx`
- `tests/games/connectFour.test.ts`
- `tests/games/reversi.test.ts`

### Arquivos alterados
- `src/pages/GamePlayPage.tsx`
- `src/services/demoData.ts`
- `src/components/games/GameArtThumb.tsx`
- `src/components/games/GameCoverArt.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 46 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso (apenas o aviso de tamanho do pacote principal).
- Validação visual em Chrome headless: 360×800, 390×844 e 1280×800; jogadas reais de jogador e resposta da IA testadas nos dois jogos, sem erros de console.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar no Android pela rede local (Ligar 4 e Reversi) e, se aprovado, seguir para os próximos clássicos de regras públicas (ex.: Batalha Naval, Mancala, Go ou Paciência).

---

## [2026-12-21] Sessão 21 — Ermeson e Codex — Notificações

- Removidos o link lateral e seu contador em src/layouts/AppLayout.tsx. Preservados o sino superior, o indicador de não lidas e a rota /notificacoes.
- Atualizados 00 - Painel STARKER GAMES.md e 05 - Registro de Alteracoes (Changelog).md em docs/obsidian/.
- Chrome em 390 e 1400 px confirmou menu sem link duplicado e navegação pelo sino. npm test passou nos 29 testes e npm run build concluiu com aviso de tamanho do pacote.
- Próximo passo — conferir a navegação no aparelho Android.

---

## [2026-12-21] Sessão 20 — Ermeson e Codex — Ambiente local

- Clone da master em 507cb25, npm install e servidor Vite iniciado com --host. Configurada a variável STARKER_OBSIDIAN_DIR para a subpasta dedicada e o espelhamento via npm run sync:obsidian.
- Editadas em docs/obsidian/ apenas as notas 00 - Painel STARKER GAMES.md e 05 - Registro de Alteracoes (Changelog).md. Sem alterações no jogo.
- npm test passou nos 29 testes. npm run build passou com aviso sobre o pacote principal acima de 500 kB.
- Próximo passo — testar pelo celular na mesma rede Wi-Fi.

---

## [2026-12-20] Sessão 19 — Ludo & Gamão Removidos e Jogos de Cartas Habilitados

### O que foi feito
- **Ludo e Gamão removidos do projeto** a pedido do usuário (não faziam sentido no momento):
  - Apagados os motores (`ludoEngine.ts`, `gammonEngine.ts`), tabuleiros (`LudoBoard.tsx`, `GammonBoard.tsx`) e testes.
  - Removida toda a integração do `GamePlayPage` e as entradas do catálogo e da coleção.
- **Cartas & Baralho habilitado com 4 jogos jogáveis:**
  - **UNO Starker** (`unoEngine.ts`): você contra a IA, combine cor ou número, coringas com escolha de cor, efeitos Pular, Inverter, +2 e +4.
  - **Truco do Clube** (`trucoEngine.ts`): Truco Paulista simplificado, 3 cartas na mão, melhor de 3 rodadas, pedidos de Truco (1 → 3 → 6 → 9 → 12) e partida até 12 pontos.
  - **21 Blackjack** (`blackjackEngine.ts`): comprar/parar contra a banca, As valendo 1 ou 11, e estratégia da banca alterada pelo nível escolhido.
  - **Pares de 3** (`pairsEngine.ts`): compre e descarte cartas para juntar 3 pares antes da IA.
- **Base compartilhada de cartas** em `src/games/cards.ts` e componentes visuais em `src/components/games/cards/` (`CardFaces`, `BlackjackTable`, `PairsTable`, `UnoTable`, `TrucoTable`, `CardGameTable`).
- **Catálogo:** UNO Starker, Truco do Clube, 21 Blackjack e Pares de 3 adicionados como **Disponível**; Cartas Starker segue "Em desenvolvimento" (regras autorais ainda não definidas).

### Arquivos alterados
- `src/games/cards.ts` (novo)
- `src/games/blackjackEngine.ts` (novo)
- `src/games/pairsEngine.ts` (novo)
- `src/games/unoEngine.ts` (novo)
- `src/games/trucoEngine.ts` (novo)
- `src/components/games/cards/*` (novo)
- `src/pages/GamePlayPage.tsx`
- `src/services/demoData.ts`
- `tests/games/cards.test.ts` (novo)
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 29 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar os 4 jogos de cartas no navegador e, depois, definir as regras autorais de Cartas Starker.

---

## [2026-12-20] Sessão 18 — Damas, Ludo e Gamão Habilitados no Tabuleiro Clássico

### O que foi feito
- **Damas jogável:**
  - `CheckersBoard` simplificado (sem trocas de regra durante a partida) com tabuleiro de madeira 3D, contagem de peças e captura obrigatória.
  - `pickAiCheckersMove` ganhou níveis: Fácil (aleatório), Médio (heurístico atual) e Avançado (avalia a resposta do adversário e o material restante).
  - Integrada ao `GamePlayPage` com IA, modo local, placar, salvar/retomar e resultado; status **Disponível** no catálogo e na coleção.
- **Ludo jogável (novo):**
  - `src/games/ludoEngine.ts`: pista de 52 casas, base, reta final, chegada, dados, captura, casas seguras, turno extra para 6/captura/chegada e vitória com 4 peças em casa.
  - 2 a 4 jogadores (contra IA ou local), com IA Fácil/Médio/Avançado.
  - `src/components/games/LudoBoard.tsx`: tabuleiro circular com pista, retas finais coloridas, bases, peças numeradas, dado e indicação de turno.
- **Gamão jogável (novo):**
  - `src/games/gammonEngine.ts`: 24 casas, barra, captura, retirada de peças, dados (incluindo dupla com 4 lances), passagem automática sem jogadas e vitória com 15 peças retiradas.
  - IA com níveis e modo local.
  - `src/components/games/GammonBoard.tsx`: tabuleiro de madeira com triângulos, peças empilhadas, barra central, dados, contagem de peças fora e seleção de destinos.
- **Testes:** 4 casos para Ludo e 5 para Gamão adicionados; **34 testes passando**.

### Arquivos alterados
- `src/games/ludoEngine.ts` (novo)
- `src/games/gammonEngine.ts` (novo)
- `src/components/games/LudoBoard.tsx` (novo)
- `src/components/games/GammonBoard.tsx` (novo)
- `src/components/games/CheckersBoard.tsx`
- `src/games/checkersEngine.ts`
- `src/pages/GamePlayPage.tsx`
- `src/services/demoData.ts`
- `tests/games/ludo.test.ts` (novo)
- `tests/games/gammon.test.ts` (novo)
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 34 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar cada jogo no navegador (2 e 4 jogadores no Ludo) e ajustar o visual dos tabuleiros em telas pequenas.

---

## [2026-12-20] Sessão 17 — Mesa 3D Padrão e Temas Cosméticos Comprados por Jogador

### O que foi feito
- **O 3D agora é o padrão do clube:** `Game3DTable` aplica sempre a moldura de mesa com perspectiva, profundidade e bordas iluminadas ao redor do tabuleiro, com acabamento Clássico 3D (madeira nobre + ouro). Não é preciso comprar nada para jogar em 3D.
- **A loja vende temas alternativos de mesa** (`TABLE_THEMES` em `src/services/demoData.ts`), comprados com moedas virtuais:
  - Mesa Imperial Ouro & Ébano (Lendário, 900)
  - Mesa de Mármore Nobre (Épico, 800)
  - Mesa Esmeralda do Clube (Épico, 700)
  - Mesa Neon Arena (Épico, 650)
- **Posse por jogador:** moedas, inventário e tema equipado são persistidos em `localStorage` (`starker_player_profile_v2`). Quem comprou mantém o item entre sessões.
- **Só na visão de quem comprou:** o tema é lido do perfil local e aplicado apenas na tela do jogador dono do aparelho. Outros participantes continuam com o tema deles (não há transmissão de cosméticos entre jogadores).
- **Acabamentos 3D nos tabuleiros:** casas de Xadrez em madeira clara/escura, casas em relevo no Jogo da Velha e mesa de madeira escura em Pontos e Quadrados.
- Badge "Mesa 3D" no HUD das partidas.

### Limitações desta etapa
- A pegada 3D é feita com CSS/HTML (madeira, perspectiva, brilhos e sombras), não com modelos 3D reais. Peças modeladas como nas referências exigiriam um motor 3D (ex.: Three.js) e assets próprios.
- Como não existe backend multiplayer real, a separação por jogador é garantida localmente: temas não são enviados em salas.

### Arquivos alterados
- `src/services/demoData.ts`
- `src/services/appContext.tsx`
- `src/store/StarkerStorePage.tsx`
- `src/components/games/Game3DTable.tsx` (novo)
- `src/components/games/ChessBoard.tsx`
- `src/components/games/TicTacToeBoard.tsx`
- `src/components/games/DotsAndBoxesBoard.tsx`
- `src/pages/GamePlayPage.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar o fluxo completo no navegador: comprar uma mesa na Loja → equipar em Meu Inventário → jogar o jogo correspondente → recarregar e confirmar a persistência.

---

## [2026-12-20] Sessão 16 — Corrente de Dominó em Formato de Cobrinha

### O que foi feito
- **Corrente em cobrinha conectada (`src/components/games/DominoBoard.tsx`):** as pedras jogadas formam fileiras que **alternam a direção**, ligadas por **pedras de curva** (a primeira pedra de cada fileira seguinte vira a conexão vertical entre a fileira de cima e a de baixo), como no modelo clássico de dominó. As pedras nunca se desconectam.
- Nas fileiras invertidas as pedras são **espelhadas** para o encaixe continuar apontando para o lado correto do caminho; dobraduras (carroças) ficam perpendiculares à direção da fileira.
- A **quantidade de pedras por fileira** é calculada em tempo real pela largura disponível (`ResizeObserver`), considerando o tamanho dos pips que encolhe conforme a corrente cresce (xs/sm/md).
- As **pontas reais** da corrente (início e fim) continuam destacadas em dourado; a área permite rolagem vertical quando a mesa enche, sem esconder pedras.
- Mudança feita sobre a versão mais recente da mesa (assentos ao redor, pips dinâmicos), preservando o trabalho existente.

### Arquivos alterados
- `src/components/games/DominoBoard.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar a mesa no Android real com correntes longas (4 jogadores) para confirmar a leitura da cobrinha em telas pequenas.

---

## [2026-12-20] Sessão 15 — Pontos e Quadrados em Tela Cheia com Placar Compacto e Linhas Mais Fáceis de Tocar

### O que foi feito
- **Tabuleiro maior (`src/components/games/DotsAndBoxesBoard.tsx`):**
  - Largura máxima passou de `min(92vw, 640px)` para `min(calc(100vw-8px), calc(100dvh-8.5rem), 820px)`, ocupando praticamente toda a largura do celular (ex.: 352px em tela de 360px e 382px em tela de 390px).
  - Paddings e bordas reduzidos no mobile para dar mais área ao grid.
- **Jogabilidade mais prática (`src/components/games/DotsAndBoxesBoard.tsx`):**
  - Cada linha agora tem uma barra visual interna com área de toque invisível ampliada (pseudo-elemento), facilitando tocar com o dedo sem aumentar o espaçamento do grid.
  - Dots com brilho dourado mais evidente; hover/active nas linhas livres em dourado.
  - Caixas livres com textura xadrez sutil (`#0F2A5A`) para facilitar leitura do tabuleiro; caixas conquistadas com borda, gradiente e texto na cor do dono (dourado J1 / azul J2).
- **Placar compacto em dois cards (`src/pages/GamePlayPage.tsx`):**
  - Substituído o banner alto de uma linha + selo de turno por dois cards lado a lado (Você × Rival), com avatar, nome, placar em destaque, destaque dourado/azul no jogador da vez e textos "Sua vez", "Vez da IA" ou "Rival".
  - Placar limitado à mesma largura máxima do tabuleiro, alinhado a ele também no desktop.
  - Liberou espaço vertical para o tabuleiro e eliminou a quebra de linha do banner em telas estreitas.

### Arquivos alterados
- `src/components/games/DotsAndBoxesBoard.tsx`
- `src/pages/GamePlayPage.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- Inspeção visual no navegador em 360×800, 390×844 e 1280×800, com grades 3×3, 4×4 e 6×6, incluindo lances e caixas conquistadas; sem overflow de página.

### Próximo passo recomendado
- Validar no aparelho Android via Capacitor/IP local e, quando o usuário autorizar, commitar e enviar as alterações ao GitHub.

---

## [2026-12-20] Sessão 14 — Dominó em Tela Cheia, Assentos ao Redor da Mesa e Correção de Pedras Sumindo no Android

### O que foi feito
- **Assentos radiais no Dominó (`src/components/games/DominoBoard.tsx`):**
  - O jogador humano fica na base; os oponentes são posicionados ao redor da mesa: com 2 jogadores, 1 no topo; com 3, esquerda + topo; com 4, esquerda + topo + direita.
  - Cada assento exibe avatar, nome curto, pontos, quantidade de pedras na mão e destaque dourado "Vez" para o jogador da rodada.
- **Correção da corrente que sumia no Android (`src/components/games/DominoBoard.tsx`):**
  - Removida a rolagem horizontal com `justify-center` que empurrava as pedras para fora da tela quando a corrente crescia.
  - A corrente agora usa `flex-wrap` com quebra de linha e pips adaptativos (`md` até 9 pedras, `sm` até 18, `xs` acima de 18), com rolagem vertical interna apenas como salvaguarda.
  - Validado com corrente cheia de 24 e 28 pedras em viewport mobile: todas as pedras permanecem visíveis, sem overflow horizontal nem vertical da página.
- **Aproveitamento de tela e peças maiores (`src/components/games/DominoBoard.tsx`):**
  - Tabuleiro ocupa 100% da área útil reduzindo bordas/paddings no mobile.
  - Mão do jogador com pips maiores (`lg`: 32px no celular / 40px no desktop), quebrando linha se a mão crescer.
  - Botão do Monte de compra movido para a barra inferior junto ao jogador, em formato compacto, liberando o centro da mesa.
  - Cabeçalho de pontas/contagem mais compacto e placeholder de mesa vazia responsivo.

### Arquivos alterados
- `src/components/games/DominoBoard.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- Inspeção visual no navegador em 320×568, 360×800 e 1280×800, cobrindo 2, 3 e 4 jogadores e correntes de 24 e 28 pedras.

### Próximo passo recomendado
- Testar no aparelho Android via Capacitor/IP local e, quando o usuário autorizar, commitar e enviar as alterações ao GitHub.

---

## [2026-12-20] Sessão 13 — Tela Cheia do Xadrez com Tabuleiro, Peças e Botões Maiores

### O que foi feito
- **Tabuleiro de Xadrez ampliado (`src/components/games/ChessBoard.tsx`):**
  - Largura máxima passou de `min(92vw, 620px)` para `min(calc(100vw-8px), calc(100dvh-9rem), 760px)`, ocupando praticamente toda a largura do celular.
  - O tabuleiro agora se estica verticalmente até `min(135vw, 700px)` para aproveitar o espaço vazio da tela cheia, com o contêiner sempre contido na área útil.
  - Peças de xadrez muito maiores: fonte de `clamp(16px, 3.6vw, 38px)` para `clamp(28px, 9vw, 60px)`.
  - Selo de turno ("Vez das Brancas / Pretas" ou "XEQUE!") com padding e texto maiores.
- **Faixa de jogadores do Xadrez compacta e clara (`src/pages/GamePlayPage.tsx`):**
  - Dois cards lado a lado (Brancas e Pretas) com avatar, nome, relógio e destaque dourado no jogador da vez; removida a linha dupla antiga.
- **Botões e ícones do HUD maiores (`src/pages/GamePlayPage.tsx`):**
  - Botão Sair, Salvar e Opções agora têm alvo de toque de 40px (`h-10`) com ícones `h-5`; cabeçalho continua compacto (`h-12` no celular).
  - Selo "Offline" do topo ocultado em telas menores que 390px para não espremer o título (implementado com wrapper, sem conflito de classes de display).

### Arquivos alterados
- `src/components/games/ChessBoard.tsx`
- `src/pages/GamePlayPage.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- Inspeção visual no navegador em 360×800, 390×844 e 1280×800 (Xadrez, Super Jogo da Velha e tela de jogo).

### Próximo passo recomendado
- Validar no aparelho Android e, quando o usuário autorizar, commitar e enviar as alterações ao GitHub.

---

## [2026-12-20] Sessão 12 — Tela Cheia do Jogo da Velha Aproveitando Todo o Espaço

### O que foi feito
- **Super Jogo da Velha em tela quase total (`src/components/games/TicTacToeBoard.tsx`):**
  - O macro tabuleiro passou a usar a largura total disponível no mobile (`calc(100vw-8px)`) e a se esticar verticalmente até `min(150vw, 700px)`, aproveitando o espaço vazio que existia acima e abaixo do tabuleiro.
  - Células dos mini tabuleiros mais altas e marcações maiores (`clamp(12px,4vw,22px)`), com o tabuleiro sempre contido na área útil (sem corte no desktop nem em paisagem).
- **HUD mais compacto (`src/pages/GamePlayPage.tsx`):**
  - Cabeçalho reduzido para `h-12` no celular e faixa de jogadores compactada (avatares + nomes + status), sem selo redundante de turno.
  - Título do jogo sem quebra de linha; abaixo de 390px o selo "Offline" do topo é ocultado para dar espaço ao nome.
  - Arena sem padding lateral no mobile e contêiner do tabuleiro sem overflow.
- **Faixas de placar** de Pontos e Quadrados, Dominó e Xadrez com padding reduzido no mobile.
- **Clássico 3×3** mantido quadrado (proporção natural do jogo), porém centralizado e com largura máxima ampliada.

### Arquivos alterados
- `src/components/games/TicTacToeBoard.tsx`
- `src/pages/GamePlayPage.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- Inspeção visual no navegador em viewports 360×800, 390×844 e 1280×800 (Super Jogo da Velha, Dominó e Pontos e Quadrados).

### Próximo passo recomendado
- Validar no aparelho Android e, quando o usuário autorizar, commitar e enviar a alteração ao GitHub.

---

## [2026-12-20] Sessão 11 — Regras Antes da Partida, Níveis de IA e Tabuleiros Maiores

### O que foi feito
- **Regras definidas antes da partida:** o modal do jogo agora concentra todas as configurações:
  - **Nível da IA:** Fácil, Médio ou Avançado (quando o modo é Contra IA).
  - **Pontos e Quadrados:** tamanho da grade (3×3 a 6×6).
  - **Xadrez:** relógio Rápido 5+0 ou Clássico 10+0.
  - **Dominó:** meta de 50 ou 100 pontos.
  - **Jogo da Velha:** variante Clássico 3×3 ou Super Velha 9×9.
  - Tudo é enviado à partida pela URL (`nivel`, `grade`, `relogio`, `meta`, `variante`) e inicializa o jogo.
- **Controles de regra removidos de dentro da partida:** os tabuleiros não permitem mais trocar modo, grade, relógio, variante ou meta depois de iniciados (o antigo comportamento reiniciava a partida). A tela de jogo só tem a partida e o HUD de saída/opções.
- **Níveis de IA implementados nos motores:**
  - Jogo da Velha: Fácil aleatório, Médio heurístico (vencer/bloquear) e Avançado com minimax perfeito.
  - Super Velha: Fácil aleatório, Médio heurístico e Avançado com avaliação posicional de todos os lances.
  - Pontos e Quadrados: Fácil aleatório, Médio seguro contra caixas de 3 lados e Avançado que evita entregar caixas no próximo turno.
  - Xadrez: Fácil aleatório com capturas ocasionais, Médio com análise de 1 lance e Avançado sem erros aleatórios e analisando todas as respostas.
  - Dominó: Fácil aleatório, Médio heurístico atual e Avançado que avalia futuras pontas jogáveis.
- **Tabuleiros maiores e responsivos:** Xadrez, Jogo da Velha, Super Velha e Pontos e Quadrados agora escalam com `min(92vw, altura disponível)` e fontes fluidas, ocupando a tela cheia sem cortes nem rolagem.
- **`src/games/difficulty.ts`:** novo módulo com `AiDifficulty`, rótulos e utilitários de sorteio.

### Arquivos alterados
- `src/games/difficulty.ts` (novo)
- `src/games/ticTacToeEngine.ts`
- `src/games/ultimateTicTacToeEngine.ts`
- `src/games/dotsAndBoxesEngine.ts`
- `src/games/chessEngine.ts`
- `src/games/dominoEngine.ts`
- `src/components/games/GameActionModal.tsx`
- `src/components/games/ChessBoard.tsx`
- `src/components/games/TicTacToeBoard.tsx`
- `src/components/games/DotsAndBoxesBoard.tsx`
- `src/components/games/DominoBoard.tsx`
- `src/pages/GamePlayPage.tsx`
- `src/services/demoData.ts`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.
- Envio para o GitHub autorizado explicitamente pelo usuário nesta sessão.

### Próximo passo recomendado
- Testar as partidas em 375px / 768px / 1440px e ajustar dificuldades conforme feedback.

---

## [2026-12-20] Sessão 10 — Escolha de Jogadores e Dominó para 2 a 4 Jogadores

### O que foi feito
- **Modal de jogo configurável (`GameActionModal`):**
  - Etapa de configuração antes de iniciar: escolha do **modo** (Contra IA, Local ou Sala Online, conforme o jogo suporta) e da **quantidade de jogadores**.
  - As opções são data-driven por `playerOptions` no catálogo: Dominó oferece **2, 3 ou 4 jogadores** contra IA (e 2 a 4 vagas em sala online); Xadrez, Jogo da Velha e Pontos e Quadrados oferecem 2.
  - A configuração vai para a partida via `?modo=ai|local&jogadores=N`; jogos futuros podem declarar 5, 6 ou mais jogadores apenas nos dados.
  - Aviso explícito de que a partida abre em **tela cheia**.
- **Motor de Dominó generalizado (`dominoEngine`):**
  - Estado agora usa `seats` (assentos), cada um com mão, pontos e indicador humano/IA; turno por índice de assento.
  - Suporte real a **2, 3 ou 4 jogadores**: distribuição de 7 pedras por jogador, turnos sequenciais das IAs, regra de jogo fechado conforme o número de assentos e pontuação individual ao final da rodada.
  - Funções auxiliares `clampDominoPlayers`, `DOMINO_MIN_PLAYERS` / `DOMINO_MAX_PLAYERS` e `chooseAiDominoAction(state, seatIndex)`.
- **Mesa de Dominó (`DominoBoard`):**
  - Exibe todos os oponentes (1 a 3) com avatar, pontos, pedras restantes e indicador de "Vez"; a mão e o placar do jogador humano continuam na base.
- **`GamePlayPage`:** lê `modo` e `jogadores` da URL, aplica aos jogos disponíveis, faz o ciclo das IAs no Dominó, salva/retoma partidas com o novo formato e mostra placar por assento.
- **Testes:** `tests/games/domino.test.ts` atualizado para a API de assentos + novo teste de distribuição com 4 jogadores (**25 testes passando**).

### Arquivos alterados
- `src/games/dominoEngine.ts`
- `src/components/games/DominoBoard.tsx`
- `src/components/games/GameActionModal.tsx`
- `src/pages/GamePlayPage.tsx`
- `src/services/demoData.ts`
- `tests/games/domino.test.ts`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 25 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar a mesa de Dominó com 3 e 4 jogadores em 375px / 768px / 1440px e, quando outros jogos multiplayer forem implementados, declarar suas contagens em `playerOptions`.

---

## [2026-12-20] Sessão 9 — Tela Dedicada por Coleção e Navegação de Voltar

### O que foi feito
- **Nova tela de coleção:** rota `/jogos/:collectionId` com a página `src/pages/GameCollectionPage.tsx`, exibindo **todos os jogos daquela coleção** em tela inteira, com cabeçalho, contagem de jogáveis, botão "Voltar para Jogos" e atalho "Ver outras coleções".
- **Catálogo (`GamesCatalogPage`):** o card da coleção agora **abre a tela da coleção** ao ser clicado (ou pelo botão "Ver todos os jogos"); a prévia continua mostrando apenas 2 jogos. Removida a expansão inline anterior.
- **Botão voltar sem histórico infinito:**
  - O botão "Voltar para Jogos" usa `navigate(-1)` quando existe histórico interno e, em acesso direto, `replace` para o catálogo.
  - Os links da navegação principal (sidebar desktop, bottom nav Android e drawer mobile) passaram a usar `replace`, então alternar entre menus não empilha telas.
- **Android (Capacitor):** instalado `@capacitor/app` e criado o hook `src/hooks/useNativeBackButton.ts`:
  - Volta pelas telas do app até a Home.
  - Na Home, a **primeira** pressão mostra o aviso "Pressione voltar novamente para sair"; a **segunda** fecha o app (`exitApp`).
  - Nunca retorna à tela de login (o splash de boas-vindas não é uma rota).
- **Componentes compartilhados:** `src/components/games/CollectionIcon.tsx` (ícones das coleções) e `src/components/games/GameTile.tsx` (card de jogo + estilos de status), reutilizados no catálogo e na tela de coleção.

### Arquivos alterados
- `src/pages/GameCollectionPage.tsx` (novo)
- `src/pages/GamesCatalogPage.tsx`
- `src/components/games/CollectionIcon.tsx` (novo)
- `src/components/games/GameTile.tsx` (novo)
- `src/hooks/useNativeBackButton.ts` (novo)
- `src/routes/AppRoutes.tsx`
- `src/layouts/AppLayout.tsx`
- `package.json` / `package-lock.json` (`@capacitor/app`)
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar o fluxo no Android real quando a plataforma nativa for adicionada (`npx cap add android`): abrir coleção, voltar e confirmar o aviso de saída na Home.

---

## [2026-12-20] Sessão 8 — Prévia de 2 Jogos por Coleção com "Ver Todos"

### O que foi feito
- **`src/pages/GamesCatalogPage.tsx`:** cada card de coleção agora exibe **apenas 2 jogos lado a lado** por padrão, mantendo a lista de coleções organizada na vertical.
- Adicionado o botão **"Ver todos os jogos (N)"** no rodapé de cada card com mais de 2 títulos; ao clicar, a coleção expande todos os jogos e o botão vira **"Mostrar menos"** (estado controlado por `expandedCollections`).
- Coleções com 2 títulos ou menos não exibem o botão.

### Arquivos alterados
- `src/pages/GamesCatalogPage.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar visualmente a expansão das coleções em mobiles (375px) e desktop (1440px).

---

## [2026-12-20] Sessão 7 — Expansão das Coleções do Menu Jogos

### O que foi feito
- **5 novas coleções** adicionadas a `GAME_COLLECTIONS` (agora são **10 cards, 38 títulos**):
  - **Festa & Blefe** (4): Quem Está Mentindo?, Mímica Starker, Impostor e Eu Nunca Starker.
  - **Palavras** (4): Forca Starker, Stop / Adedonha, Caça-palavras e Palavras Cruzadas.
  - **Puzzle & Arcade** (6): 2048 Starker, Ligar 4, Quebra-cabeça Deslizante, Snake Starker, Pong Estilizado e Sudoku Starker.
  - **Imobiliário & Negócios** (3): Banco Imobiliário, Jogo da Vida e Detetive Starker.
  - **Duelos Solo** (3): Paciência Clássica, Paciência Spider e Desafio Diário (com ranking).
- **Reorganização sem duplicidade:** Banco Imobiliário saiu de Tabuleiro Clássico, Quem Está Mentindo? saiu de Cartas & Baralho, Sudoku saiu de Lógica & Raciocínio e Forca saiu de Diversos & Arena, cada um agora na coleção mais adequada.
- **`src/pages/GamesCatalogPage.tsx`:** mapa de ícones ampliado com as novas coleções (festa, palavras, puzzle, imobiliário e solo), todas com status "Em breve" até a implementação dos motores.

### Arquivos alterados
- `src/services/demoData.ts`
- `src/pages/GamesCatalogPage.tsx`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Escolher os primeiros motores reais a implementar entre os 34 títulos "Em breve" (sugestões: Ligar 4, 2048, UNO Starker e Quem Está Mentindo?).

---

## [2026-12-20] Sessão 6 — Menu Jogos em Cards de Coleções

### O que foi feito
- **`src/pages/GamesCatalogPage.tsx` reformulada** para exibir o catálogo em **cards de coleções**, cada um com seus jogos dentro:
  - **Tabuleiro Clássico** (6): Dominó, Xadrez, Damas, Ludo, Gamão e Banco Imobiliário.
  - **Cartas & Baralho** (4): UNO Starker, Quem Está Mentindo?, Cartas Starker e Truco do Clube.
  - **Retrô & Videogames Antigos** (5): Clássicos PS1, PS2, Nintendo 64, Super Nintendo e Mega Drive (todos "Em breve", sem implementação ainda).
  - **Lógica & Raciocínio** (4): Jogo da Velha, Pontos e Quadrados, Memória Tática e Sudoku Starker.
  - **Diversos & Arena** (3): Batalha Naval, Quiz Arena e Forca Starker.
- **Cada jogo dentro do card** mostra status (Jogável / Em breve / Em dev), quantidade de jogadores e modalidades (Solo, Local, Online). Jogos disponíveis abrem o modal de ação (IA, 2 jogadores local ou sala online); jogos futuros exibem aviso "Em breve no clube".
- **Busca** agora procura por nome do jogo ou da coleção; o filtro Online/Offline é aplicado dentro de cada card.
- **`src/services/demoData.ts`:** adicionados os tipos `GameCollection` / `GameCollectionItem` e a constante `GAME_COLLECTIONS` com os 5 cards e 22 títulos.

### Arquivos alterados
- `src/pages/GamesCatalogPage.tsx`
- `src/services/demoData.ts`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Escolher quais jogos "Em breve" entram primeiro na implementação real (sugestões: UNO Starker, Quem Está Mentindo?, Banco Imobiliário e Sudoku) e criar os motores em `src/games/`.

---

## [2026-12-20] Sessão 5 — Home Enxuta: Continue Jogando, Amigos Online e Jogos Populares

### O que foi feito
- **`src/pages/HomePage.tsx` reformulada:**
  - Removido o card **Copa Clube Starker de Jogos** (Dominó & Xadrez) da Home.
  - Removido também o slide de destaque **Copa Clube Starker de Dominó & Xadrez** do banner no topo (`HERO_SLIDES` em `src/services/demoData.ts`).
  - Removido o card **Loja do App & Cosméticos** da Home (a loja continua acessível pelo menu e pela rota `/loja`).
  - **Continue Jogando** agora abre um modal que lista **todas as partidas salvas no aparelho** (jogo, modo, tempo jogado e data do salvamento), com botão **Continuar** que retoma direto em `/jogar/:slug`; com estado vazio orientando a explorar os jogos.
  - **Amigos Online** virou o segundo card principal da Home, exibindo avatares de quem está online e levando à página de amigos/comunidade ao clicar.
  - **Jogos Populares** virou uma caixa clicável que abre um modal com todos os jogos populares (e atalho para o catálogo completo).
  - **Ordem final da Home** definida pelo usuário: **Continue Jogando → Jogos Populares → Amigos Online**, empilhados nessa sequência.
- **`src/offline/offlineStorage.ts`:** nova função `getAllSavedMatches()`, que lista todas as partidas salvas ordenadas da mais recente para a mais antiga.

### Arquivos alterados
- `src/pages/HomePage.tsx`
- `src/services/demoData.ts`
- `src/offline/offlineStorage.ts`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/04 - Plano de Etapas e Checklist.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm run typecheck` — 0 erros de TypeScript.
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso (`1682 modules transformed`).
- `npm run sync:obsidian` — notas sincronizadas com o Vault.

### Próximo passo recomendado
- Testar visualmente a nova Home em 375px / 768px / 1440px e, quando autorizado, empacotar a versão Android com Capacitor.

---

## [2026-12-17] Sessão 4 — Publicação do Repositório no GitHub

### O que foi feito
- **Primeiro commit real do projeto:** os 79 arquivos do projeto (código, testes, documentação, assets e scripts) foram versionados no commit `cd73f89` na branch `master`.
- **Repositório público criado:** `https://github.com/todossaodigitais/starker-games` (remoto `origin` configurado).
- **Higiene do repositório:** `.gitignore` atualizado para ignorar `.obsidian/`, `*.tsbuildinfo` e `.claude/settings.local.json`; revisão confirmou que nenhum token, `.env` ou `node_modules` foi versionado.
- **Portabilidade do script de sync:** `scripts/sync-obsidian.mjs` agora usa `os.homedir()` em vez de caminho fixo `C:\Users\franj\...`, respeitando `STARKER_OBSIDIAN_DIR` quando definido.

### Arquivos alterados
- `.gitignore`
- `scripts/sync-obsidian.mjs`
- `docs/obsidian/00 - Painel STARKER GAMES.md`
- `docs/obsidian/05 - Registro de Alteracoes (Changelog).md`

### Validações executadas
- `npm test` — 24 testes passando, 0 falhas.
- `npm run build` — build de produção concluído com sucesso.
- `npm run sync:obsidian` — 7 notas sincronizadas.
- Push para `origin/master` concluído via GitHub CLI (`gh`).

### Próximo passo recomendado
- Compartilhar `https://github.com/todossaodigitais/starker-games` com a pessoa desejada.
- Quando autorizado, empacotar a versão Android com Capacitor.

---

## [2026-12-03] Sessão 3 — Reformulação Mobile-First dos Jogos e Cards Modulares

### O que foi feito
- **Tela de Jogo Imersiva em Tela Cheia (`AppLayout.tsx` e `src/pages/GamePlayPage.tsx`):**
  - Implementado modo imersivo nativo para as partidas (`/jogar/:slug`): barra lateral e barra de navegação inferior ocultadas durante o jogo ativo, liberando 100% da tela real para o tabuleiro (estilo jogos mobile modernos tipo Clash Royale).
  - Desenvolvido HUD superior minimalista de jogo com botão de saída segura, título do jogo, turno, cronômetro e botão de opções.
  - Adicionado Modal de Menu e Opções (com estatísticas offline, histórico de lances e botões de reinício e denúncia) e Modal de Confirmação de Saída com salvamento local.
- **Componente de Arte Visual dos Jogos (`src/components/games/GameArtThumb.tsx`):**
  - Ilustrações SVG vetoriais exclusivas e elegantes na paleta oficial para Xadrez (Cavalo em degradê dourado), Dominó (pedras 6-6 e 5-4 em perspectiva chanfrada), Jogo da Velha, Pontos e Quadrados, Damas e Truco.
- **Modal de Ação Rápida dos Jogos (`src/components/games/GameActionModal.tsx`):**
  - Modal interativo ao clicar em qualquer jogo permitindo selecionar: "Contra a IA (Offline)", "2 Jogadores Local (no mesmo aparelho)" ou "Criar Sala Online".
- **Home com Cards Essenciais (`src/pages/HomePage.tsx`):**
  - Reformulada com cards objetivos: Destaque Topo compacto, Card "Continue Jogando", Card "Explore Torneios (Starker Arena)", Seção "Jogos Populares" em grid de cards quadrados com ilustrações marcantes, Card "Amigos Online" horizontal e Card "Loja do App".
  - Removidas da Home as salas duplicadas (já presentes no menu dedicado) e evolução (centralizada no Perfil).
- **Catálogo de Jogos em Cards Quadrados (`src/pages/GamesCatalogPage.tsx`):**
  - Substituição dos blocos compridos de texto por grid de cards quadrados compactos com artes visuais de cada jogo e acionamento do Modal de Ação Rápida.
- **Salas e Torneios Padronizados (`src/online/RoomsLobbyPage.tsx` e `src/tournaments/StarkerArenaPage.tsx`):**
  - Removido formulário gigante fixo do topo em Salas, substituído por cards limpos de ação ("Criar Nova Sala" via Modal e "Entrar por Código/Link Privado"), com filtros rápidos e lista compacta.
  - Adicionada entrada rápida por código em Torneios Privados na Starker Arena.
- **Mesa de Dominó de 4 Lugares & Sem Rolagem (`src/components/games/DominoBoard.tsx`):**
  - Eliminada a rolagem vertical da partida; a mesa de feltro verde esmeralda com borda de madeira nobre ocupa 100% da viewport real.
  - Implementada disposição de 4 posições de clube: Oponente Norte (IA Starker) com pedras de costas e pontos; vagas de duplas nas laterais (Oeste/Leste) e monte de compras gráfico interativo.
  - Pedras do jogador reduzidas a proporções elegantes com elevação fluida ao passar o mouse ou tocar (`hover:-translate-y-4 hover:shadow-2xl`).
  - Jogadas com 1 clique quando só há uma ponta válida e botões flutuantes compactos `[◀ Esq] [Dir ▶]` quando a pedra pode ser jogada em ambas as pontas.
  - Centro da mesa com esteira ampla das pedras jogadas e marcadores iluminados nas pontas livres.
- **Super Jogo da Velha / Ultimate Tic-Tac-Toe (`src/games/ultimateTicTacToeEngine.ts` e `TicTacToeBoard.tsx`):**
  - Implementado o modo avançado com 9 mini tabuleiros dentro de um tabuleiro macro 3×3 (81 células).
  - Regra oficial: o lance em uma célula do mini tabuleiro restringe o próximo jogador ao quadrante correspondente.
  - IA adaptativa para o Super Jogo e 4 testes unitários automatizados em `tests/games/ultimateTicTacToe.test.ts`.
- **Pontos e Quadrados com Tamanho Expansível (`DotsAndBoxesBoard.tsx`):**
  - Adicionado seletor de grade permitindo partidas em 3×3 Rápido, 4×4 Clássico, 5×5 Estratégico e 6×6 Mestre.

### Validações executadas
- `npm run typecheck`: 0 erros de TypeScript.
- `npm test`: 24 testes unitários passando (`0 fail`, `24 pass`).
- `npm run build`: `dist/` gerado com sucesso em 7.49s.

---

## [2026-12-02] Sessão 2 — Suíte de Testes Automatizados dos Motores e Etapa 9

### O que foi feito
- **Etapa 9 — Suíte de Testes Unitários dos Motores (`npm test`):**
  - Criados testes unitários automatizados em `tests/games/` e `tests/offline/` utilizando o test runner nativo do Node 22 com suporte a TypeScript:
    - `tests/games/ticTacToe.test.ts`: 4 testes (vitória em linha/coluna/diagonal, empate, IA lances de vitória e bloqueio imediato).
    - `tests/games/dotsAndBoxes.test.ts`: 4 testes (estado inicial, alternância de turno, captura de caixa com turno extra, IA priorizando captura imediata).
    - `tests/games/domino.test.ts`: 5 testes (distribuição das 28 pedras, soma de pips da mão, jogadas nas pontas da mesa, compra no monte e jogo trancado por passes duplos).
    - `tests/games/chess.test.ts`: 3 testes (tabuleiro inicial e 20 lances legais brancos, lance e4 com en passant target, proteção do rei contra auto-xeque).
    - `tests/games/checkers.test.ts`: 2 testes (12 peças de cada lado, lances válidos de abertura).
    - `tests/offline/offlineStorage.test.ts`: 2 testes (gravação e recuperação de estatísticas offline, salvar e restaurar partida em andamento).
  - Adicionado script `"test"` no `package.json` executando os 20 testes unitários.
- **Auditoria de Responsividade:**
  - Verificada a estrutura de `AppLayout.tsx`, suportando Desktop (`1440px` com Sidebar fixa), Tablet (`768px`) e Mobile/Android (`375px` com Bottom Navigation de 5 itens e safe-area-insets).

### Validações executadas
- `npm test`: 20 testes executados e aprovados com sucesso (`0 fail`, `20 pass`, duração ~470ms).
- `npm run build`: passou com código de saída `0` (`dist/` gerado com sucesso em 4.86s).

### Próximo passo para a próxima sessão / IA
- Inicialização e sincronização do projeto nativo Android (`@capacitor/android` + `npx cap add android` + `npx cap sync android`) assim que o usuário desejar gerar o APK/AAB ou testar no Android Studio.

---

## [2026-12-02] Sessão 1 (Parte 2) — Implementação Completa das Etapas 3 a 8

### O que foi feito
- **Etapa 3 — Jogos Offline e Motores Reais:**
  - `src/offline/offlineStorage.ts`: persistência em `localStorage` para salvar/retomar partidas em andamento e gravar estatísticas reais por jogo.
  - `src/games/dotsAndBoxesEngine.ts` + `src/components/games/DotsAndBoxesBoard.tsx`: Pontos e Quadrados (3×3 e 4×4, captura múltipla, turno extra, 2P local e IA).
  - `src/games/dominoEngine.ts` + `src/components/games/DominoBoard.tsx`: Dominó completo (28 pedras, monte, passe, jogo fechado e IA local, metas 50/100).
  - `src/games/chessEngine.ts` + `src/components/games/ChessBoard.tsx`: Xadrez com validação legal (incluindo roque, en passant, promoção, xeque, xeque-mate, afogamento), relógios 5+0 / 10+0 e IA local.
  - `src/components/games/TicTacToeBoard.tsx` e `src/pages/GamePlayPage.tsx` refatorada com placar, histórico, salvamento local e estatísticas offline.
- **Etapa 4 — Salas, Lobby, Comunidade e Perfil:**
  - `src/online/RoomsLobbyPage.tsx`: criação completa de salas + Lobby modal com participantes, vagas, botão Pronto e Chat demonstrativo.
  - `src/community/CommunityFriendsPage.tsx`: solicitações pendentes, adição por `#tag`, chat direto demonstrativo, perfil público, bloqueio e denúncia.
  - `src/profile/ProfileProgressionPage.tsx`: XP, títulos equipáveis, medalhas e leitura real das estatísticas offline.
- **Etapa 5 — Loja, Inventário, Anúncios e Premium:**
  - `src/store/StarkerStorePage.tsx`: 10 categorias da Starker Store, pré-visualização, compra com moedas virtuais, aba Inventário e fluxo voluntário de anúncio recompensado (5s).
  - `src/premium/StarkerPremiumPage.tsx`: apresentação e tabela comparativa Plano Gratuito vs Premium.
- **Etapas 6, 7 e 8 — Arena, Carteira/P2P, Security, Admin, Configurações e Institucional:**
  - `src/tournaments/StarkerArenaPage.tsx`: criação de torneios, chaveamento visual (Quartas, Semifinal, Final, Campeão) e rankings.
  - `src/wallet/StarkerWalletPage.tsx`: 3 pilares separados (moedas virtuais vs saldo financeiro desativado vs conformidade), protótipos visuais Pix e prévia P2P bloqueada para dinheiro real.
  - `src/security/StarkerSecurityPage.tsx`: registro demonstrativo de denúncias, trilha auditável e revisão justa.
  - `src/admin/SuperAdminPage.tsx`: Dashboard + 10 módulos administrativos + controle por nível de acesso (`Admin Master` vs `Moderação`).
  - `src/settings/SettingsFullPage.tsx`, `src/notifications/NotificationsPage.tsx`, `src/pages/InstitutionalPortalPage.tsx` e `src/components/brand/SplashScreen.tsx` (onboarding de primeiro acesso + login/cadastro/recuperação demo).
  - Removido arquivo temporário `src/pages/SectionHubPages.tsx` e atualizadas rotas em `src/routes/AppRoutes.tsx`.

### Validações executadas
- `npm run build` (`tsc -b && vite build`): passou com exit code `0` (`1679 modules transformed`, `dist/` gerado em `14.68s`).

### Próximo passo para a próxima sessão / IA (Etapa 9)
- Revisão final visual em navegador (375px / 768px / 1024px / 1440px), testes unitários dos motores em `src/games/` e, quando autorizado pelo usuário, inicialização Android nativa com `@capacitor/android`.

---

## [2026-12-01] Sessão 1 (Parte 1) — Base do Projeto, Segunda Memória Multi-IA, Design System, Home e Catálogo (Etapas 0, 1 e 2)

### O que foi feito
- Criada Segunda Memória em `docs/obsidian/` (`00` a `06`) + `CLAUDE.md`, `.claude/rules/`, `GEMINI.md`, `AGENTS.md` e `scripts/sync-obsidian.mjs`.
- Configurada base React + TypeScript + Vite + Tailwind + React Router + Capacitor, identidade oficial (`starker-logo-oficial.png`, `StarkerLogo.tsx`, `tokens.css`), `AppLayout.tsx`, `HomePage.tsx` e `GamesCatalogPage.tsx`.
- `npm run build` passou com código `0` (`1660 modules transformed`).
