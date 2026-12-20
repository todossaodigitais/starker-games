---
title: Registro de Alterações (Changelog)
tags: [starker-games, changelog, historico, handoff]
updated: 2026-12-20
---

# Registro de Alterações — STARKER GAMES

Voltar ao [[00 - Painel STARKER GAMES]] | Ver [[04 - Plano de Etapas e Checklist]].

> **Instrução para todas as IAs:** Toda alteração concluída deve ganhar uma nova entrada com data, resumo, arquivos tocados, testes executados e próximo passo.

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
